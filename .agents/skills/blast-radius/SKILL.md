---
name: blast-radius
description: >-
  Analyze what a seemingly small change in fitness-web could break elsewhere
  (shared CSS selectors, global JS names, cross-page links, query params) and
  prove the key safety fact by running real code or browser checks. Use for
  /blast-radius.
---

# Blast Radius

Find what a small change breaks somewhere else before shipping. Listing callers is not enough; prove the safety fact by running code or checking the live app.

1. **Read the change**: Inspect the exact diff, modified classes/IDs, global variables (e.g., `exercises`), URL params (`?id=`), and `style.css` rules.
2. **Find the one safety fact**: Identify the single critical fact that makes the change safe (e.g., "`.active` under `.muscle-group` does not match `.detail-muscle-group` on `exercise-detail.html`").
3. **Look past simple grep**: Check CSS cascade specificity, script load order, shared nav/footer markup across all 5 HTML files, and empty/invalid URL params.
4. **Prove it**: Run a quick verification script or live check via `verify-fitness-web`. Report which confidence level you reached (1: asserted -> 2: cited `file:line` -> 3: traced path -> 4: ran script -> 5: reproduced/verified in live browser).
5. **Output**: What changed, the one safety fact + proof (or `unproven`), confirmed risks with `file:line`, cleared checks, and the cheapest check to run before committing.
