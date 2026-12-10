import { CUSTOM_ROLE_OPTION_ID, NO_ROLE_OPTION_ID, roleCatalog } from '../data/roles';
import type { CategoryId } from '../types';

function makeElement<K extends keyof HTMLElementTagNameMap>(tag: K, className?: string): HTMLElementTagNameMap[K] {
  const element = document.createElement(tag);
  if (className) element.className = className;
  return element;
}

export interface RoleSelection {
  selection: string;
  customRole: string;
}

export function renderRoleSelector(
  parent: HTMLElement,
  categoryId: CategoryId,
  selection: string,
  customRole: string,
  onChange: (value: RoleSelection) => void,
): void {
  const wrapper = makeElement('div', 'guided-field role-field');
  const label = makeElement('label', 'guided-label');
  label.htmlFor = 'roleSelection';
  label.append(document.createTextNode('What expertise or perspective should the AI use?'));
  const optional = makeElement('span', 'field-tag');
  optional.textContent = 'Optional';
  label.append(optional);

  const hint = makeElement('p', 'field-hint');
  hint.id = 'role-hint';
  hint.textContent = `A suggested ${roleCatalog[categoryId].defaultRoleId ? 'role is preselected; you can change it or choose No specific role. ' : ''}Role guides the AI's perspective, not real credentials.`;
  const select = makeElement('select', 'guided-select');
  select.id = 'roleSelection';
  select.name = 'roleSelection';
  select.setAttribute('aria-describedby', 'role-hint');

  const catalog = roleCatalog[categoryId];
  const noRole = makeElement('option');
  noRole.value = NO_ROLE_OPTION_ID;
  noRole.textContent = 'No specific role';
  select.append(noRole);
  for (const role of catalog.options) {
    const option = makeElement('option');
    option.value = role.id;
    option.textContent = role.label;
    select.append(option);
  }
  const custom = makeElement('option');
  custom.value = CUSTOM_ROLE_OPTION_ID;
  custom.textContent = 'Write a custom role…';
  select.append(custom);
  select.value = selection;

  const customLabel = makeElement('label', 'guided-label custom-role-label');
  customLabel.htmlFor = 'customRole';
  customLabel.textContent = 'What role should the AI use?';
  const customInput = makeElement('input', 'guided-input');
  customInput.id = 'customRole';
  customInput.name = 'customRole';
  customInput.type = 'text';
  customInput.value = customRole;
  customInput.placeholder = 'For example: accessibility-focused frontend engineer';
  customInput.autocomplete = 'off';

  const syncCustomVisibility = (): void => {
    customLabel.hidden = select.value !== CUSTOM_ROLE_OPTION_ID;
    customInput.hidden = select.value !== CUSTOM_ROLE_OPTION_ID;
    customInput.required = select.value === CUSTOM_ROLE_OPTION_ID;
  };
  const notify = (): void => onChange({ selection: select.value, customRole: customInput.value });
  select.addEventListener('change', () => { syncCustomVisibility(); notify(); });
  customInput.addEventListener('input', notify);
  syncCustomVisibility();
  wrapper.append(label, select, hint, customLabel, customInput);
  parent.append(wrapper);
}
