# White Hands Academy — Session Memory

## Project Goal
Build the world's largest coffee education platform with a National Geographic magazine style: full-bleed images, text-overlaid photos, cinematic luxury.

## Completed
- **Refactored academy-script.js**: removed dead SVG code (SVG object, svg(), bgSVG(), 40 lines of SVG data — saved ~40KB), removed forced 2s loading delay (requestAnimationFrame instead), consolidated init flow via `initUI()`, reduced timeouts (Firebase 500→200ms, AI.init 1200→400ms), fixed file encoding corruption (restored from git)
- **49 local JPG images** in `images/` — all properly named and tracked
- **49 local keys** in `LOCAL_IMGS` Set and `sw.js` cache list
- **`coffee_timeline` image** added (Coffee's Journey Through Time timeline)
- **Magazine CSS**: `.img-c` full-bleed hero 400px (220px mobile) with gradient overlay and white text
- **Magazine classes**: `.mag-card`, `.mag-quote`, `.mag-grid-2`, `.mag-table`
- **JS helpers**: `magHero()`, `magSection()`, `magQuote()`, `magGrid2()`
- PWA with service worker v2
- Offline login via localStorage
- AGENTS.md session memory

## UI/UX Reengineering (design system)
- **New design tokens** in `academy-styles.css`: `--surface/2/3`, `--accent(#b8912f)`/`--accent-strong/#9c7a1f`/`--accent-soft`, `--sp-*`, `--r-*`, `--fs-*`, `--dur-*`, `--shadow-*`, `--line`, `--ok/--warn/--bad/--info`(+soft), `--wrap:1120px`, `--hdr-h:64px`, plus `html[data-theme="dark"]`.
- **Dark theme JS**: `theme`, `setAttr`, `applyTheme`, `toggleTheme`, `initTheme`; `initTheme()` runs first in boot IIFE. Toggle `#themeToggle` in header. `index.html` uses `data-theme="light"`.
- **Header**: compact sticky `header.site-header` contains the logo (inline SVG bean — replaced the MISSING `images/logo.png`), `#tabs` moved inside, `.hdr-actions` (lang + `#themeToggle` + `#ambientToggle` + `#userMenu`), `skip-link`. Duplicate journey button removed.
- **`sHome()` rewritten** + helpers `firstIncompleteLesson`, `continueTarget`, `homeStat`, `typeLabel`; `REF_SOURCES`(15)/`REF_PENDING`(8) constants. Shows `start-panel` (guest) or `progress-panel` (seeded).
- **`sProfile()` → dashboard** (`dash-hero/dash-stats/level-progress/exam-status/badge-grid/progress-mod-list`), helpers `examBestScore`, `levelPassState`, `passPill`.
- **Curriculum status states**: `cardStatus(done,total)` → `.stat-pill.st-new/.st-prog/.st-done` (icon + text, not color-only) on `sCurriculum`/`sModules` cards.
- **Lesson reader**: `readingMinutes(html)` helper + `.ls-crumb` breadcrumb + `.ls-meta` (lesson n/total, reading time) in `sModule`.
- **Exam result**: added `<details class="exam-review">` answer review (derived from existing `q.ans`/`q.opts`; guarded when `opts` missing — `tests.js` passes no opts). CSS: `.rv-item/.rv-ok/.rv-bad`.
- **Testing contract**: `tests.js` uses a fake DOM whose elements have **no `setAttribute`** (use guarded `setAttr`) and runs the boot IIFE in a sandbox. Now **67/67 checks** (was 55) + `content-gate.js` 804/804 green. Cert wording (Test 4) and forbidden-accreditation strings (Test 9) unchanged.
- **Deploy cache-bust applied**: `sw.js` `CACHE='wha-v10'`, `?v=8` (script), `?v=20261018` (CSS). No new deps.
- Report: `docs/UI_REENGINEERING_REPORT.md` (14 sections + Arabic summary).
- `academy-script.js` now ~3338 lines; `academy-styles.css` ~2662 lines (1111/1111 braces balanced).

## Final UI Audit & Hardening (2026-10-17)
- **P1 FIXED — null-safe user name**: an incomplete stored user (no `name`) threw in `updateHeaderUser` → blank SPA. Added `userName(u)` / `userInitial(u)` (≈L395–396); hardened `esc()` with `String(s)` (L394); replaced all former `X.name[0].toUpperCase()` sites.
- **P2 FIXED — a11y**: certificate overlay is now a dialog via `openCertOverlay(ov)` (≈L2835; `role="dialog"`, `aria-modal`, ESC + backdrop close, focus). Keyboard activation: global `keydown` handler (≈L193) for Enter/Space on `[data-nav],.exam-opt,.exam-dot`; `initFocusable()` (≈L162) sets `tabIndex`/`role` on cards; exam options `role="radio"`+`aria-checked`, container `role="radiogroup"` (≈L2721).
- **P3 FIXED**: language persistence — `setLang` (L381) writes `wha_lang`; boot prefers it (≈L3359). AI widget controls got `aria-label`s (≈L3274). Admin list name/email fallback `—` (L3049/L3071).
- **Regressions added**: `tests.js` §11 (+12 checks: null-name render, `userName`/`userInitial`, `cardStatus`, `readingMinutes`, exam-review markers, missing-`opts` tolerance, theme/lang persistence). Suite = **67 checks**.
- **Verified**: render sweep (all tabs × ar/en × 6 user states incl. null-heavy) = **0 problems**; `sAdmin` has an authorization guard (no bypass); no duplicate XP; exam pass idempotent; fail awards nothing.
- **Document-only (owner decision / deploy)**: (D1) Home/Journey/AI-KB say content is "based on SCA standards/references" (certificate copy itself is clean). (D2) **Cache-bust on deploy** — cache-first SW + unchanged `CACHE='wha-v9'` + unchanged `?v=7` ⇒ returning users may get stale JS/CSS; bump `CACHE` or `?v=` at deploy (NOT done automatically). (D3) `sw.js` `ALL_ASSETS` unused; CSS precache key lacks `?v`. (D4) `esc()` not a true HTML escape. (D5) external Google Fonts / Unsplash OG. (D6) `clearOldSessions()` removes `wha_curUser` if `wha_auth_v!=='4'`. (D7) dead `userGreeting()`.
- Report: `docs/UI_FINAL_AUDIT_REPORT.md` (sections A–K + Arabic summary). No browser automation available (no package.json/node_modules/playwright) → static + sandbox only.

## Pending
- [ ] Verify site works after push (open live URL)
- [ ] **Bump `sw.js` CACHE (or `?v=`) on deploy** so this audit's JS/CSS reach returning PWA users
- [ ] Interactive/visual browser testing (Playwright) + a11y audit — no browser env in repo yet
- [ ] Firebase setup (requires user to create Firebase project and paste config)
- [ ] Decide on SCA positioning wording in Home/Journey/AI KB (D1)

## Important Notes
- Site: https://anamasry300-ai.github.io/-White-Hands-Academy/
- Repo: https://github.com/anamasry300-ai/-White-Hands-Academy.git
- Academy path: `C:\Users\Acer\OneDrive\Desktop\Academy`
- Push: `git push` via HTTPS token auth
- Firebase non-functional until user creates project and pastes config
- **Encoding**: Never use PowerShell `Set-Content` for JS — corrupts UTF-8 Arabic. Use `edit` tool or Node.js `fs.writeFileSync` with `'utf8'` instead.
- Original clean file at commit `a5e40ba` — `git checkout a5e40ba -- academy-script.js` restores it if encoding breaks.
- `academy-script.js` now ~3387 lines; `academy-styles.css` ~2662 lines; `tests.js` 67 checks.
