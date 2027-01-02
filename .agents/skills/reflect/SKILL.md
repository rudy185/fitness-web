---
name: reflect
description: >-
  Review the current session after a tricky or long task, extract only lessons
  that would change future agent decisions, and propose targeted edits to
  fitness-web skills or AGENTS.md for user approval. Use for /reflect.
---

# Reflect

Capture reusable workflow improvements from a finished session without bloating docs.

1. Review what went smoothly and where time was wasted or mistakes happened during this session.
2. Keep only lessons that would concretely change a future agent's decision (skip one-off anecdotes).
3. Categorize proposals into:
   - **Accepted (recommended now)**: high-signal edits to a specific skill or `AGENTS.md` (or a structural check per `correct`).
   - **Rejected**: tempting ideas that add noise without changing behavior.
   - **Backlog**: worth revisiting if it happens a second time.
4. Wait for the user's approval before modifying any skill or `AGENTS.md`.
