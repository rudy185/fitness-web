---
name: correct
description: >-
  Eliminate recurring agent mistakes in fitness-web at the highest structural
  level possible (architecture > automated check/lint > behavior test > rules),
  prove the check catches a past mistake, and update AGENTS.md. Use for
  /correct.
---

# Correct

When the user keeps correcting the same mistake, change the repo so future sessions cannot repeat it.

1. **Find mistake classes**: Inspect `git log`, recent diffs, workarounds, and `AGENTS.md` (or focus on the mistake class the user named).
2. **Fix at the highest level that works (inverted pyramid)**:
   - **Level 1 (Architecture)**: Eliminate the mistake structurally (single source of truth for shared nav/SVG/data, delete dead paths an agent might copy).
   - **Level 2 (Automated check / script)**: Add a small fast validation script (e.g., checking HTML validity, broken links, or `exercises-data.js` schema) whose error names the exact fix.
   - **Level 3 (Behavior verification)**: Encode the check directly into `.agents/skills/verify-fitness-web/SKILL.md`.
   - **Level 4 (Docs/Rules — last resort)**: Add a rule to `AGENTS.md` only for judgment calls that cannot be checked mechanically.
3. **Prove it**: Demonstrate that the new check fails on a real past mistake and passes after the fix.
4. **Update `AGENTS.md`**: Record the rule and what enforces it in the Rule Enforcement Table.
