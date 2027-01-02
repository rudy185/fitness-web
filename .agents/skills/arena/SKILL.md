---
name: arena
description: >-
  Run N parallel independent attempts at the same design or implementation
  brief in isolated workspaces, compare them against a concrete rubric, graft
  the strongest parts into one base, and verify. Use for /arena.
---

# Arena (Antigravity Edition)

Use when one attempt at a non-trivial design, UI layout, or refactor could lock in the wrong shape.

1. **Frame**: State the exact deliverable and derive 3–5 concrete rubric criteria (clarity, maintainability, edge-case handling, visual polish). Candidates see only the task, not the rubric.
2. **Fan out**: Spawn 2–3 independent subagents in parallel via `invoke_subagent` (use `Workspace: "branch"` when editing files, or separate scratch subdirectories under the artifact scratch folder for design proposals; use `TypeName: "self"` or `"poteto-agent"`, optionally varying `Model` across `pro` / `inherit` / `flash` if diverse perspectives help). Each candidate outputs its artifact plus a short rationale of rejected alternatives.
3. **Evaluate & Pick a base**: Read every candidate end to end and score criterion by criterion. Pick the base a maintainer can extend most easily without breaking invariants (on a tie, pick the simpler, smaller API/DOM shape).
4. **Graft**: Port only the 1–2 strongest ideas from losing candidates coherently into the chosen base (redesigning cleanly rather than copy-pasting).
5. **Verify**: Prove the synthesized result works live (`verify-fitness-web` for UI/JS changes).
6. **Report**: Name the chosen base and why, each grafted idea and its source, what was rejected, and the verification result.
