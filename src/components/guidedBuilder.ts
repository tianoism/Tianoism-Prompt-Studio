import { getDefaultRoleId, resolveRole } from '../data/roles';
import { getGuidedQuestionCopy } from '../data/guidedQuestions';
import { preserveGuidedAnswers } from '../logic/guidedAnswers';
import { validateGuidedAnswers } from '../logic/guidedValidation';
import { renderRoleSelector } from './roleSelector';
import type { GuidedAnswers, TaskCategory } from '../types';

function makeElement<K extends keyof HTMLElementTagNameMap>(tag: K, className?: string): HTMLElementTagNameMap[K] {
  const element = document.createElement(tag);
  if (className) element.className = className;
  return element;
}

export function createEmptyGuidedAnswers(category: TaskCategory): GuidedAnswers {
  return { roleSelection: getDefaultRoleId(category.id), customRole: '', action: '', context: '', output: '' };
}

function renderTextField(
  parent: HTMLElement,
  id: 'action' | 'context' | 'output',
  question: string,
  explanation: string,
  placeholder: string,
  value: string,
  required: boolean,
): HTMLTextAreaElement {
  const field = makeElement('div', `guided-field ${id === 'action' ? 'guided-field--main' : 'guided-field--long'}`);
  const label = makeElement('label', 'guided-label');
  label.htmlFor = id;
  label.append(document.createTextNode(question));
  const tag = makeElement('span', required ? 'field-tag field-tag--required' : 'field-tag');
  tag.textContent = required ? 'Required' : 'Optional';
  label.append(tag);

  const textarea = makeElement('textarea', 'guided-textarea');
  textarea.id = id;
  textarea.name = id;
  textarea.rows = id === 'action' ? 5 : 4;
  textarea.value = value;
  textarea.placeholder = placeholder;
  textarea.required = required;
  if (required) textarea.setAttribute('aria-required', 'true');
  const hint = makeElement('p', 'field-hint');
  hint.id = `${id}-hint`;
  hint.textContent = explanation;
  textarea.setAttribute('aria-describedby', hint.id);
  field.append(label, textarea, hint);
  parent.append(field);
  return textarea;
}

export function renderGuidedForm(
  root: HTMLElement,
  category: TaskCategory,
  answers: GuidedAnswers = createEmptyGuidedAnswers(category),
  onReview: (answers: GuidedAnswers) => void,
  onBackToCategories: () => void,
  onAnswersChange?: (answers: GuidedAnswers) => void,
): void {
  const copy = getGuidedQuestionCopy(category.id);
  const section = makeElement('section', 'guided-shell page-enter');
  section.setAttribute('aria-labelledby', 'guided-title');
  const top = makeElement('div', 'guided-topline');
  const backButton = makeElement('button', 'guided-back');
  backButton.type = 'button';
  backButton.textContent = '← Back to categories';
  backButton.addEventListener('click', onBackToCategories);
  const progress = makeElement('span', 'guided-progress');
  progress.textContent = 'GUIDED BUILDER';
  top.append(backButton, progress);

  const title = makeElement('h2', 'guided-title');
  title.id = 'guided-title';
  title.textContent = copy.heading;
  const intro = makeElement('p', 'guided-intro');
  intro.textContent = copy.introduction;
  const racoExplanation = makeElement('p', 'guided-raco-explanation');
  racoExplanation.textContent = 'Role is the perspective. Action is the task. Context holds background and requirements. Output describes the deliverable.';
  const form = makeElement('form', 'guided-form raco-form');
  form.noValidate = true;
  const errors = makeElement('div', 'guided-errors');
  errors.setAttribute('role', 'alert');
  errors.setAttribute('aria-live', 'assertive');
  errors.hidden = true;
  form.append(errors);

  let roleSelection = answers.roleSelection || getDefaultRoleId(category.id);
  let customRole = answers.customRole;
  renderRoleSelector(form, category.id, roleSelection, customRole, (value) => {
    roleSelection = value.selection;
    customRole = value.customRole;
    onAnswersChange?.(readAnswers());
  });
  const action = renderTextField(form, 'action', copy.actionQuestion, 'Action · What the AI should do.', copy.actionPlaceholder, answers.action, true);
  const context = renderTextField(form, 'context', copy.optionalQuestions[0].question, copy.optionalQuestions[0].explanation, copy.optionalQuestions[0].placeholder, answers.context, false);
  const output = renderTextField(form, 'output', copy.optionalQuestions[1].question, copy.optionalQuestions[1].explanation, copy.optionalQuestions[1].placeholder, answers.output, false);

  const actions = makeElement('div', 'guided-actions');
  const review = makeElement('button', 'primary-button guided-submit');
  review.type = 'submit';
  review.append(document.createTextNode('Review RACO details'));
  const arrow = makeElement('span');
  arrow.setAttribute('aria-hidden', 'true');
  arrow.textContent = '→';
  review.append(arrow);
  actions.append(review);
  form.append(actions);
  const privacy = makeElement('p', 'guided-privacy-note');
  privacy.textContent = 'Only Action is required. Leave role, context, and output blank if they are not useful. Answers stay in this page and are not saved or sent anywhere.';
  section.append(top, title, intro, racoExplanation, form, privacy);
  root.replaceChildren(section);

  function readAnswers(): GuidedAnswers {
    return preserveGuidedAnswers({ roleSelection, customRole, action: action.value, context: context.value, output: output.value });
  }

  form.addEventListener('input', () => {
    const current = readAnswers();
    onAnswersChange?.(current);
    if (current.action.trim()) {
      errors.hidden = true;
      form.querySelectorAll('.field-error').forEach((message) => message.remove());
      action.removeAttribute('aria-invalid');
    }
  });
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const current = readAnswers();
    const validation = validateGuidedAnswers(current);
    form.querySelectorAll('.field-error').forEach((message) => message.remove());
    form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('.guided-textarea, .guided-input').forEach((input) => input.removeAttribute('aria-invalid'));
    const errorsToShow = Object.values(validation).filter(Boolean);
    if (errorsToShow.length > 0) {
      errors.hidden = false;
      errors.textContent = errorsToShow.join(' ');
      for (const [fieldId, messageText] of Object.entries(validation)) {
        if (!messageText) continue;
        const input = form.elements.namedItem(fieldId);
        if (!(input instanceof HTMLInputElement || input instanceof HTMLTextAreaElement)) continue;
        input.setAttribute('aria-invalid', 'true');
        const message = makeElement('p', 'field-error');
        message.textContent = messageText;
        input.closest('.guided-field')?.append(message);
        input.focus();
      }
      return;
    }
    onReview(current);
  });
}

export function renderGuidedReview(
  root: HTMLElement,
  category: TaskCategory,
  answers: GuidedAnswers,
  onEdit: () => void,
  onBackToCategories: () => void,
  onGenerate: () => void,
): void {
  const section = makeElement('section', 'guided-shell guided-shell--review page-enter');
  section.setAttribute('aria-labelledby', 'guided-review-title');
  const top = makeElement('div', 'guided-topline');
  const back = makeElement('button', 'guided-back');
  back.type = 'button';
  back.textContent = '← Back to categories';
  back.addEventListener('click', onBackToCategories);
  const progress = makeElement('span', 'guided-progress');
  progress.textContent = 'RACO REVIEW';
  top.append(back, progress);
  const eyebrow = makeElement('p', 'eyebrow eyebrow--muted');
  eyebrow.textContent = 'Guided Builder';
  const title = makeElement('h2', 'guided-title');
  title.id = 'guided-review-title';
  title.textContent = 'Review your requirements.';
  const intro = makeElement('p', 'guided-intro');
  intro.textContent = 'Check the role, task, context, and deliverable. Supplied wording remains unchanged in the prompt.';
  const list = makeElement('dl', 'answer-review');

  const role = resolveRole(category.id, answers.roleSelection, answers.customRole);
  appendAnswer(list, 'Role · Expertise or perspective', role, false);
  appendAnswer(list, getGuidedQuestionCopy(category.id).actionQuestion, answers.action, true);
  appendAnswer(list, getGuidedQuestionCopy(category.id).optionalQuestions[0].question, answers.context, false);
  appendAnswer(list, getGuidedQuestionCopy(category.id).optionalQuestions[1].question, answers.output, false);

  const notice = makeElement('p', 'review-notice');
  notice.textContent = 'The next step builds a task-specific prompt locally. If details appear essential but are missing, the prompt tells the receiving AI to ask you before it begins.';
  const actions = makeElement('div', 'guided-actions guided-review-actions');
  const edit = makeElement('button', 'secondary-button');
  edit.type = 'button';
  edit.textContent = '← Edit answers';
  edit.addEventListener('click', onEdit);
  const generate = makeElement('button', 'primary-button guided-submit');
  generate.type = 'button';
  generate.textContent = 'Generate Prompt';
  generate.addEventListener('click', onGenerate);
  actions.append(edit, generate);
  section.append(top, eyebrow, title, intro, list, notice, actions);
  root.replaceChildren(section);
}

function appendAnswer(parent: HTMLElement, labelText: string, value: string, required: boolean): void {
  const term = makeElement('dt');
  term.textContent = labelText;
  const tag = makeElement('span', required ? 'field-tag field-tag--required' : 'field-tag');
  tag.textContent = required ? 'Required' : 'Optional';
  term.append(tag);
  const detail = makeElement('dd', 'answer-review-answer');
  const statusText = required || value.trim() ? 'Provided' : 'Left blank';
  const status = makeElement('span', `answer-review-status ${statusText === 'Provided' ? 'answer-review-status--provided' : ''}`);
  status.textContent = statusText;
  detail.append(status);
  if (value.trim()) {
    const text = makeElement('p', 'answer-review-text');
    text.textContent = value;
    detail.append(text);
  }
  parent.append(term, detail);
}
