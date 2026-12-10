import { getDefaultRoleId } from '../data/roles';
import { createQuickPromptRequest } from '../logic/buildPromptRequest';
import { validatePromptInput } from '../logic/validateInput';
import { renderRoleSelector } from './roleSelector';
import type { QuickAnswers, TaskCategory } from '../types';

const examples: Readonly<Record<TaskCategory['id'], string>> = {
  'image-visual': 'Create an editorial illustration about urban gardening, with room for a title.',
  'coding-development': 'Build a responsive task list in vanilla TypeScript.',
  'writing-content': 'Draft a welcoming launch email for a community newsletter.',
  'research-analysis': 'Compare the main arguments around remote-first work.',
  'business-strategy': 'Assess options for expanding a small local workshop.',
  'data-productivity': 'Turn weekly sales rows into a clear summary table.',
  'learning-education': 'Explain fractions to a beginner with a few practice problems.',
  'general-other': 'Help plan an organized move across town.',
};

function makeElement<K extends keyof HTMLElementTagNameMap>(tag: K, className?: string): HTMLElementTagNameMap[K] {
  const element = document.createElement(tag);
  if (className) element.className = className;
  return element;
}

export function renderQuickForm(
  root: HTMLElement,
  category: TaskCategory,
  answers: QuickAnswers,
  onGenerate: (answers: QuickAnswers) => void,
  onChange: (answers: QuickAnswers) => void,
  onBackToCategories: () => void,
): void {
  const section = makeElement('section', 'guided-shell quick-form-shell page-enter');
  section.setAttribute('aria-labelledby', 'quick-title');
  const top = makeElement('div', 'guided-topline');
  const back = makeElement('button', 'guided-back');
  back.type = 'button';
  back.textContent = '← Back to categories';
  back.addEventListener('click', onBackToCategories);
  const progress = makeElement('span', 'guided-progress');
  progress.textContent = 'QUICK BUILDER';
  top.append(back, progress);

  const title = makeElement('h2', 'guided-title');
  title.id = 'quick-title';
  title.textContent = 'Start with the thought you have.';
  const intro = makeElement('p', 'guided-intro');
  intro.textContent = `Describe the task in your own words. Quick and Guided use the same prompt engine; add a role only if it helps.`;

  const form = makeElement('form', 'guided-form quick-form raco-form');
  form.noValidate = true;
  const error = makeElement('div', 'guided-errors');
  error.hidden = true;
  error.setAttribute('role', 'alert');
  error.setAttribute('aria-live', 'assertive');
  form.append(error);
  let roleSelection = answers.roleSelection || getDefaultRoleId(category.id);
  let customRole = answers.customRole;

  const field = makeElement('div', 'guided-field guided-field--main');
  const label = makeElement('label', 'guided-label');
  label.htmlFor = 'quickDescription';
  label.append(document.createTextNode('What do you need help with?'));
  const required = makeElement('span', 'field-tag field-tag--required');
  required.textContent = 'Required';
  label.append(required);
  const textarea = makeElement('textarea', 'guided-textarea');
  textarea.id = 'quickDescription';
  textarea.name = 'taskDescription';
  textarea.rows = 8;
  textarea.required = true;
  textarea.value = answers.taskDescription;
  textarea.placeholder = examples[category.id];
  textarea.setAttribute('aria-describedby', 'quick-example');
  const help = makeElement('p', 'field-hint');
  help.id = 'quick-example';
  help.textContent = 'A short request is fine. Include exact wording, constraints, or output requirements if they matter.';
  field.append(label, textarea, help);
  renderRoleSelector(form, category.id, roleSelection, customRole, (value) => {
    roleSelection = value.selection;
    customRole = value.customRole;
    onChange(currentAnswers());
  });

  const actions = makeElement('div', 'guided-actions');
  const generate = makeElement('button', 'primary-button guided-submit');
  generate.type = 'submit';
  generate.append(document.createTextNode('Generate Prompt'));
  const arrow = makeElement('span');
  arrow.setAttribute('aria-hidden', 'true');
  arrow.textContent = '→';
  generate.append(arrow);
  actions.append(generate);
  form.append(field, actions);
  section.append(top, title, intro, form);
  root.replaceChildren(section);

  const currentAnswers = (): QuickAnswers => ({
    ...answers,
    taskDescription: textarea.value,
    roleSelection,
    customRole,
  });
  textarea.addEventListener('input', () => {
    const current = currentAnswers();
    onChange(current);
    if (current.taskDescription.trim()) {
      error.hidden = true;
      textarea.removeAttribute('aria-invalid');
    }
  });
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const current = currentAnswers();
    const request = createQuickPromptRequest(category, current);
    const errors = validatePromptInput(request);
    if (errors.length > 0) {
      error.hidden = false;
      error.textContent = errors.map((item) => item.message).join(' ');
      if (errors.some((item) => item.field === 'action')) {
        textarea.setAttribute('aria-invalid', 'true');
        textarea.focus();
      } else {
        const customInput = form.querySelector<HTMLInputElement>('#customRole');
        customInput?.setAttribute('aria-invalid', 'true');
        customInput?.focus();
      }
      return;
    }
    error.hidden = true;
    textarea.removeAttribute('aria-invalid');
    onGenerate(current);
  });
}
