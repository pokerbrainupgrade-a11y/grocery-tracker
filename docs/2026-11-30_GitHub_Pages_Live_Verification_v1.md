# Grocery Tracker — GitHub Pages Live Verification v1

Date: 2026-11-30 (America/Phoenix). Plan: `docs/2026-11-30_GitHub_Pages_Migration_Plan_v1.md`.
Step-by-step record: `docs/2026-11-30_GitHub_Pages_Migration_Log_v1.md`.

## Result

| Item | Value |
|---|---|
| Live URL | https://pokerbrainupgrade-a11y.github.io/grocery-tracker/ |
| Repo | `pokerbrainupgrade-a11y/grocery-tracker`, public; branches: `main` only; tags: 0 |
| App commit verified live | `69f9fe17ae454bb55b4e7c88cbc763c7ecad8116` (first deploy, workflow run 46461520414, green) |
| Later commits | `7960d1a` and the commit adding this file change only `docs/`; `dist/` is unchanged (build.mjs copies no `docs/` file) |
| Local checks | 11/11 at `http://127.0.0.1:8791/grocery-tracker/` |
| Live checks | 40/40 files byte-identical + 11/11 browser checks |
| Phone check | PASS (Q, iPhone, 2026-11-30) |
| Tests | `npm test` 74/74 |
| Codex review | clean — no P0/P1 (verbatim below) |
| Vercel touched | no |
| Gate (live + phone by 2026-11-30) | PASS |

## What changed (base `89e1be0`, 29 commits pushed unchanged as `main`)

| Commit | Change |
|---|---|
| `db3c8de` | Plan + migration log added to `docs/` |
| `5dbca17` | `manifest.webmanifest` `id`/`start_url`/`scope` `"/"` → `"./"`; new `tests/pages.test.mjs` |
| `c332d98` | Guard test: `index.html` links and `sw.js` cache entries never root-relative |
| `4249484` | CSP + `no-referrer` `<meta>` tags in `index.html` (vercel.json policy minus `frame-ancestors`) |
| `dabc9f5` | `vercel.json` removed; `.gitignore` adds `*.local`, `.env*`; vercel test now asserts the file is gone |
| `18bccda` | `.github/workflows/deploy.yml`: push to `main` → install → `npm test` → build → deploy Pages |
| `fd764b0` | Service-worker cache `grocery-v8-saved-videos` → `grocery-v8-github-pages` |
| `5193797` | README deployment section + new `CLAUDE.md` for GitHub Pages; Vercel retired |
| `5f4580d` | `tests/pages-browser.mjs`: the 11 plan checks against any base URL |
| `69f9fe1`, `7960d1a` | Log lines only |

No app feature, recipe data or styling changed.

## Commands

```
npm test                                   # 74/74
npm run build                              # Static build ready in dist/
python3 -m http.server 8791 --bind 127.0.0.1 -d <dir holding grocery-tracker/ = dist copy>
PLAYWRIGHT_MODULE=<playwright 1.63.0>/index.mjs PAGES_URL=http://127.0.0.1:8791/grocery-tracker/ node tests/pages-browser.mjs
gh api -X POST repos/pokerbrainupgrade-a11y/grocery-tracker/pages -f build_type=workflow
git push origin main                       # 89e1be0..69f9fe1
gh run watch 46461520414 --exit-status     # build 19s, deploy 10s, success
# byte compare: for each file in dist/, curl https://pokerbrainupgrade-a11y.github.io/grocery-tracker/<file> and cmp
PAGES_URL=https://pokerbrainupgrade-a11y.github.io/grocery-tracker/ node tests/pages-browser.mjs
codex review --base 89e1be0
```

## Browser checks (identical results locally and live)

1. Loads titled "Grocery Tracker"; 0 console errors, 0 CSP violations, 0 requests outside `/grocery-tracker/`.
2. Service worker activated, scope = the subfolder, cache `grocery-v8-github-pages` holds 40/40 assets.
3. Manifest HTTP 200 `application/manifest+json`; `id`, `start_url`, `scope` resolve to the subfolder; 2 PNG icons load.
4. Meals: 116 of 116 recipes over 10 pages (12×9, then 8).
5. Saved Videos: 84 of 116.
6. Cannoli Espresso Martini shows "2 fl oz — Vodka".
7. Martini → Costco twice: 7 → 16 → 16 rows, no duplicate names or changed amounts.
8. 25 generated weeks (2026-11-30 … 2027-05-17, 125 meals) schedule 0 of the 7 excluded recipes.
9. Family: 6 cards, 8 photos, each HTTP 200 `image/jpeg` under the subfolder.
10. Backup export passes `migrate()`/`validate()` with 116 recipes; import restores 116 unique recipes.
11. Offline reload: opens from the service worker, 116 of 116, Family 6 cards, saved state identical.

Each new test was first run against a deliberately broken version and failed: manifest scope `/` (check 3),
planner exclusion removed (check 8, scheduled `fb-20261130-onion-honey-tea`, `fb-20261130-baby-first-food-bowl`),
`sw.js` entry `/ui.js`, workflow without `npm test`, missing CSP meta, missing `.gitignore` patterns.

Live byte compare: 40/40 files of the `69f9fe1` build identical; `/grocery-tracker/` serves `index.html` byte-identical.

## Phone check (Q, iPhone Safari)

Old Groceries icon deleted (old address's on-device data discarded by decision: no data migration). New URL opened,
Added to Home Screen, opened from the icon full screen, Meals 116 of 116, martini "2 fl oz — Vodka",
app closed, Airplane Mode on, reopened from the icon: works offline with 116 of 116. Result: PASS.

## Codex review (codex-cli 0.162.1, `codex review --base 89e1be0`, range through `7960d1a`), verbatim

> No actionable regressions were found in the GitHub Pages migration. All 74 automated tests pass. Deployment and browser checks were not rerun in this read-only environment.

An earlier run over `db3c8de..5f4580d` (before the first push) returned the same finding. The commit adding this file
is docs-only and was not separately reviewed.

## Accepted limits and notes

- Pages cannot send HTTP headers: `frame-ancestors` and `X-Content-Type-Options: nosniff` are not set. CSP and referrer policy are `<meta>` tags.
- Workflow warning: `actions/checkout@v4`, `setup-node@v4`, `upload-pages-artifact@v3`, `deploy-pages@v4` target deprecated Node 20 and run forced on Node 24. Not a failure; upgrade the action versions when new majors are confirmed.
- No `package-lock.json`: the workflow uses `npm install` (only dev dependency `fake-indexeddb` 6.2.5, pinned exactly).
- All 29 historical commits carry the account's commit email, which already appears on 10 other public repos of this account.
- GitHub refused the first push until the gh sign-in gained the `workflow` scope (Q granted it).
- Vercel was not used: no Vercel command, login or setting in Sprints 0–3. The old URL still serves the Oct 14 build until Sprint 4.
