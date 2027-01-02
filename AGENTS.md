# Fitness Web Agent Rules (Antigravity + pstack)

## Project Overview

Pure static multi-page **HTML / CSS / Vanilla JS** fitness web app (no build step, no bundler):

- `index.html` + `script.js`: Home page, navigation, random training tip (`#tip-button`, `#tip-text`), 3 section cards.
- `exercises.html` + `exercises-data.js` + `exercises.js`: 38-exercise library, front/back SVG muscle map synced with filter buttons (`.muscle-group`, `.filters button`), equipment (`#equipment-filter`) and level (`#level-filter`) filters.
- `exercise-detail.html` + `exercise-detail.js`: Detail view resolved via `?id=<exercise.id>` with front/back primary/secondary muscle highlight, steps, and common mistakes.
- `plans.html`: Weekly workout plan and training log page (upcoming).
- `diet.html`: Nutrition and meal guidance page (upcoming).
- `style.css`: Shared stylesheet across all 5 pages.

## Non-Negotiable Engineering Guardrails

1. **Prove it in a real browser (`verify-fitness-web`)**: Never declare a UI, JS, or CSS change done from reading code alone. Start a local static server and verify affected pages and interactions in the `browser` subagent, checking for console errors and real DOM/visual state.
2. **Trace cross-page impact**: `style.css`, navigation markup, and `exercises-data.js` are shared across multiple HTML pages. Check selectors, global identifiers, and `?id=` links across all pages before editing.
3. **Minimal, root-cause changes**: Fix defects at their source rather than adding defensive workarounds or dead code. Keep code readable without narrating comments.
4. **Separate before serializing**: When running parallel prototypes or competing implementations, isolate each candidate in its own directory or branch so edits never collide.

## Skill Routing Quick Reference

- Default rigorous workflow: `/poteto-mode`
- Clarify or deepen prompt before coding (global): `/in-your-own-words`, `/reframe`, `/sharpen`
- Understand existing code or Git history: `/how`, `/why`, `/teach`
- Design structure or compare competing proposals: `/architect`, `/arena`
- Verify app behavior in real browser: `/verify-fitness-web`
- Adversarial bug hunt or cross-page risk check: `/interrogate`, `/blast-radius`
- Clean comments, prose, or jargon: `/no-comments`, `/unslop`, `/bro`
- Turn repeated mistakes or session lessons into structure: `/correct`, `/reflect`

## Rule Enforcement Table (Maintained by `/correct`)

| Rule | Enforced By | Status |
| :--- | :--- | :--- |
| Every UI/JS/CSS change is verified in a live browser with zero console errors | `verify-fitness-web` skill | Workflow gate |
| Global `exercises` dataset schema matches `exercises.js` and `exercise-detail.js` | Manual / browser check on `exercises.html` & `exercise-detail.html` | To be encoded if drift repeats |
