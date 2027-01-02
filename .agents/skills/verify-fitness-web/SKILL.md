---
name: verify-fitness-web
description: >-
  Project-local end-to-end verification skill for fitness-web. Launches a local
  static HTTP server, drives affected pages in Antigravity's built-in browser
  subagent, checks console errors and real DOM/visual behavior, captures proof,
  and cleans up. Use whenever verifying HTML, CSS, or JS changes in fitness-web.
---

# Verify Fitness Web

Verify `fitness-web` against the **real rendered pages in a browser**, never by reading HTML/JS alone.

## 1. Launch Local Static Server

Start a local HTTP server rooted at `C:\Users\Liu\Desktop\fitness-web` on a free port (default `4173`) as a background daemon (`IsDaemon: true`, `WaitMsBeforeAsync: 500`):

- Prefer Python if available:
  `python -m http.server 4173 --directory "C:\Users\Liu\Desktop\fitness-web"`
- Fallback to Node (`npx --yes serve -l 4173 "C:\Users\Liu\Desktop\fitness-web"`) if Python is unavailable.

Remember the returned `TaskId` so you can stop the server in Step 4.

## 2. Feature Map & Checks (Drive via `browser` Subagent)

Delegate live verification immediately to `invoke_subagent(TypeName: "browser", Model: "flash", Role: "Fitness Web Verifier", Prompt: "...")`. Never scrape or fake browser verification with `curl`.

Include only the flows relevant to the change (or all flows for a full regression pass):

- **Home (`http://localhost:4173/index.html`)**
  - Nav links (`首页`, `动作`, `计划`, `饮食`) render and navigate cleanly.
  - Clicking `#tip-button` populates `#tip-text` with a non-empty training tip.
  - Three entry cards (`动作`, `计划`, `饮食`) link to their target pages.
- **Exercises Library (`http://localhost:4173/exercises.html`)**
  - Initial render displays all 38 exercises and `#result-count` shows `共找到 38 个动作`.
  - Clicking a muscle filter button (`.filters button[data-muscle="胸部"]`) highlights both the button and the matching SVG `.muscle-group[data-muscle="胸部"]`, and filters `#exercise-list`.
  - Clicking an SVG `.muscle-group` syncs the active button; clicking the same active SVG muscle toggles back to `全部`.
  - Combining `#equipment-filter` and `#level-filter` updates `#result-count`; an impossible combination renders `.empty-tip` cleanly.
  - Clicking an `.exercise-card-link` navigates to `exercise-detail.html?id=...`.
- **Exercise Detail (`http://localhost:4173/exercise-detail.html?id=<valid-id>`)**
  - Page title updates to `<动作名> - 我的健身网页`.
  - Front/back SVG muscle map highlights primary (`.primary`) and secondary (`.secondary`) muscles accurately.
  - Steps and common mistakes render cleanly.
  - Invalid/missing `?id=` renders the graceful fallback message without uncaught JS errors.
- **Plans (`http://localhost:4173/plans.html`) & Diet (`http://localhost:4173/diet.html`)**
  - Verify page layout, interactive state (e.g., `localStorage` persistence once implemented), and mobile/desktop responsiveness.
- **Global Health Gate (All Tested Pages)**
  - Zero uncaught `console.error` or `pageerror` exceptions.
  - Zero broken stylesheet/script/image requests (no HTTP 404).
  - Verify responsive layout when CSS changes are involved.

## 3. Evidence

Require the `browser` subagent to return:
1. Observed results per checked flow (`PASS` / `FAIL`) with exact DOM text/counts.
2. Console/network error count.
3. Screenshot proof of key visual states (verified against `BROWSER_HOST_FACTS`).

## 4. Cleanup

After verification finishes, stop the local static server daemon using `manage_task(Action: "kill", TaskId: "<server-task-id>")`. Report final verdict (`VERIFIED`, `FAILED`, or `INCONCLUSIVE`) with concrete evidence.
