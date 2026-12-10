# Agent instructions

## Project purpose

Maintain Tianoism Prompt Studio, a static, model-independent application that organizes user requirements into professional prompts. Guided uses RACO fields; Quick uses a natural-language task description. Both run through the same local TypeScript engine. The app has no API integration, backend, database, accounts, saved prompts, or prompt history.

## Technology and commands

- Strict TypeScript, Vite, vanilla HTML/CSS, npm, and Vitest.
- Do not add a UI framework.
- `npm.cmd run dev`: start the development server.
- `npm.cmd run test`: run all Vitest tests once.
- `npm.cmd run build`: type-check and create the production bundle.
- `npm.cmd run preview`: serve the built site locally.

## Project structure

- `src/main.ts`: in-memory app state, page transitions, theme, confirmation dialogs, and builder integration.
- `src/components/`: category, Guided RACO, Quick, role selector, answer review, and prompt review renderers.
- `src/data/categories.ts`: the eight task categories.
- `src/data/guidedQuestions.ts`: plain-language category-specific Action, Context, and Output copy.
- `src/data/roles.ts`: one category role catalog, default suggestions, custom-role handling, and no-role choice.
- `src/logic/normalizeRaco.ts`: preserves submitted RACO text and labels its fields.
- `src/logic/classifyRequirements.ts`: identifies structured fields, explicit exact text, and placeholders.
- `src/logic/generatePrompt.ts`: shared Guided/Quick generation pipeline.
- `src/logic/`: request mapping, input validation, gap/conflict instructions, prompt assembly, mechanical quality validation, clipboard fallback, theme, and safe navigation.
- `src/templates/`: one category-specific execution and missing-information rule set per task category.
- `src/types.ts`: shared category, answer, RACO request, rule, and generation-result types.
- `src/styles/`: existing brand tokens and responsive component styling.
- `tests/fixtures/benchmarks.ts`: realistic representative requests, including the Tinaoism holiday case.
- `tests/`: behavior, preservation, role catalog, category, clipboard, theme, navigation, and benchmark tests.
- `docs/prompt-quality-benchmarks.md`: human-reviewable generated examples for the eight categories.
- `public/` and `src/assets/`: favicon, brand mark, and licensed bundled fonts.
- `.github/workflows/deploy.yml`: GitHub Pages workflow.

## Coding conventions

- Keep modules small, readable, typed, and beginner-friendly. Keep category rules in their template modules rather than a large switch in `main.ts`.
- Use explicit shared types, named exports, and narrow unions. Never use `any`.
- Treat user text as untrusted. Put it in `.value`/`textContent`; do not interpolate it into executable HTML.
- Preserve exact user text, whitespace, and line breaks. Trim only to test whether a required or optional answer is blank.
- Keep optional RACO fields optional and omit empty sections.
- Keep prompt and input state in memory only.
- Update meaningful tests with behavior changes. Do not remove tests to force a passing run.

## Prompt-engineering rules

- This is deterministic TypeScript, not a language model. Never claim complete semantic understanding or advanced reasoning.
- Guided fields follow RACO: Role is a requested perspective; Action is the required task; Context holds user-supplied facts and constraints; Output describes the deliverable.
- Quick and Guided must use the same generation engine. Quick must preserve the entire original description as the Action instead of pretending to extract details it cannot infer reliably.
- Maintain distinct execution and missing-information logic for all eight categories and exercise each in tests.
- Preserve the requested intent, deliverable, exact text, placeholders, names, dates, numbers, dimensions, URLs, restrictions, and constraints. Never silently change scope or drop a requirement.
- Do not invent names, dates, URLs, figures, sources, citations, market data, claims, credentials, products, brand assets, or results.
- Explicit exact-copy instructions must survive unchanged. Preserve unresolved placeholders unless the user supplies an approved replacement.
- Essential clarification belongs in the generated prompt for the receiving AI to ask the user. Tianoism must not open its own follow-up chat. Ask about only gaps that can materially change accuracy, safety, compatibility, or the deliverable; do not block on optional preferences.
- Keep conflict detection narrow and conservative. Never select a side in a meaningful conflict.
- Keep simple outputs concise and complex supplied details intact. Avoid generic filler, repeated guidance, and unnecessary length.
- Prompt-quality checks are mechanical preservation/structure checks, not proof of subjective quality. Do not claim identical downstream results.

## Accessibility and product quality

- Preserve the deep-green, cream, and orange visual identity, existing logo, IBM Plex Mono/Inter fonts, and responsive editorial layout.
- Keep category selection, Guided/Quick switching, role selection, required/optional states, validation, review/edit, prompt editing, copy feedback, keyboard access, and safe Home/Start Over behavior.
- Preserve Light/Dark preference, visible focus, accessible errors/status, touch usability, and reduced-motion support.
- Prompt review must use the browser Clipboard API when available and a practical manual-copy fallback.

## Dependency, privacy, and security restrictions

- Prefer existing dependencies and browser APIs. Justify any addition before making it; do not add frameworks, AI SDKs, analytics, servers, or paid services.
- Do not add secrets, credentials, private data, or real personal/financial data.
- Do not transmit or save user input. Do not add accounts, APIs, databases, analytics, history, or prompt storage.
- Do not commit, push, create a repository, publish, or deploy unless specifically authorized.

## GitHub Pages and project state

- Keep the Vite production base path and imported static assets compatible with the repository Pages path.
- Keep the workflow aligned with `npm ci`, `npm run test`, and `npm run build`; deploy only from `main`, including for manual dispatch.
- The planned address is `https://tianoism.github.io/Tianoism-Prompt-Studio/`. Never describe it as live unless deployment has been verified.
- Update `README.md` and append to `PROJECT_STATE.md` when behavior changes. Preserve the existing product decisions and planning history; do not replace or delete earlier state records.
- Report actual tests, builds, browser checks, and deployment status only.
