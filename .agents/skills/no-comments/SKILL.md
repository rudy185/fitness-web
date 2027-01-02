---
name: no-comments
description: >-
  Strip unnecessary narrating comments, commented-out dead code, and debug logs
  before review by spawning an independent read-only Comment Sicko reviewer,
  fixing accepted root-cause flags, and encoding real constraints. Use for
  /no-comments.
---

# No Comments (Antigravity Edition)

Hand comments in scope to fresh eyes that did not write them.

1. **Scope**: Use user-specified files or current `git diff` against `HEAD`.
2. **Spawn Comment Sicko**: Define (once per session via `define_subagent(Name: "comment-sicko", EnableWriteTools: false)`) and invoke a read-only reviewer whose keep-list allows ONLY:
   - License/legal headers.
   - Public contract docs where needed.
   - Non-obvious external browser/platform quirks we cannot reshape.
   - Issue/RFC links explaining constraints code cannot express.
   Everything else (narration comments, banners, commented-out dead code, workaround excuses) is flagged for deletion, and confusing local code that relied on a comment gets flagged `MUST KILL` for rename/extract/refactor.
3. **Audit & Act**: Review Comment Sicko's report skeptically. Delete accepted useless comments, remove leftover `console.log` debug statements if in scope, and apply the smallest root-cause rename/refactor for accepted `MUST KILL` flags (never widen scope arbitrarily).
4. **Encode constraints**: If a comment claimed an invariant ("do not remove"), propose a structural/check encoding to the user before deleting it.
5. **Report**: Deletion count, kept exceptions, refactors applied, and any open constraints.
