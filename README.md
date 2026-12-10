# Tianoism Prompt Studio

> Turn rough ideas into clear, ready-to-use AI prompts.

Tianoism Prompt Studio is a static, model-independent prompt builder. It organizes user-provided requirements, adds task-specific execution guidance, and produces a prompt to review and copy into ChatGPT, Gemini, Claude, or another AI tool.

## The problem it addresses

People often know what they want but have trouble expressing the task, supporting context, constraints, and deliverable clearly. A receiving AI may then change the requested result, overlook a requirement, or invent details to fill a gap. The Studio gives users simple structure and keeps their supplied information available for review.

## Features

- **Guided Builder:** collects RACO information in plain language. Role and Action capture the requested perspective and task; optional Context holds background and constraints; optional Output describes the deliverable.
- **Quick Builder:** accepts one natural-language task description, with an optional category-specific role.
- **Category-specific roles:** each task category has suggested professional perspectives, a custom-role option, and a no-role option. Role labels guide style; they do not claim real credentials.
- **Eight task categories:** Image & Visual; Coding & Development; Writing & Content; Research & Analysis; Business & Strategy; Data & Productivity; Learning & Education; General / Other.
- **Shared generation engine:** Guided and Quick use the same typed RACO pipeline and category-specific execution rules.
- **Receiving-AI clarification instructions:** conservative checks identify supported gaps and direct contradictions. The generated prompt asks the external AI to ask the user before acting when a missing fact materially changes the result. Tianoism does not conduct a follow-up chat.
- **Prompt review:** edit, copy, return to inputs, regenerate, or safely start over.
- Light and Dark themes, responsive layouts, keyboard navigation, visible focus, and reduced-motion support.

## RACO in plain language

RACO is the structure used by the Guided Builder:

- **Role:** what expertise or perspective the receiving AI should use.
- **Action:** what the AI should do. This is the only required Guided field.
- **Context:** background, exact text, references, preferences, requirements, and restrictions. Optional.
- **Output:** the deliverable, format, platform, or specifications. Optional.

Users do not need to know prompt-engineering terminology. Each field includes an explanation and examples. Quick Builder keeps the same engine while preserving a free-form description rather than pretending to extract details it cannot reliably infer.

## How generation works

Generation runs entirely in the browser through deterministic TypeScript rules. The engine preserves each supplied RACO field verbatim, applies one execution rule set for each category, extracts explicitly marked exact text and placeholders for extra protection, adds category-specific missing-information checks, and runs structural preservation checks before showing the prompt.

The checks can detect whether supplied text, exact content, category guidance, and clarification instructions appear in the assembled prompt. They do **not** measure subjective quality or prove that an external AI will follow the prompt.

The system is not a language model and cannot semantically understand every arbitrary request. Its missing-information heuristics are deliberately narrow. Every generated prompt also tells the receiving AI to look for essential gaps or conflicts, ask the user concise questions before acting when needed, and avoid inventing facts. Optional creative details do not block the task.

The [human-reviewable benchmark outputs](docs/prompt-quality-benchmarks.md) show the deterministic outputs for all eight categories, including the Tinaoism holiday-announcement preservation case. Automated checks support review but do not replace it.

## Installation and local use

Install Node.js 22 or newer, then run these commands in the project folder:

```powershell
npm.cmd install
npm.cmd run dev
```

Open the local URL printed by Vite. Choose a category, then select Guided or Quick. Guided lets you review the RACO answers before generating; Quick starts with one task description. Review the generated prompt, make any changes, and copy it into the AI tool you choose. Return to inputs to revise and regenerate.

## Commands

```powershell
npm.cmd run test
npm.cmd run build
npm.cmd run preview
```

- `npm.cmd run test` executes the Vitest suite.
- `npm.cmd run build` type-checks the project and creates the static production site in `dist/`.
- `npm.cmd run preview` serves that built site locally.

## Technology

- TypeScript with strict checks
- Vite
- Vanilla HTML and CSS
- npm and Vitest
- Locally bundled, licensed IBM Plex Mono and Inter fonts

There is no runtime framework, AI SDK, API key, backend, database, paid service, or server dependency.

## Privacy and limitations

- No AI API is used. User input is processed locally in the browser.
- No account, database, prompt history, or saved-prompt feature exists. Inputs and generated prompts remain only in the current page session.
- Role selection is a requested writing perspective, not a claim that the AI has credentials.
- Deterministic rules can miss nuanced omissions and contradictions. Review the prompt before copying it.
- The receiving AI handles any clarification conversation. Different AI models may interpret the same prompt differently.
- Clipboard permission can vary by browser; if clipboard access fails, the prompt is selected for manual copying.

## GitHub Pages

The production Vite base is configured for the `Tianoism-Prompt-Studio` repository. The planned deployment address is <https://tianoism.github.io/Tianoism-Prompt-Studio/>; **the site has not been published and that address is not confirmed live**. The workflow runs `npm ci`, tests, and a production build, then uploads `dist/` and deploys through GitHub Pages. It runs for pushes to `main`; manual dispatch is also restricted to `main`. Pull requests and other branches do not deploy.

Before the first public push, confirm the repository's default branch is `main`, configure the local `origin` remote for `https://github.com/tianoism/Tianoism-Prompt-Studio`, and enable GitHub Pages with GitHub Actions as its source. These repository settings and the first push have not been performed by this project preparation.

## License

MIT; see [LICENSE](LICENSE). Font license notices are included beside the bundled font files.
