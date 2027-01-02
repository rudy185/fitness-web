# Poteto Mode Playbooks (fitness-web)

Match the user's request to one playbook below and copy its steps into `update_steps`.

## 1. Investigation (read-only question)
1. Clarify scope and gather evidence from code (`how`) and/or Git history (`why`).
2. Separate confirmed facts (`file:line` or commit SHA) from hypotheses.
3. Return a concise answer (or a trade-off table for decisions). Do not modify code.

## 2. Bug fix
1. **Reproduce first**: Trigger the exact bug in the real app (`verify-fitness-web`) or minimal script and record the observed failure.
2. **Trace root cause**: Find the earliest line where DOM, CSS, URL param, or JS state diverges from intent (`Fix Root Causes`).
3. **Apply minimal fix**: Fix the root cause cleanly without adding symptom patches.
4. **Verify live**: Re-run `verify-fitness-web` to confirm the bug is gone, console has zero errors, and related flows still work.
5. **Clean diff**: Strip debug logs and unnecessary comments before reporting.

## 3. Feature
1. **Define data & UI shape first**: Settle the data structure (e.g., `exercises-data.js`, `localStorage` schema for `plans.html`) and DOM contract (`architect` if crossing multiple files).
2. **Prototype open forks**: If layout or interaction has competing options, run `prototype` instead of guessing.
3. **Implement in small verifiable units**: Build cleanly, keeping existing pages intact.
4. **Verify live**: Exercise every new and existing path via `verify-fitness-web` (desktop + mobile viewport if layout changed).
5. **Review & clean**: Run `interrogate` for non-trivial features and `no-comments` on the diff.

## 4. Refactoring (zero behavior change)
1. **Pin current behavior**: Capture screenshots / DOM state of affected pages before touching code (`verify-fitness-web`).
2. **Subtract before adding**: Remove dead code or duplication cleanly in small steps.
3. **Prove behavior unchanged**: Re-verify all affected pages and interactions match the pinned baseline.

## 5. Prototype (cheap visual/behavioral comparison)
1. Build 2-3 competing throwaway options (e.g., in a scratch preview or behind a quick switcher).
2. Open them in the `browser` subagent and capture side-by-side screenshots or timings.
3. Present observed pros/cons and recommend one option for the user to pick before productionizing.

## 6. Visual parity
1. Capture or inspect the reference design/screenshot.
2. Implement layout/CSS changes and capture real browser screenshots at matching viewport sizes.
3. Compare systematically (spacing, alignment, typography, responsive wrapping) and iterate until aligned.

## 7. Multi-phase plan
1. Resolve technical unknowns via quick probes/prototypes first.
2. Break the work into small, independently verifiable milestones (each with an explicit `verify-fitness-web` check).
3. Deliver the plan only; wait for user go-ahead before executing.

## 8. Session pickup
1. Inspect `git status`, `git diff`, and recent `git log` to reconstruct in-flight work.
2. State what is done, what is uncommitted, and the exact resume point.
3. Continue from the resume point without redoing completed work.

## 9. Opening a PR / Ready to commit
1. Review `git diff` and `git status` for unintended edits, leftover `console.log`, or formatting noise.
2. Run `no-comments` on the diff and verify affected pages live via `verify-fitness-web`.
3. Organize small logical commits with clear Conventional Commit / Chinese messages and a concise summary of what changed and how it was verified.
