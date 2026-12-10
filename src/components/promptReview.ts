import { copyToClipboard, type LegacyCopyResult } from '../logic/copyToClipboard';
import type { BuilderMode, PromptQualityReport, TaskCategory } from '../types';

function makeElement<K extends keyof HTMLElementTagNameMap>(tag: K, className?: string): HTMLElementTagNameMap[K] {
  const element = document.createElement(tag);
  if (className) element.className = className;
  return element;
}

export function renderPromptReview(
  root: HTMLElement,
  category: TaskCategory,
  mode: BuilderMode,
  prompt: string,
  quality: PromptQualityReport,
  onPromptChange: (prompt: string) => void,
  onBackToInputs: () => void,
  onStartOver: () => void,
): void {
  const section = makeElement('section', 'guided-shell prompt-review-shell page-enter');
  section.setAttribute('aria-labelledby', 'prompt-review-title');
  const top = makeElement('div', 'guided-topline');
  const back = makeElement('button', 'guided-back');
  back.type = 'button';
  back.textContent = '← Back to inputs';
  back.addEventListener('click', onBackToInputs);
  const progress = makeElement('span', 'guided-progress');
  progress.textContent = 'PROMPT REVIEW';
  top.append(back, progress);

  const eyebrow = makeElement('p', 'eyebrow eyebrow--muted');
  eyebrow.textContent = `${mode === 'guided' ? 'Guided' : 'Quick'} Builder · ${category.name}`;
  const title = makeElement('h2', 'guided-title');
  title.id = 'prompt-review-title';
  title.textContent = 'Your prompt is ready to review.';
  const intro = makeElement('p', 'guided-intro');
  intro.textContent = 'This draft was assembled locally from your answers. Edit it to fit your needs, then copy it into the AI tool you choose.';
  const qualityNote = makeElement('p', 'review-notice prompt-quality-note');
  const passed = Object.values(quality.checks).filter(Boolean).length;
  qualityNote.textContent = `Requirement checks: ${passed}/${Object.keys(quality.checks).length} passed. These checks confirm that supplied text and required prompt sections were carried forward; they do not measure subjective quality.`;
  const field = makeElement('div', 'guided-field guided-field--main prompt-editor-field');
  const label = makeElement('label', 'guided-label');
  label.htmlFor = 'generatedPrompt';
  label.textContent = 'Generated prompt';
  const editor = makeElement('textarea', 'guided-textarea prompt-editor');
  editor.id = 'generatedPrompt';
  editor.rows = 15;
  editor.value = prompt;
  editor.setAttribute('spellcheck', 'true');
  editor.setAttribute('aria-describedby', 'prompt-privacy-note');
  field.append(label, editor);

  const privacy = makeElement('p', 'guided-privacy-note prompt-privacy-note');
  privacy.id = 'prompt-privacy-note';
  privacy.textContent = 'Prompts are created in this browser session only. They are not sent to a service or saved.';
  const status = makeElement('p', 'copy-status');
  status.setAttribute('role', 'status');
  status.setAttribute('aria-live', 'polite');
  status.hidden = true;
  const actions = makeElement('div', 'guided-actions prompt-review-actions');
  const startOver = makeElement('button', 'secondary-button');
  startOver.type = 'button';
  startOver.textContent = 'Start over';
  startOver.addEventListener('click', onStartOver);
  const copy = makeElement('button', 'primary-button guided-submit');
  copy.type = 'button';
  copy.textContent = 'Copy Prompt';
  copy.addEventListener('click', async () => {
    const clipboardWrite = typeof navigator.clipboard?.writeText === 'function'
      ? (value: string): Promise<void> => navigator.clipboard.writeText(value)
      : null;
    const fallbackCopy = (): LegacyCopyResult => {
      editor.focus();
      editor.select();
      try {
        return document.execCommand?.('copy') ? 'copied' : 'selected';
      } catch {
        return 'selected';
      }
    };
    const result = await copyToClipboard(editor.value, clipboardWrite, fallbackCopy);
    status.hidden = false;
    status.className = `copy-status copy-status--${result}`;
    status.textContent = result === 'copied'
      ? 'Prompt copied to the clipboard.'
      : result === 'selected'
        ? 'Clipboard access was unavailable. The prompt is selected; use Ctrl+C or Command+C to copy it.'
        : 'Could not access the clipboard. Select the prompt and copy it manually.';
  });
  actions.append(startOver, copy);
  section.append(top, eyebrow, title, intro, qualityNote, field, privacy, status, actions);
  root.replaceChildren(section);
  editor.addEventListener('input', () => {
    status.hidden = true;
    qualityNote.textContent = 'The automated checks describe the generated draft before your edits. Review any changes you make to ensure supplied requirements still appear.';
    onPromptChange(editor.value);
  });
}
