import './styles/main.css';
import './styles/components.css';
import { findCategory, isCategoryId } from './data/categories';
import { renderCategoryGrid } from './components/categoryGrid';
import { createEmptyGuidedAnswers, renderGuidedForm, renderGuidedReview } from './components/guidedBuilder';
import { renderQuickForm } from './components/quickBuilder';
import { renderPromptReview } from './components/promptReview';
import { createGuidedPromptRequest, createQuickPromptRequest } from './logic/buildPromptRequest';
import { generatePrompt } from './logic/generatePrompt';
import { decideHomeNavigation, type SessionContent } from './logic/homeNavigation';
import { getInitialTheme, THEME_STORAGE_KEY, toggleTheme } from './logic/theme';
import type { Theme } from './logic/theme';
import type { BuilderMode, CategoryId, GuidedAnswers, PromptRequest, QuickAnswers } from './types';
import logo from './assets/logo.svg';

const app = document.querySelector<HTMLDivElement>('#app');
if (!app) throw new Error('App root element was not found.');
const appRoot: HTMLDivElement = app;

let selectedCategoryId: CategoryId | null = null;
let selectedMode: BuilderMode = 'guided';
let guidedAnswers: GuidedAnswers | null = null;
let quickAnswers: QuickAnswers = { taskDescription: '', roleSelection: '', customRole: '' };
let activeRequest: PromptRequest | null = null;
let generatedPrompt = '';
let confirmationAction: 'home' | 'start-over' | null = null;

function getSessionContent(): SessionContent {
  return { guidedAnswers, quickAnswers, generatedPrompt };
}

function readSavedTheme(): string | null {
  try { return localStorage.getItem(THEME_STORAGE_KEY); } catch { return null; }
}

let currentTheme: Theme = getInitialTheme(readSavedTheme(), window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false);

function applyTheme(theme: Theme, persist: boolean): void {
  currentTheme = theme;
  document.documentElement.dataset.theme = theme;
  document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#171C1B' : '#F3F0E8');
  if (persist) {
    try { localStorage.setItem(THEME_STORAGE_KEY, theme); } catch { /* Theme remains usable when storage is unavailable. */ }
  }
  const toggle = appRoot.querySelector<HTMLButtonElement>('[data-theme-toggle]');
  if (toggle) {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    toggle.setAttribute('aria-label', `Switch to ${nextTheme} theme`);
    toggle.setAttribute('aria-pressed', String(theme === 'dark'));
    const label = toggle.querySelector<HTMLElement>('[data-theme-label]');
    if (label) label.textContent = theme === 'light' ? 'Light' : 'Dark';
    const icon = toggle.querySelector<HTMLElement>('[data-theme-icon]');
    if (icon) icon.innerHTML = theme === 'light'
      ? '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/>'
      : '<path d="M20.8 14.2A8.5 8.5 0 0 1 9.8 3.2 8.8 8.8 0 1 0 20.8 14.2Z"/>';
  }
}

applyTheme(currentTheme, false);

function renderHeader(sectionLabel: string): string {
  return `
    <header class="site-header">
      <a class="brand" href="#top" data-home-link aria-label="Tianoism Prompt Studio — Home">
        <img class="brand-mark" src="${logo}" alt="" width="42" height="42" />
        <span class="brand-name">tianoism <span>prompt studio</span></span>
      </a>
      <div class="header-actions">
        <span class="header-link">${sectionLabel}</span>
        <button class="theme-toggle" type="button" data-theme-toggle aria-label="Switch theme" aria-pressed="false">
          <svg data-theme-icon viewBox="0 0 24 24" aria-hidden="true" focusable="false"></svg>
          <span data-theme-label></span>
        </button>
      </div>
    </header>`;
}

function goHome(): void {
  guidedAnswers = null;
  quickAnswers = { taskDescription: '', roleSelection: '', customRole: '' };
  activeRequest = null;
  generatedPrompt = '';
  confirmationAction = null;
  selectedCategoryId = null;
  selectedMode = 'guided';
  renderLanding();
  appRoot.querySelector<HTMLButtonElement>('[data-category]')?.focus();
}

function requestHome(): void {
  const decision = decideHomeNavigation(getSessionContent(), null);
  if (decision === 'navigate') {
    goHome();
    return;
  }
  showSessionConfirmation('home');
}

function showSessionConfirmation(action: 'home' | 'start-over'): void {
  confirmationAction = action;
  const dialog = appRoot.querySelector<HTMLDialogElement>('#session-confirm-dialog');
  const title = appRoot.querySelector<HTMLElement>('#session-dialog-title');
  const copy = appRoot.querySelector<HTMLElement>('#session-dialog-copy');
  const confirm = appRoot.querySelector<HTMLButtonElement>('[data-session-confirm]');
  if (!dialog || !title || !copy || !confirm) return;
  if (action === 'start-over') {
    title.textContent = 'Start a new prompt?';
    copy.textContent = 'Starting over will clear your builder answers and any edits to this prompt. You can cancel to keep working.';
    confirm.textContent = 'Clear this session and start over';
  } else {
    title.textContent = 'Return to categories?';
    copy.textContent = 'Going home will discard your Guided or Quick inputs and the current prompt if one exists. You can stay here to keep working.';
    confirm.textContent = 'Discard this session and go home';
  }
  dialog.showModal();
}

function bindHeader(): void {
  appRoot.querySelector<HTMLButtonElement>('[data-theme-toggle]')?.addEventListener('click', () => {
    applyTheme(toggleTheme(currentTheme), true);
  });
  appRoot.querySelector<HTMLAnchorElement>('[data-home-link]')?.addEventListener('click', (event) => {
    event.preventDefault();
    requestHome();
  });
  applyTheme(currentTheme, false);
}

function renderLanding(): void {
  appRoot.innerHTML = `
    ${renderHeader('Choose a category')}
    <main id="top">
      <section class="hero" aria-labelledby="hero-title">
        <div class="hero-copy">
          <p class="eyebrow"><span class="eyebrow-dot"></span> A clearer way to ask</p>
          <h1 id="hero-title">Your idea,<br /><span>understood.</span></h1>
          <p class="hero-description">Turn rough ideas into clear, ready-to-use AI prompts. Describe what you need, and shape a prompt you can review before using with your preferred AI tool.</p>
          <a class="primary-button" href="#start">Find your starting point <span aria-hidden="true">↓</span></a>
          <p class="hero-note"><span aria-hidden="true">✳</span> No model lock-in. Just better ways to explain what you mean.</p>
        </div>
        <div class="hero-art" aria-label="Illustration of a rough idea taking shape as a clear prompt" role="img">
          <div class="art-orbit art-orbit--outer"></div><div class="art-orbit art-orbit--inner"></div>
          <span class="art-spark art-spark--one">✳</span><span class="art-spark art-spark--two">✦</span>
          <div class="idea-card"><span class="idea-label">the thought</span><span class="scribble scribble--one"></span><span class="scribble scribble--two"></span><span class="scribble scribble--three"></span><span class="idea-mark">?</span></div>
          <span class="art-connector" aria-hidden="true">↗</span>
          <div class="prompt-card"><span class="prompt-card-top"><span></span><span></span><span></span><b>your brief</b></span><span class="prompt-line prompt-line--dark"></span><span class="prompt-line"></span><span class="prompt-line prompt-line--short"></span><span class="prompt-check">✓</span></div>
          <span class="art-caption">from fuzzy to focused</span>
        </div>
      </section>
      <section class="start-section" id="start" aria-labelledby="start-title">
        <div class="section-heading"><div><p class="eyebrow eyebrow--muted">Start with the work</p><h2 id="start-title">What are you making?</h2></div><p>Choose a direction to open a builder for your task.</p></div>
        <div class="category-grid" aria-label="Task categories">${renderCategoryGrid()}</div>
      </section>
      <section class="promise-section" aria-label="Product principles"><span class="promise-star" aria-hidden="true">✳</span><p>Good prompts don’t add noise.<br /><strong>They bring your intent into focus.</strong></p><span class="promise-note">Model independent by design</span></section>
    </main>
    <footer class="site-footer"><span class="footer-brand">tianoism prompt studio</span><span>A small project for clearer instructions.</span><span>© 2026 Tianoism</span></footer>`;
  bindHeader();

  appRoot.querySelectorAll<HTMLButtonElement>('[data-category]').forEach((button) => {
    button.addEventListener('click', () => {
      const rawId = button.dataset.category;
      if (!rawId || !isCategoryId(rawId)) return;
      const id: CategoryId = rawId;
      selectedCategoryId = id;
      selectedMode = 'guided';
      guidedAnswers = null;
      quickAnswers = { taskDescription: '', roleSelection: '', customRole: '' };
      activeRequest = null;
      generatedPrompt = '';
      renderBuilderView();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });
}

function renderBuilderView(): void {
  if (!selectedCategoryId) { renderLanding(); return; }
  const category = findCategory(selectedCategoryId);
  if (!category) { selectedCategoryId = null; renderLanding(); return; }

  appRoot.innerHTML = `
    ${renderHeader('Builder workspace')}
    <main id="top" class="guided-page page-enter">
      <div class="builder-context"><p class="eyebrow eyebrow--muted">Your category</p><h1 id="builder-category-title" class="builder-category-title"></h1></div>
      <div class="mode-switch" role="tablist" aria-label="Choose a builder mode" data-active-mode="guided">
        <button type="button" class="mode-button" role="tab" id="guided-mode-tab" aria-controls="builder-root" data-mode="guided" aria-selected="true">Guided</button>
        <button type="button" class="mode-button mode-button--quick" role="tab" id="quick-mode-tab" aria-controls="builder-root" data-mode="quick" aria-selected="false">Quick</button>
      </div>
      <div id="builder-root" role="tabpanel" aria-labelledby="guided-mode-tab"></div>
    </main>
    <footer class="site-footer"><span class="footer-brand">tianoism prompt studio</span><span>Your answers stay in this page for this session.</span><span>© 2026 Tianoism</span></footer>
    <dialog class="home-confirm-dialog" id="session-confirm-dialog" aria-labelledby="session-dialog-title" aria-describedby="session-dialog-copy">
      <div class="dialog-mark" aria-hidden="true">↶</div><p class="eyebrow eyebrow--muted">Leave this session</p>
      <h2 id="session-dialog-title">Return to categories?</h2>
      <p id="session-dialog-copy">Going home will discard this session.</p>
      <div class="dialog-actions"><button class="secondary-button" type="button" data-session-cancel>Cancel</button><button class="primary-button" type="button" data-session-confirm>Discard this session and go home</button></div>
    </dialog>`;
  bindHeader();

  const categoryTitle = appRoot.querySelector<HTMLHeadingElement>('#builder-category-title');
  const root = appRoot.querySelector<HTMLElement>('#builder-root');
  const dialog = appRoot.querySelector<HTMLDialogElement>('#session-confirm-dialog');
  if (!root || !categoryTitle || !dialog) return;
  categoryTitle.textContent = category.name;
  const builderRoot: HTMLElement = root;
  const selectedCategory = category;

  const backToCategories = requestHome;
  appRoot.querySelector<HTMLButtonElement>('[data-session-cancel]')?.addEventListener('click', () => {
    confirmationAction = null;
    dialog.close();
  });
  dialog.addEventListener('cancel', () => { confirmationAction = null; });
  appRoot.querySelector<HTMLButtonElement>('[data-session-confirm]')?.addEventListener('click', () => {
    if (confirmationAction && decideHomeNavigation(getSessionContent(), 'confirm') === 'navigate') {
      dialog.close();
      goHome();
    }
  });

  const modeSwitch = appRoot.querySelector<HTMLElement>('.mode-switch');
  const modeButtons = appRoot.querySelectorAll<HTMLButtonElement>('[data-mode]');
  function returnToInputs(): void {
    selectedMode = activeRequest?.mode ?? selectedMode;
    renderMode();
  }

  function runGeneration(request: PromptRequest): void {
    activeRequest = request;
    const result = generatePrompt(request);
    if (result.status === 'invalid') {
      if (selectedMode === 'guided') showGuided();
      else showQuick();
      return;
    }
    if (result.status === 'quality-error') {
      const message = document.createElement('div');
      message.className = 'guided-errors';
      message.setAttribute('role', 'alert');
      message.textContent = `The prompt did not pass its requirement-preservation checks: ${result.report.issues.map((issue) => issue.message).join(' ')}`;
      const retry = document.createElement('button');
      retry.type = 'button';
      retry.className = 'secondary-button';
      retry.textContent = 'Return to inputs';
      retry.addEventListener('click', returnToInputs);
      builderRoot.replaceChildren(message, retry);
      return;
    }
    generatedPrompt = result.prompt;
    renderPromptReview(builderRoot, selectedCategory, request.mode, generatedPrompt, result.quality, (value) => {
      generatedPrompt = value;
    }, returnToInputs, () => showSessionConfirmation('start-over'));
  }

  function showGuided(): void {
    renderGuidedForm(builderRoot, selectedCategory, guidedAnswers ?? createEmptyGuidedAnswers(selectedCategory), (answers) => {
      guidedAnswers = answers;
      renderGuidedReview(builderRoot, selectedCategory, answers, showGuided, backToCategories, () => {
        runGeneration(createGuidedPromptRequest(selectedCategory, answers));
      });
    }, backToCategories, (answers) => {
      guidedAnswers = answers;
    });
  }

  function showQuick(): void {
    renderQuickForm(builderRoot, selectedCategory, quickAnswers, (answers) => {
      quickAnswers = answers;
      runGeneration(createQuickPromptRequest(selectedCategory, answers));
    }, (answers) => { quickAnswers = answers; }, backToCategories);
  }

  const renderMode = (): void => {
    modeButtons.forEach((button) => button.setAttribute('aria-selected', String(button.dataset.mode === selectedMode)));
    modeSwitch?.setAttribute('data-active-mode', selectedMode);
    builderRoot.setAttribute('aria-labelledby', selectedMode === 'guided' ? 'guided-mode-tab' : 'quick-mode-tab');
    if (selectedMode === 'guided') showGuided();
    else showQuick();
  };
  modeButtons.forEach((button) => button.addEventListener('click', () => {
    if (button.dataset.mode !== 'guided' && button.dataset.mode !== 'quick') return;
    selectedMode = button.dataset.mode;
    renderMode();
  }));
  modeButtons.forEach((button) => button.addEventListener('keydown', (event) => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const buttons = Array.from(modeButtons);
    const currentIndex = buttons.indexOf(button);
    const nextIndex = event.key === 'Home' ? 0
      : event.key === 'End' ? buttons.length - 1
        : (currentIndex + (event.key === 'ArrowRight' ? 1 : buttons.length - 1)) % buttons.length;
    const nextButton = buttons[nextIndex];
    if (!nextButton) return;
    nextButton.focus();
    nextButton.click();
  }));
  renderMode();
}

renderLanding();
