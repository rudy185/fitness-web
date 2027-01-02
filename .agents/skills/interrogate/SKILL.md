---
name: interrogate
description: >-
  Adversarial review of a diff, branch, or design in fitness-web. Spawns
  skeptical reviewers to break the change with real runs or browser repros,
  keeping only proven findings. Reports findings without editing code. Use for
  /interrogate.
---

# Interrogate (Antigravity Edition)

Try to break the change. A finding survives **only** when a real run or live browser check proves it. Do not apply fixes.

1. **Frame**: Determine scope (user-named files or current `git diff` / working tree). Restate the intent briefly; ask if unclear.
2. **Adversarial pass**: Spawn 1–2 read-only reviewers via `invoke_subagent(TypeName: "research", ...)` (and `browser` via `verify-fitness-web` for runtime/UI behavior) with this brief:
   > Break this change. Find real bugs, broken selectors, invalid URL param handling, layout regressions, or logic errors. Report each finding with a title, exact repro steps/command, observed behavior, and expected behavior. Ignore style nitpicks and hypothetical future risks.
3. **Verify each finding**: Reproduce each claimed issue against the real files or running app. Keep only findings proven to violate the intent. Drop everything unproven or purely stylistic.
4. **Output**:
   - **Intent**: brief restatement.
   - **Verified Findings**: repro steps/evidence, why it breaks intent. State "No verified findings" if none survive.
   - **Dropped**: count and reason for dropped items.
