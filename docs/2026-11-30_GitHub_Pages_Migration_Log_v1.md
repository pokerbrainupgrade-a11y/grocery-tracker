# Grocery Tracker → GitHub Pages Migration Log v1

One dated line per completed step (America/Phoenix). Plan: `docs/2026-11-30_GitHub_Pages_Migration_Plan_v1.md`.
Asana: "Grocery Tracker — GitHub Pages Migration" (gid 1221024025045145). Resume from the last line.

- 2026-11-30 08:40 MST — S0.1 Tools: git 2.50.1, node 24.18.0, npm 11.16.0, codex 0.162.1, gh 2.101.0 signed in as pokerbrainupgrade-a11y. Pass.
- 2026-11-30 08:40 MST — S0.2 Repo name pokerbrainupgrade-a11y/grocery-tracker was free. Pass.
- 2026-11-30 08:40 MST — S0.3 Old folder v7-meal-planner = 89e1be0 = origin/v7-meal-planner; npm test 69/69 pass. Pass.
- 2026-11-30 08:40 MST — S0.4 Root-relative paths: only manifest.webmanifest ("id":"/","start_url":"/","scope":"/"). index.html, sw.js, styles.css, *.js already relative (regex literals like /frozen/ are not paths). Pass.
- 2026-11-30 08:45 MST — Pre-push history scan of v7-meal-planner (old folder, read-only): no firebase config, *.local, .env, .vercel/, API key/token patterns, phone numbers or addresses; receipt-catalog.js is an empty placeholder in every version; no tags. Author email on all 29 commits already appears on 10 other public repos of this account — not new exposure. Clean.
- 2026-11-30 08:47 MST — S1.1 Created public empty repo pokerbrainupgrade-a11y/grocery-tracker via gh. Done.
- 2026-11-30 08:55 MST — S1.2 Q pushed v7-meal-planner:main from the old folder (agent push was blocked by the permission guard). Done.
- 2026-11-30 08:56 MST — S1.3 Cloned to ~/Personal-Apps/grocery-tracker: one branch (main), no tags, HEAD 89e1be0, 29 commits, no untracked files, history scan 0 hits. Pass.
- 2026-11-30 08:57 MST — S1.4 Added plan + this log in docs/; committed, not pushed.
- 2026-11-30 08:57 MST — S2.1 manifest id/start_url/scope "/" → "./"; new tests/pages.test.mjs guard proven failing on the old manifest (actual '/'), then npm test 70/70. Committed.
- 2026-11-30 08:57 MST — S2.2 No root paths beyond the manifest (S0.4), so no app file changed. Added a guard test for index.html links + sw.js cache entries; proven failing with sw.js './ui.js'→'/ui.js', restored, npm test 71/71. Committed.
- 2026-11-30 08:57 MST — S2.3 index.html gains CSP meta (vercel.json policy minus frame-ancestors) + referrer no-referrer meta. Guard test proven failing before the edit; npm test 72/72. Browser 'no CSP console errors' check runs in S2.8. Accepted limit: frame-ancestors and nosniff cannot be set by <meta> on Pages. Committed.
- 2026-11-30 08:58 MST — S2.4 Deleted vercel.json; .gitignore adds *.local and .env* (.vercel/ already there). tests/model.test.mjs vercel test now asserts vercel.json is absent (receipt check kept); new git check-ignore guard. Both proven failing before the edit; npm test 73/73. Committed.
- 2026-11-30 08:59 MST — S2.5 Added .github/workflows/deploy.yml (push to main → npm install → npm test → build → upload dist → deploy-pages), modeled on boundless-ops (green 2026-11-30 03:20Z). npm install instead of npm ci (no lockfile); no npm cache; no e2e step (no test:e2e script). Guard test proven failing (file absent; npm test line removed); npm test 74/74; YAML parses. Committed.
- 2026-11-30 08:59 MST — S2.6 sw.js cache grocery-v8-saved-videos → grocery-v8-github-pages; tests/recipes.test.mjs:63 assertion moved with it (proven failing first); npm test 74/74. Committed.
- 2026-11-30 08:59 MST — S2.7 README Deployment section rewritten for GitHub Pages (push to main = live; Vercel retired; private archive repo); README:79 cache line updated. New CLAUDE.md written fresh (old one was untracked in the old folder, so not copied — plan assumed a tracked one). npm test 74/74. Committed.
