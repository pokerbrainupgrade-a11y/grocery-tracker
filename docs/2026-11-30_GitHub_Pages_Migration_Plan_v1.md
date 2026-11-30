# Grocery Tracker → GitHub Pages Migration Plan v1

Date: 2026-11-30 (America/Phoenix). Owner: Q. Asana: "Grocery Tracker — GitHub Pages Migration".

## Goal and gate

1. Goal: the grocery app is live at `https://pokerbrainupgrade-a11y.github.io/grocery-tracker/`, built from a new public repo `pokerbrainupgrade-a11y/grocery-tracker`, deployed automatically on every push to `main`. It has every feature of commit `89e1be0` on `v7-meal-planner` (116 regular recipes, 84 Saved Videos, planner, pantry, budgets, family cards, offline).
2. Gate (continue or stop): all live checks in Sprint 3 pass and Q's phone check passes by end of day 2026-11-30. Backstop 2026-12-01. Miss the backstop → stop and report the blocker.
3. Vercel is not used for anything. No Vercel login, deploy or setting is touched in Sprints 0–3.

## Decisions already made (Q, 2026-11-30)

1. New public repo with clean history. Only the `v7-meal-planner` line (29 commits, `2715bf6`..`89e1be0`) goes into it, as `main`. No other branch, no tags.
2. The old private repo `pokerbrainupgrade-a11y/personal-grocery-tracker` and the Mac folder `~/Personal-Apps/personal-grocery-tracker` stay untouched as the archive. Its branches `feature/v8-household-sync` (contains a committed Firebase key), `feature/weekly-meal-planner` and `build/grocery-pwa` must never reach the public repo.
3. No data migration. The new address starts empty; no backup export/import.
4. The 8 family recipe photos become public with the repo. Q accepted this by choosing the public repo.

## Known facts (checked 2026-11-30)

- `main` on the old repo is only "Initial commit" (`2715bf6`) and is an ancestor of `v7-meal-planner`.
- `v7-meal-planner` history contains no Firebase config, no `*.local` file, no API key pattern, no receipt data. Re-verify in Sprint 1.
- Pages blockers: `manifest.webmanifest` uses absolute `"id":"/"`, `"start_url":"/"`, `"scope":"/"`. The site will live under `/grocery-tracker/`, so these must become relative. Service worker registers as `./sw.js` (already relative).
- `vercel.json` carries the security headers (CSP, nosniff, referrer policy). GitHub Pages cannot set headers; CSP and referrer policy move to `<meta>` tags. `frame-ancestors` and `nosniff` cannot be set by meta; record this as an accepted limit.
- `.gitignore` lists `dist/`, `node_modules/`, `.vercel/` only. Secrets stayed untracked by luck. Add `*.local` and `.env*`.
- No `.github/` folder exists. Model the deploy workflow on `~/Personal-Apps/boundless-ops/.github/workflows/deploy.yml`, which already deploys to Pages on push to `main`.

## Sprint 0 — Preflight (read-only, old folder)

1. Tools on this Mac: `git`, `node` ≥ 20, `npm`, `codex`. Check `gh`; if present, whether it is signed in as `pokerbrainupgrade-a11y`. `gh` is optional.
2. `pokerbrainupgrade-a11y/grocery-tracker` does not exist yet.
3. Old folder: `v7-meal-planner` is at `89e1be0`, matches `origin/v7-meal-planner`, `npm test` passes.
4. List every absolute path or root-relative URL in `index.html`, `manifest.webmanifest`, `sw.js`, `*.js`, `styles.css`.
5. Stop condition: any check fails → report and stop.

## Sprint 1 — Create the public repo with clean history

1. Repo creation: if `gh` is signed in, `gh repo create pokerbrainupgrade-a11y/grocery-tracker --public` with no README, license or .gitignore. Otherwise Q creates it in the browser (MANUAL STEPS) and replies "repo created".
2. From the old folder: `git push https://github.com/pokerbrainupgrade-a11y/grocery-tracker.git v7-meal-planner:main`. Nothing else.
3. Clone to `~/Personal-Apps/grocery-tracker`. Verify: one branch (`main`), HEAD `89e1be0`, 29 commits, history scan clean (no `firebase-config`, `*.local`, `AIza…`, `sk-…`, `.env`), no untracked files.
4. Add this plan as `docs/2026-11-30_GitHub_Pages_Migration_Plan_v1.md` and start `docs/2026-11-30_GitHub_Pages_Migration_Log_v1.md` (one dated line per completed step). Commit. Do not push yet.
5. All remaining work happens in `~/Personal-Apps/grocery-tracker`. The old folder is read-only from here on.

## Sprint 2 — Make the app work from /grocery-tracker/ (new folder)

One concern per commit. Show before/after before each write.

1. Manifest: `id`, `start_url`, `scope` → `"./"`. Icons already relative.
2. Fix every absolute path found in Sprint 0 so the app works under a subfolder.
3. Security: add CSP and referrer-policy `<meta>` tags to `index.html` with the same policy `vercel.json` sets (minus `frame-ancestors`). Confirm the app runs with no CSP errors in the console.
4. Remove `vercel.json`. Add `*.local`, `.env*`, `.vercel/` to `.gitignore`.
5. Add `.github/workflows/deploy.yml` modeled on boundless-ops: on push to `main` → install → `npm test` → `npm run build` → upload `dist/` → deploy to Pages. A failing test blocks the deploy.
6. Bump the service-worker cache name.
7. Docs: `README.md` deployment section rewritten for GitHub Pages (push to `main` = live; Vercel retired; old private repo is the archive). Repo `CLAUDE.md` updated the same way.
8. Local subfolder test (Playwright): serve so the app lives at `http://localhost:<port>/grocery-tracker/`. Check: loads with no console errors; service worker installs; offline reload works; manifest valid with correct scope; Meals shows 116 recipes over 10 pages; Saved Videos shows 84; Cannoli Espresso Martini shows "2 fl oz — Vodka"; 25 generated weeks never schedule the 7 excluded recipes; add a recipe to Costco twice with no duplicates; Family shows 6 cards and 8 photos; backup export then import validates.
9. `npm test` 0 failures; `npm run build` passes; Codex review gate clean (global rule).

## Sprint 3 — Go live

1. Enable Pages with source "GitHub Actions". If `gh` is signed in: `gh api -X POST repos/pokerbrainupgrade-a11y/grocery-tracker/pages -f build_type=workflow`. Otherwise Q clicks it (MANUAL STEPS).
2. Push `main`. The workflow must finish green.
3. Live check (Playwright) at `https://pokerbrainupgrade-a11y.github.io/grocery-tracker/`: core files byte-identical to the build of the pushed commit; every Sprint 2 step 8 check repeated live.
4. Q phone check (MANUAL STEPS): open the URL in Safari, Add to Home Screen, open from the icon, confirm 116 recipes and the martini's 2 fl oz, turn on Airplane Mode, reopen — it still works. Delete the old Groceries icon.
5. Write `docs/2026-11-30_GitHub_Pages_Live_Verification_v1.md` with commands, URL, results and commit hash. Commit, push. Gate call.

## Sprint 4 — Retire Vercel and tidy (Q's clicks, confirm-first)

1. Delete the Vercel project `personal-grocery-tracker` (team `anubis-quant`). Needs a Vercel sign-in, probably "Continue with GitHub". If Q can't get in, record "Vercel dormant, old URL still serves the Oct 14 build" and stop there.
2. GitHub → Settings → Applications: revoke Vercel's access if it is listed.
3. Optional: archive the old private repo on GitHub (read-only, reversible).
4. Update `~/Personal-Apps/README.md` if it still says the grocery app deploys to Vercel.
