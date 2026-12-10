import { describe, expect, it } from 'vitest';
import { categories } from '../src/data/categories';
import { roleCatalog, resolveRole } from '../src/data/roles';
import { createGuidedPromptRequest, createQuickPromptRequest } from '../src/logic/buildPromptRequest';
import { generatePrompt } from '../src/logic/generatePrompt';
import { promptTemplates } from '../src/templates';
import type { GuidedAnswers } from '../src/types';
import { promptBenchmarks } from './fixtures/benchmarks';

describe('RACO prompt generation pipeline', () => {
  it('applies distinct category expertise to every category', () => {
    const guidance = categories.map((category) => promptTemplates[category.id].buildExecutionGuidance({
      categoryId: category.id, mode: 'quick', role: '', roleIsCustom: false,
      action: 'Explain this task clearly.', context: '', output: '',
    }).join('\n'));
    expect(new Set(guidance).size).toBe(8);
    for (const category of categories) {
      const result = generatePrompt({ categoryId: category.id, mode: 'quick', role: '', roleIsCustom: false, action: 'Explain this task clearly.', context: '', output: '' });
      expect(result.status).toBe('ready');
      if (result.status === 'ready') {
        expect(result.prompt).toContain('Explain this task clearly.');
        expect(result.prompt).toContain('## Clarify only what is essential');
        expect(result.quality.passed).toBe(true);
      }
    }
  });

  it('preserves exact RACO fields, including whitespace and line breaks', () => {
    const answers: GuidedAnswers = {
      roleSelection: 'custom-role', customRole: '  Accessibility-focused editor  ',
      action: '  Write this\nwith two lines.  ', context: 'Exact wording: "KEEP THIS"\nNo added claims.', output: '  A plain-text email\nwith a subject.  ',
    };
    const request = createGuidedPromptRequest(categories[2]!, answers);
    const result = generatePrompt(request);
    expect(request.role).toBe(answers.customRole);
    expect(result.status).toBe('ready');
    if (result.status === 'ready') {
      expect(result.prompt).toContain(answers.action);
      expect(result.prompt).toContain(answers.context);
      expect(result.prompt).toContain(answers.output);
      expect(result.prompt).toContain('KEEP THIS');
      expect(result.prompt).toContain('Use this as the requested professional perspective, not a claim of real-world credentials.');
    }
  });

  it('uses the same generation engine and preserves a short Quick request as the action', () => {
    const request = createQuickPromptRequest(categories[1]!, { taskDescription: '  Fix the CSV import.\nKeep its columns.  ', roleSelection: 'software-engineer', customRole: '' });
    const result = generatePrompt(request);
    expect(request.action).toBe('  Fix the CSV import.\nKeep its columns.  ');
    expect(request.context).toBe('');
    expect(result.status).toBe('ready');
    if (result.status === 'ready') {
      expect(result.prompt).toContain(request.action);
      expect(result.prompt).toContain('Software Engineer');
      expect(result.prompt).toContain('rather than replacing it with pseudocode');
    }
  });

  it('keeps optional RACO fields empty without creating empty sections or blocking generation', () => {
    const result = generatePrompt({ categoryId: 'general-other', mode: 'guided', role: '', roleIsCustom: false, action: 'Help organize a weekend move.', context: '  ', output: '' });
    expect(result.status).toBe('ready');
    if (result.status === 'ready') {
      expect(result.prompt).not.toContain('## Context and requirements');
      expect(result.prompt).not.toContain('## Requested output');
      expect(result.quality.checks.noEmptySections).toBe(true);
    }
  });

  it('validates an empty action and requires a selected custom role to have text', () => {
    const emptyAction = generatePrompt({ categoryId: 'writing-content', mode: 'quick', role: '', roleIsCustom: false, action: ' \n ', context: '', output: '' });
    expect(emptyAction).toEqual({ status: 'invalid', errors: [{ field: 'action', message: 'Describe what you need help with before generating a prompt.' }] });
    const emptyRole = generatePrompt({ categoryId: 'general-other', mode: 'quick', role: '', roleIsCustom: true, action: 'Draft a plan.', context: '', output: '' });
    expect(emptyRole.status).toBe('invalid');
  });

  it('adapts detail to the supplied information without adding generic Role/Action/Context/Output boilerplate', () => {
    const simple = generatePrompt({ categoryId: 'general-other', mode: 'quick', role: '', roleIsCustom: false, action: 'Sort these notes by date.', context: '', output: '' });
    const complex = generatePrompt({ categoryId: 'coding-development', mode: 'guided', role: 'Software Engineer', roleIsCustom: false, action: 'Build a Windows expense tracker that imports CSV files and reports monthly totals.', context: 'Keep expense data local. Reject malformed amounts, preserve original rows, and support UTF-8. No paid services.', output: 'Working application code with tests, setup steps, and an example input file.' });
    expect(simple.status).toBe('ready');
    expect(complex.status).toBe('ready');
    if (simple.status === 'ready' && complex.status === 'ready') {
      expect(complex.prompt.length).toBeGreaterThan(simple.prompt.length);
      expect(complex.prompt).toContain('Reject malformed amounts');
      expect(complex.prompt).not.toContain('### Role');
    }
  });

  it('routes direct contradictions to the receiving AI instead of opening a Tianoism follow-up step', () => {
    const result = generatePrompt({ categoryId: 'image-visual', mode: 'quick', role: '', roleIsCustom: false, action: 'Create a flyer; include the logo; avoid the logo.', context: '', output: '' });
    expect(result.status).toBe('ready');
    if (result.status === 'ready') {
      expect(result.prompt).toContain('both includes and excludes');
      expect(result.prompt).toContain('ask the user concise questions');
      expect(result.prompt).toContain('include the logo; avoid the logo.');
    }
  });

  it('does not ask about optional visual choices when the user allows creative direction', () => {
    const result = generatePrompt({ categoryId: 'image-visual', mode: 'quick', role: '', roleIsCustom: false, action: 'Create an illustration of a cat. Choose the composition freely.', context: '', output: '' });
    expect(result.status).toBe('ready');
    if (result.status === 'ready') expect(result.prompt).not.toContain('visual size is not specified');
  });

  it('does not mistake an arbitrary date placeholder for a return-to-work date', () => {
    const result = generatePrompt({ categoryId: 'image-visual', mode: 'quick', role: '', roleIsCustom: false, action: 'Create a flyer with launch day [DATE].', context: '', output: '' });
    expect(result.status).toBe('ready');
    if (result.status === 'ready') {
      expect(result.prompt).toContain('unresolved placeholder [DATE]');
      expect(result.prompt).not.toContain('return date is unresolved');
    }
  });

  it('asks the receiving AI for missing data before reporting real calculations', () => {
    const result = generatePrompt({ categoryId: 'data-productivity', mode: 'quick', role: '', roleIsCustom: false, action: 'Calculate the actual monthly totals.', context: '', output: 'A results table.' });
    expect(result.status).toBe('ready');
    if (result.status === 'ready') expect(result.prompt).toContain('Ask the user for the data before calculating or reporting actual results');
  });

  it('applies the category-specific missing-technology check conservatively', () => {
    const result = generatePrompt({ categoryId: 'coding-development', mode: 'quick', role: '', roleIsCustom: false, action: 'Build a working Windows expense tracker.', context: '', output: 'A working application.' });
    expect(result.status).toBe('ready');
    if (result.status === 'ready') expect(result.prompt).toContain('No language or framework is stated');
    const specified = generatePrompt({ categoryId: 'coding-development', mode: 'quick', role: '', roleIsCustom: false, action: 'Build a TypeScript Windows expense tracker.', context: '', output: '' });
    expect(specified.status).toBe('ready');
    if (specified.status === 'ready') expect(specified.prompt).not.toContain('No language or framework is stated');
  });
});

describe('human-reviewable prompt benchmarks', () => {
  it('generates each realistic category case with all supplied checks intact', () => {
    for (const benchmark of promptBenchmarks) {
      const result = generatePrompt(benchmark.request);
      expect(result.status, benchmark.id).toBe('ready');
      if (result.status !== 'ready') continue;
      expect(result.quality.passed, benchmark.id).toBe(true);
      for (const check of benchmark.checks) expect(result.prompt, `${benchmark.id}: ${check}`).toContain(check);
    }
  });

  it('preserves every Tinaoism holiday requirement and tells the receiving AI to ask for the date', () => {
    const benchmark = promptBenchmarks.find((item) => item.id === 'tinaoism-holiday-announcement');
    expect(benchmark).toBeDefined();
    if (!benchmark) return;
    const result = generatePrompt(benchmark.request);
    expect(result.status).toBe('ready');
    if (result.status === 'ready') {
      expect(result.prompt).toContain(benchmark.request.action);
      expect(result.prompt).toContain("The return date is unresolved at [DATE]. If this placeholder is meant to be replaced, ask the user for the actual date before finalizing; keep [DATE] unchanged until they supply it.");
      expect(result.prompt).not.toMatch(/December\s+(?:9|10|11|12)\b/);
      for (const exact of ['HOLIDAY NOTICE', 'We will be closed on December 8', "Happy Feast of the Immaculate Conception! We'll be back on [DATE].", 'Tinaoism', '1080x1080', 'soft Marian blue']) {
        expect(result.prompt).toContain(exact);
      }
      for (const avoid of ['cluttered layouts', 'misspelled or garbled text', 'tiny fonts', 'stock-photo look', 'overly religious imagery', 'distorted decorations']) {
        expect(result.prompt).toContain(avoid);
      }
      expect(result.prompt).toContain('Keep the following supplied text exactly as written');
      const exactSection = result.prompt.split('## Exact content to preserve')[1]?.split('\n\n## ')[0] ?? '';
      expect(exactSection).toContain("Happy Feast of the Immaculate Conception! We'll be back on [DATE].");
      expect(result.prompt).not.toContain('Use the perspective of Graphic Designer');
    }
  });
});

describe('role catalog', () => {
  it('provides distinct category-specific roles, a sensible default where useful, and no forced general role', () => {
    expect(Object.keys(roleCatalog)).toHaveLength(8);
    expect(roleCatalog['image-visual'].defaultRoleId).toBe('graphic-designer');
    expect(roleCatalog['coding-development'].options.map((role) => role.label)).toContain('QA Engineer');
    expect(roleCatalog['general-other'].defaultRoleId).toBeNull();
    expect(resolveRole('general-other', 'no-specific-role', '')).toBe('');
  });

  it('supports user-defined roles without adding invented credentials', () => {
    expect(resolveRole('coding-development', 'custom-role', '  Accessibility-focused developer  ')).toBe('  Accessibility-focused developer  ');
  });
});
