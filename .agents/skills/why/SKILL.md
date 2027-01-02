---
name: why
description: >-
  Investigate why code or behavior in fitness-web was built a certain way by
  reading Git commits and project history rather than guessing from code alone.
  Use when the user invokes /why or asks about design rationale or regressions.
---

# Why

Answer from the historical record, not speculation from current code:

1. Run read-only `git log` / `git show` / `git blame` commands on the relevant files, symbols, or commits to trace when the code was introduced and how each subsequent commit changed it.
2. Cite exact commit hashes and commit messages.
3. Clearly separate **confirmed record** from **your own inferences**, and explicitly state what the Git record does not answer.
