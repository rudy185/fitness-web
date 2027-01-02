---
name: architect
description: >-
  Settle data structures, DOM/CSS contracts, and module boundaries before
  writing code that spans multiple files or pages in fitness-web. Use when the
  user invokes /architect or asks to design a feature before coding.
---

# Architect

Before writing code that crosses file or page boundaries (for example adding `plans.html` state persistence, extracting shared muscle SVG components, or extending `exercises-data.js`):

1. Trace every HTML, CSS, and JS file the change touches, including shared selectors, global variables, URL query params, and `localStorage` keys.
2. Sketch **two genuinely different shapes** (data schema, DOM structure, script/module boundaries, and state ownership).
3. Compare them and pick the shape where each piece of state has one owner, each task has one supported way, and future edits require touching the fewest files.
4. If the decision is major, contested, or expensive to reverse, escalate to `arena` instead of sketching alone.
5. Present the chosen shape clearly (and stop before coding if the user asked to review first). Redesign instead of patching if workarounds repeat.
