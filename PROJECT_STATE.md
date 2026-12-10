# PROJECT STATE

## Project Identity

**Project Name:** Tianoism Prompt Studio<br>
**Project Type:** Web Application<br>
**Current Phase:** Phase 4 — Plan<br>
**Gate Verdict:** REVISE<br>
**Status:** Product definition completed. Planning in progress. No application code written yet.

## 1. Product Overview

Tianoism Prompt Studio is a model-independent website that turns rough ideas and task requirements into clear, professional, natural-language prompts ready to copy into an AI model.

**Product tagline:**

Turn rough ideas into clear, ready-to-use AI prompts.

### Problem

Many AI users struggle to translate their ideas into complete and useful instructions.

Common problems include:
- AI changes the user's intended deliverable.
- AI invents missing facts, brand details, or claims.
- Important requirements are overlooked.
- AI fails to ask questions when essential information is missing.
- Generated prompts contain unnecessary filler and repetition.

### Proposed Solution

A simple prompt-building experience that helps users preserve their intent, clarify important missing information, and generate useful task-specific prompts.

## 2. Target Users

- AI beginners
- Content creators
- Small business owners
- Developers
- Students
- Researchers
- Professionals who use AI for everyday work

## 3. Confirmed Product Decisions

### Builder Experience
- Guided Builder and Quick Builder.

### Saved Prompts
- No prompt history or cloud storage.
- Copy-only workflow.
- No user accounts.

### Visual Direction
- Creative, expressive, modern.
- Avoid generic-looking corporate dashboard design.
- Prioritize usability and readability over decoration.

### AI Model Compatibility
- Model-independent prompt output.
- No guarantee of identical results across AI models.

### Initial Hosting
- GitHub Pages.

### Initial Architecture
- Static client-side website.
- No backend.
- No database.
- No AI API integration.

## 4. MVP Features

### Feature 1: Task Input Builder

Eight task categories:

1. Image & Visual
2. Coding & Development
3. Writing & Content
4. Research & Analysis
5. Business & Strategy
6. Data & Productivity
7. Learning & Education
8. General / Other

Users can choose between:
- Guided Builder: task-specific input fields.
- Quick Builder: free-text task description.

### Feature 2: Task-Aware Prompt Generator

Generate natural-language prompts based on user requirements and category-specific rules.

The generator should:
- Preserve the requested deliverable.
- Preserve important user requirements.
- Distinguish essential and optional missing information.
- Avoid inventing user-specific facts.
- Separate verified facts from creative suggestions and unverified claims.
- Include appropriate clarification instructions.
- Adapt prompt detail to task complexity.
- Avoid unnecessary role descriptions, filler, and repetition.

### Feature 3: Prompt Review and Copy

Users can:
- Review generated prompts.
- Edit generated text.
- Copy prompts.
- Return to inputs and revise their requirements.

No prompt-saving feature in the MVP.

## 5. Product Quality Rules

### Intent Preservation
Never silently change the user's requested deliverable or scope.

### No Invented Information
Never invent missing:
- Names
- Dates
- URLs
- Contact details
- Brand assets
- Product specifications
- Financial information
- Business facts
- Certifications
- Product benefits or claims

### Exact Text Control
Distinguish between:
- Required exact text
- Optional text
- Creative suggestions that require approval

### Clarification Rules
- Ask about essential missing or conflicting information.
- Do not repeat questions already answered.
- Do not block execution for optional details.
- Use clearly identified assumptions only when appropriate.
- Instruct the target AI to wait for essential clarifications before execution.

### Claim and Content Integrity
Do not present unverified marketing, health, business, or product claims as established facts.

### Conciseness
Every instruction must serve a purpose. Avoid generic filler and unnecessary complexity.

### Execution Control
Preserve the user's intended output. For example, a request for a working application must not become an architecture document or pseudocode-only response.

For coding tasks:
- Request appropriate tests.
- Require setup and usage instructions.
- Never claim tests passed unless they were actually executed.

## 6. Technology Stack

**Language:** TypeScript

Reason: Type checking helps catch certain mistakes before runtime and supports maintainable application logic.

**Build Tool:** Vite

Reason: Simple development workflow and production builds for a static website.

**Structure and Styling:**
- HTML
- CSS

**Hosting:** GitHub Pages

### Initial Technical Constraints
- No AI API.
- No backend.
- No database.
- No user accounts.
- No paid services.
- No unnecessary dependencies.

The first version will use deterministic, client-side prompt-generation rules and task-specific templates.

## 7. Important Technical Limitations

Without an AI API or language model, ordinary TypeScript rules cannot reliably understand every nuanced free-text instruction.

The first version must therefore:
- Use structured fields for important task requirements.
- Use category-specific templates and validation rules.
- Provide a Quick Builder with clearly defined limitations.
- Avoid claiming that it fully understands arbitrary natural-language input.
- Be designed so AI-assisted generation can be considered in a future version.

## 8. Initial Folder Structure

```text
Tianoism-Prompt-Studio/
│
├── public/
│   └── favicon.svg
│
├── src/
│   ├── assets/
│   │   └── logo.svg
│   │
│   ├── styles/
│   │   ├── main.css
│   │   └── components.css
│   │
│   ├── data/
│   │   └── categories.ts
│   │
│   ├── templates/
│   │   ├── image.ts
│   │   ├── coding.ts
│   │   ├── writing.ts
│   │   ├── research.ts
│   │   ├── business.ts
│   │   ├── productivity.ts
│   │   ├── learning.ts
│   │   └── general.ts
│   │
│   ├── logic/
│   │   ├── generatePrompt.ts
│   │   ├── validateInput.ts
│   │   └── clarifyMissingInfo.ts
│   │
│   ├── components/
│   │   ├── Header.ts
│   │   ├── CategorySelector.ts
│   │   ├── GuidedBuilder.ts
│   │   ├── QuickBuilder.ts
│   │   └── PromptEditor.ts
│   │
│   ├── main.ts
│   └── types.ts
│
├── tests/
│   ├── generatePrompt.test.ts
│   ├── validateInput.test.ts
│   └── clarifyMissingInfo.test.ts
│
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── .gitignore
├── README.md
├── AGENTS.md
├── PROJECT_STATE.md
└── LICENSE
```

## 8. Implementation update — 2026-12-10

This implementation record supplements the original planning snapshot above. The earlier status line (“No application code written yet”) describes the planning stage and has not been removed; the project now has a working client-side MVP.

### Completed features

- Responsive category selection for all eight approved task categories.
- Guided Builder with the approved category-specific questions, one required main description, optional details, validation, answer review, and edit/return behavior.
- Quick Builder with one required natural-language input and a short category-specific example.
- A local deterministic prompt generator with a separate template for each category. Guided details are included when nonblank; the original task wording is preserved.
- Conservative validation and supported clarification for direct matching include/avoid conflicts. The user's original request remains in the session, and the chosen clarification is included in the generated prompt.
- Editable prompt review, copy feedback with a manual-selection fallback, returning to inputs, regeneration, and confirmation-protected Start Over/Home actions.
- Light/Dark themes, local theme preference, keyboard mode selection, responsive layout, and locally bundled, licensed fonts.
- MIT licensing and GitHub Pages build/deploy workflow preparation.

### Current architecture

- `src/main.ts` coordinates in-page state and navigation.
- `src/components/` renders the category selector, Guided and Quick inputs, clarification step, and prompt review.
- `src/data/` holds the category data and approved Guided question copy.
- `src/templates/` contains eight category-specific rules.
- `src/logic/` validates and maps inputs, detects narrow supported conflicts, assembles prompt sections, handles copy fallback, themes, and safe navigation.
- `tests/` covers all category templates, input preservation, validation, conflict behavior, prompt quality, clipboard fallback, theme selection, and session-navigation decisions.

### Verification

- Baseline before this implementation: 16 tests passed across 4 files; the production build succeeded.
- MVP implementation: `npm run test` passed 32 tests across 6 test files on 2026-12-10; `npm run build` completed successfully with TypeScript checking and Vite production output.
- Manual browser checks covered all eight category-to-Guided paths, Guided review/edit/generation, Quick validation and generation, clarification, prompt editing/copy feedback, return-to-input/regeneration, Home and Start Over cancel/confirm, mode keyboard navigation, theme toggle/persistence, and desktop/tablet/mobile layouts (including 390px and 320px widths without horizontal overflow). Browser console showed no errors during those journeys.
- The development server returned HTTP 200 at `http://localhost:5174/`; the production preview returned HTTP 200 and its built HTML referenced the configured `/Tianoism-Prompt-Studio/` base. GitHub Pages was not deployed.
- Clean first-visit operating-system theme selection, reduced-motion emulation, and coarse-pointer/touch emulation were not separately verified in the browser.

### Limitations and next steps

- Generation is deterministic and does not semantically understand all free-text requests. The current clarification detector only handles explicit matching include/avoid phrases; nuanced conflicts and omissions may go undetected.
- Downstream AI models may interpret the same prompt differently. The app makes no consistency guarantee.
- Inputs and generated prompts exist only in the current browser session and are not saved.
- Before publication, verify the configured repository base path against the actual GitHub repository and run the Actions workflow in GitHub. No deployment or publication has taken place.

## 9. Prompt-engine quality overhaul — 2026-12-10

This addendum records the current implementation and supersedes earlier notes above wherever they describe an in-app clarification step or the earlier generation pipeline. The planning history and previous implementation records are retained.

### Completed in this update

- Reworked both builders around shared RACO prompt input. Guided collects an optional requested perspective (Role), a required task (Action), optional supplied background/constraints (Context), and an optional deliverable (Output). Quick remains a one-task-input flow with an optional role selector.
- Added category-specific role choices, safe custom roles, and a no-specific-role choice where appropriate. A selected role is described as a requested perspective, not a claim of credentials.
- Rebuilt prompt assembly as typed stages for input mapping, RACO preservation, requirement classification, placeholder handling, category-specific guidance, conservative missing-information notes, and structural quality checks.
- Added distinct execution rules for all eight categories. Rules preserve requested deliverables and exact supplied text, omit empty optional sections, and avoid inventing user-specific claims or sources.
- Clarification now belongs to the AI receiving the prompt. Tianoism does not open its own clarification conversation. Supported checks add cautious notes for unresolved placeholders or direct matching include/avoid conflicts; broader ambiguity remains outside this deterministic engine's capabilities.
- Added mechanical prompt-quality reporting and human-reviewable benchmark outputs at `docs/prompt-quality-benchmarks.md`. These checks verify structural preservation and expected instructions; they do not score subjective prompt quality or downstream model performance.
- Fixed mobile width overflow at narrow widths and refreshed a stale role-wording test assertion.

### Current architecture

- `src/main.ts` coordinates category, mode, builder, review, theme, and safe navigation state.
- `src/components/` renders category selection, shared role selection, Guided RACO input/review, Quick input, and editable/copyable prompt review.
- `src/data/roles.ts` defines category role options and defaults; `src/data/guidedQuestions.ts` retains category-specific Guided wording.
- `src/logic/` maps input to shared requests, preserves raw text, classifies exact content and placeholders, applies conservative clarification notes, assembles sections, validates input/output structure, and handles copy/theme/navigation behavior.
- `src/templates/` contains one generation rule module for each task category; templates share small formatting/classification helpers.
- `tests/fixtures/benchmarks.ts` holds representative illustrative examples; tests cover RACO and Quick paths, roles, category guidance, quality checks, and preservation. `docs/prompt-quality-benchmarks.md` shows generated examples for human inspection.

### Current verification

- Latest automated test run: `npm run test` passed **43 tests across 8 files** on 2026-12-10.
- Latest production build: `npm run build` completed successfully on 2026-12-10, including `tsc -b` and Vite production output.
- Prior manual browser checks exercised the complete Guided and Quick generation paths across all eight categories; optional blanks; review/edit and exact-answer retention; prompt editing/copy feedback; back-to-input/regeneration; Home/Start Over cancel and confirm; mode keyboard navigation; theme toggle/persistence; and desktop, 390px, and 320px layouts. Those browser sessions reported no console errors.
- Local development server and production preview previously returned HTTP 200; the production HTML used the configured `/Tianoism-Prompt-Studio/` base. No GitHub Pages deployment was performed.
- A clean first-visit OS theme preference and reduced-motion emulation were not separately verified. Touch emulation was not separately run.

### Current limitations and next steps

- The engine is deterministic TypeScript, not an AI model. It cannot reliably understand every request or detect nuanced contradictions. It preserves input and adds only narrow supported clarification guidance; the receiving AI must ask the user when essential details remain unresolved.
- Mechanical quality checks confirm that key user content and required structural guidance are present. They cannot establish that generated wording is ideal or that different AI models will produce the same outcome.
- All inputs and prompt edits remain in memory only. No API, backend, database, prompt-saving, history, account, or deployment feature was added.
- Before publishing, confirm the actual GitHub repository name matches the configured Pages base and verify Actions settings. No commit, push, publication, or deployment has taken place.

## 10. Public repository and Pages preparation audit — 2026-12-10

This addendum records release-preparation checks only. No commit, push, Pages configuration change on GitHub, publication, or deployment was performed.

### Release preparation changes

- Removed the reported trailing whitespace in the project metadata and bundled font license text, preserving the font license wording and visible metadata line breaks. Removed one extra final blank line from `src/logic/clarifyMissingInfo.ts` and `src/logic/validateInput.ts`.
- Restricted both workflow jobs to `refs/heads/main`, including manual workflow dispatch. The workflow runs on pushes to `main`, uses official GitHub Pages actions, installs with `npm ci`, runs tests and the production build, uploads `dist/`, and deploys with Pages-specific permissions. Pull requests and other refs do not deploy.
- Updated `README.md` with the planned Pages address, explicitly marked as not published, and the local repository setup required before a first push.
- Updated these instructions to document the `main`-only workflow and the planned, not-yet-live address.

### Verification

- `npm.cmd ci` completed successfully after stopping the Vite development server started during earlier verification; it installed the lockfile dependencies and reported 0 vulnerabilities. The first attempt encountered a Windows lock on `esbuild.exe`; it was retried successfully after stopping the exact Vite/esbuild processes. `package.json` and `package-lock.json` were not changed.
- `npm.cmd run test`: **43 tests passed across 8 files**.
- `npm.cmd run build`: succeeded; TypeScript checks and the Vite production build completed.
- Both `git diff --check` and `git diff --cached --check` passed after the whitespace repairs were staged.
- Production preview served the built site at `/Tianoism-Prompt-Studio/` with HTTP 200. The generated JavaScript, CSS, favicon, and all five font assets under that repository subpath also returned HTTP 200.
- `.gitignore` excludes `node_modules/`, `dist/`, environment files (while allowing `.env.example`), local files, coverage, and TypeScript build info. The staged file list contains no environment files, credentials, `node_modules/`, or `dist/`.

### GitHub and local Git status

- The public repository URL resolves to the supplied GitHub repository, and its page currently reports that the repository is empty. A read-only `git ls-remote` returned no refs.
- The local repository has no commits. Its current branch is `master`, not the workflow's intended `main`, and `git remote -v` is empty. No remote or branch change was made. The GitHub CLI (`gh`) is not installed in this environment, so authenticated CLI status and GitHub Pages repository settings could not be checked.
- Project files are staged for the owner's review; no unstaged changes remained at the time of this audit. Confirm the branch/default-branch and configure `origin` before the owner approves the initial push. Then enable GitHub Pages with GitHub Actions as its source. The workflow has not run on GitHub.

### Remaining limitations

- The site is prepared for the planned address `https://tianoism.github.io/Tianoism-Prompt-Studio/`, but that address is not verified live and no deployment has occurred.
- Prompt generation remains deterministic and cannot reliably understand every free-form request. There is no API, backend, database, account, or saved-prompt feature.
