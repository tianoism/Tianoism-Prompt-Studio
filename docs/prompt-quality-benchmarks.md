# Prompt-quality benchmark outputs

These examples are generated from the maintained fixtures with the deterministic local engine. The checklist validates preservation and expected instructions; it does not prove subjective quality.

## tinaoism-holiday-announcement

Category: image-visual

```text
## Action
You are a professional graphic designer creating a social media announcement graphic for a company called 'Tinaoism.'

Create a polished, Facebook-ready announcement graphic (square 1080x1080, 1:1 ratio) informing customers that the company will observe the December 8 non-working holiday in the Philippines (Feast of the Immaculate Conception).

TEXT TO INCLUDE (spell exactly as written):
- Headline: 'HOLIDAY NOTICE'
- Main text: 'We will be closed on December 8'
- Subtext: 'Happy Feast of the Immaculate Conception! We'll be back on [DATE].'
- Brand name: 'Tinaoism' (in the bottom corner as a logo placeholder)

DESIGN STYLE:
- Clean, modern, and warm with a festive Filipino Christmas-season feel
- Color palette: soft Marian blue, white, and gold accents, with touches of warm red
- Decorative elements: a glowing Filipino parol (star lantern), subtle sparkles, and soft bokeh lights. Keep it tasteful and respectful, with no religious figures or statues
- Layout: large bold headline at the top, main message centered, subtext below, with generous white space around the text so it is easy to read on a phone
- Typography: bold sans-serif for the headline, elegant and readable font for the supporting text, high contrast against the background
- Leave a clear space in the bottom corner for a logo

MOOD: Professional, friendly, calm, and celebratory.

AVOID: cluttered layouts, misspelled or garbled text, tiny fonts, stock-photo look, overly religious imagery, distorted decorations.

## Exact content to preserve
Keep the following supplied text exactly as written. Do not rewrite, correct, omit, or replace it without the user's permission:
- Tinaoism.
- HOLIDAY NOTICE
- We will be closed on December 8
- Happy Feast of the Immaculate Conception! We'll be back on [DATE].
- Tinaoism
- [DATE]

## Visual design execution guidance
- Translate the supplied visual direction into an art direction: make the requested subject the visual priority, then use supporting elements, spacing, and contrast to reinforce the stated purpose.
- Turn named colors, mood, lighting, and style into a coherent visual treatment only where the user supplied direction; leave unspecified creative choices open.
- Respect the named platform and supplied dimensions. Keep required text readable at phone size, maintain clear hierarchy, and leave the requested safe spacing around text and brand elements.
- Place supplied brand assets and exact copy as directed. Do not redraw, rewrite, embellish, or replace required text or a logo placeholder.
- Do not invent brand assets, product benefits, ingredients, certifications, or marketing claims.

## Clarify only what is essential
- Before executing the task, review the request for missing facts or conflicting instructions that could materially change accuracy, compatibility, safety, or the requested deliverable.
- If an essential detail is missing or requirements conflict, ask the user concise questions together and wait for their answer before producing the final deliverable. Do not ask about optional creative choices; never invent missing facts, and preserve unresolved placeholders exactly unless the user supplies an approved replacement.
- The return date is unresolved at [DATE]. If this placeholder is meant to be replaced, ask the user for the actual date before finalizing; keep [DATE] unchanged until they supply it.
```

## skincare-advertising-graphic

Category: image-visual

```text
## Role
Use this as the requested professional perspective, not a claim of real-world credentials.
Art Director

## Action
Create a premium skincare ad. Use a minimalist style and warm neutral colors. Keep the product as the main focus.

## Context and requirements
Use only the product photograph and claims supplied by the brand.

## Requested output
A square social ad with clear room for the supplied logo.

## Visual design execution guidance
- Translate the supplied visual direction into an art direction: make the requested subject the visual priority, then use supporting elements, spacing, and contrast to reinforce the stated purpose.
- Turn named colors, mood, lighting, and style into a coherent visual treatment only where the user supplied direction; leave unspecified creative choices open.
- Keep the named product itself as the focal point. Use the supplied palette and restrained spacing to support the product without adding unprovided benefits or claims.
- Use negative space and a limited number of supporting elements so the minimalist direction remains clear rather than decorative.
- Place supplied brand assets and exact copy as directed. Do not redraw, rewrite, embellish, or replace required text or a logo placeholder.
- Do not invent brand assets, product benefits, ingredients, certifications, or marketing claims.

## Clarify only what is essential
- Before executing the task, review the request for missing facts or conflicting instructions that could materially change accuracy, compatibility, safety, or the requested deliverable.
- If an essential detail is missing or requirements conflict, ask the user concise questions together and wait for their answer before producing the final deliverable. Do not ask about optional creative choices; never invent missing facts, and preserve unresolved placeholders exactly unless the user supplies an approved replacement.
```

## windows-expense-tracker

Category: coding-development

```text
## Role
Use this as the requested professional perspective, not a claim of real-world credentials.
Software Engineer

## Action
Create a working Windows expense tracker that imports a CSV and summarizes monthly spending.

## Context and requirements
Keep the imported rows private. Validate malformed amounts and explain setup for a Windows user.

## Requested output
Working application code, tests for CSV parsing and monthly totals, and setup instructions.

## Software engineering execution guidance
- Deliver the artifact the user actually requested. For requested working software, provide a functioning implementation in the stated environment rather than replacing it with pseudocode, a tutorial, or a specification.
- If the user asks for a plan, explanation, or specification, provide that deliverable without assuming they want an implementation.
- Use supplied repository patterns, language, framework, platform, and integration boundaries. Implement the requested behavior with suitable input validation and error handling.
- Add focused tests for behavior that can be tested, and provide setup and usage steps that match the requested deliverable. Never say tests were run unless they were executed.
- Handle personal or financial data conservatively: minimize collection, avoid exposing secrets, validate imports, and explain any storage or privacy behavior.

## Clarify only what is essential
- Before executing the task, review the request for missing facts or conflicting instructions that could materially change accuracy, compatibility, safety, or the requested deliverable.
- If an essential detail is missing or requirements conflict, ask the user concise questions together and wait for their answer before producing the final deliverable. Do not ask about optional creative choices; never invent missing facts, and preserve unresolved placeholders exactly unless the user supplies an approved replacement.
- No language or framework is stated. Ask the user only if that choice materially affects compatibility, installation, or integration; otherwise make a clearly stated, reversible implementation choice without changing the requested deliverable.
```

## professional-business-writing

Category: writing-content

```text
## Role
Use this as the requested professional perspective, not a claim of real-world credentials.
Copywriter

## Action
Write a professional follow-up email after a project kickoff.

## Context and requirements
Audience: a client team. Tone: warm, concise, and confident. Mention that notes will be shared Friday.

## Requested output
A subject line and email body.

## Writing and content execution guidance
- Produce the requested content itself, shaped for the stated purpose, reader, channel, and output format. Keep the central message and point of view consistent throughout.
- Use supplied tone, length, structure, and required wording as constraints. If exact wording is identified, reproduce it verbatim and do not paraphrase or silently omit it.
- Do not fabricate quotations, statistics, credentials, customer stories, citations, or personal experiences. Mark factual claims that need source material instead of presenting them as verified.
- Make the opening and information order fit the named content format, while keeping any call to action and supplied text easy to locate.

## Clarify only what is essential
- Before executing the task, review the request for missing facts or conflicting instructions that could materially change accuracy, compatibility, safety, or the requested deliverable.
- If an essential detail is missing or requirements conflict, ask the user concise questions together and wait for their answer before producing the final deliverable. Do not ask about optional creative choices; never invent missing facts, and preserve unresolved placeholders exactly unless the user supplies an approved replacement.
```

## research-comparison

Category: research-analysis

```text
## Role
Use this as the requested professional perspective, not a claim of real-world credentials.
Research Analyst

## Action
Compare the strongest arguments for and against a four-day workweek.

## Context and requirements
Use peer-reviewed research and clearly separate measured outcomes from opinion.

## Requested output
A comparison table followed by a short limitations section.

## Research and evidence execution guidance
- Answer the stated research question directly. Organize investigation around the supplied scope, period, evidence requirements, and comparison criteria instead of expanding into an unrelated survey.
- Use sources that can actually be checked. Cite the source for factual claims, distinguish evidence from interpretation, and disclose gaps, conflicting evidence, and limitations.
- Do not invent sources, quotations, citations, results, or a research method that was not performed. If current evidence is required, state the date and limits of the search.
- Compare the named options against the same supplied criteria, and make meaningful differences visible rather than blending them into one summary.

## Clarify only what is essential
- Before executing the task, review the request for missing facts or conflicting instructions that could materially change accuracy, compatibility, safety, or the requested deliverable.
- If an essential detail is missing or requirements conflict, ask the user concise questions together and wait for their answer before producing the final deliverable. Do not ask about optional creative choices; never invent missing facts, and preserve unresolved placeholders exactly unless the user supplies an approved replacement.
```

## business-strategy

Category: business-strategy

```text
## Role
Use this as the requested professional perspective, not a claim of real-world credentials.
Business Strategist

## Action
Assess whether a small neighborhood bakery should expand its catering service.

## Context and requirements
The bakery has a small staff and wants to avoid taking on debt. No sales or customer survey data is available.

## Requested output
Options with trade-offs and a low-risk way to test demand.

## Business analysis execution guidance
- Frame the work around the stated business objective and decision. Use the provided constraints, resources, customers, and decision criteria to compare practical options and their trade-offs.
- Separate user-supplied facts from assumptions and recommendations. Identify what evidence would change the decision, and label estimates as estimates only when a method and inputs support them.
- Do not invent market size, revenue, customer research, competitive evidence, budgets, or financial projections. Keep recommendations proportional to the evidence provided.

## Clarify only what is essential
- Before executing the task, review the request for missing facts or conflicting instructions that could materially change accuracy, compatibility, safety, or the requested deliverable.
- If an essential detail is missing or requirements conflict, ask the user concise questions together and wait for their answer before producing the final deliverable. Do not ask about optional creative choices; never invent missing facts, and preserve unresolved placeholders exactly unless the user supplies an approved replacement.
```

## data-automation

Category: data-productivity

```text
## Role
Use this as the requested professional perspective, not a claim of real-world credentials.
Automation Specialist

## Action
Build an automation that calculates weekly totals and flags unusual expense entries.

## Context and requirements
Input will be a CSV export; do not upload it to a third-party service.

## Requested output
A repeatable local workflow with validation and a summary report.

## Data and workflow execution guidance
- Treat the supplied data, process, and desired result as separate requirements. Describe the steps or calculations clearly enough to reproduce, and validate inputs before drawing conclusions.
- Keep the requested workflow and tools in scope. Explain how errors, missing values, duplicates, or unexpected inputs should be handled when they affect the result.
- Respect privacy and handling limits. Do not fabricate sample values, calculations, or claims that a result was verified against data that was not supplied.
- Make the workflow repeatable: identify its input, transformation, output, and any human approval step the user requested.

## Clarify only what is essential
- Before executing the task, review the request for missing facts or conflicting instructions that could materially change accuracy, compatibility, safety, or the requested deliverable.
- If an essential detail is missing or requirements conflict, ask the user concise questions together and wait for their answer before producing the final deliverable. Do not ask about optional creative choices; never invent missing facts, and preserve unresolved placeholders exactly unless the user supplies an approved replacement.
```

## educational-lesson

Category: learning-education

```text
## Role
Use this as the requested professional perspective, not a claim of real-world credentials.
Educator

## Action
Create a lesson that teaches students how to identify reliable online sources.

## Context and requirements
Audience: high-school students who have already practiced basic web searches.

## Requested output
A 45-minute lesson plan with an activity and a short assessment.

## Learning design execution guidance
- Turn the stated topic into a learning experience that advances the supplied objective in a clear order. Explain new terms before relying on them and connect each example to the learner’s goal.
- Match vocabulary, pace, examples, and practice to the learner level and audience the user supplied. Do not assume mastery or prior knowledge that was not stated.
- When the requested deliverable is a lesson or learning activity, include a way to check the stated objective, such as a short practice task or comprehension check, if it fits the requested format.
- Structure the teaching material into usable stages with a clear transition from explanation to guided practice and independent application when appropriate.

## Clarify only what is essential
- Before executing the task, review the request for missing facts or conflicting instructions that could materially change accuracy, compatibility, safety, or the requested deliverable.
- If an essential detail is missing or requirements conflict, ask the user concise questions together and wait for their answer before producing the final deliverable. Do not ask about optional creative choices; never invent missing facts, and preserve unresolved placeholders exactly unless the user supplies an approved replacement.
- The learner’s current level is not stated. Ask about it only if it would materially change the explanation; otherwise start with accessible language and explain any assumed prerequisite.
```

## general-task

Category: general-other

```text
## Action
Help me plan a move to a new apartment.

## Context and requirements
I can pack on weekends and want to keep the process manageable.

## Requested output
A week-by-week checklist.

## General task execution guidance
- Break the stated objective into a direct sequence of work appropriate to the requested deliverable. Keep the result usable for its stated audience and purpose.
- Carry forward the supplied context, preferences, constraints, and output specifications. Do not force the task into an unrelated specialist framework.
- Where facts are missing, state the limit or ask the user if it materially affects correctness. Do not invent details to make the result appear complete.

## Clarify only what is essential
- Before executing the task, review the request for missing facts or conflicting instructions that could materially change accuracy, compatibility, safety, or the requested deliverable.
- If an essential detail is missing or requirements conflict, ask the user concise questions together and wait for their answer before producing the final deliverable. Do not ask about optional creative choices; never invent missing facts, and preserve unresolved placeholders exactly unless the user supplies an approved replacement.
```
