---
name: how
description: >-
  Read-only architectural and runtime walkthrough of how a page, script, or
  feature in fitness-web currently works. Use when the user invokes /how or
  asks "how does X work" before editing code.
---

# How

Explore the codebase to answer "how does X work?" questions without modifying any files.

1. If the scope is ambiguous, state your interpretation clearly and explore.
2. For multi-file questions, spawn a read-only `invoke_subagent(TypeName: "research", Role: "Codebase Explorer", Prompt: "...")` to trace DOM elements, event listeners, data flow, and CSS selectors end to end. For small single-file lookups, read the files directly.
3. Present a clear mental model: entry points, data flow, key selectors/state variables, and non-obvious edge cases, citing exact `file:line` references.
