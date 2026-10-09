# Personal Grocery Tracker

Mobile-first local-first PWA for Costco and Sprouts. Plain HTML, CSS, JavaScript; no runtime dependencies, database, API keys, or recurring costs. Green is the single accent: active store, progress, and primary actions.

## Run and verify

Requires Node.js 20 or later. Run `npm test` for automated checks and `npm run build` to generate `dist/`. Serve `dist/` through any static HTTP server for development. HTTPS is required for installed/offline use, except localhost.

## Controls

- Software: add/edit/remove items; quantities; section grouping; checkboxes; next-trip reset; reusable named lists; device storage; validated backup export/import.
- Rule: source saved on build branch; `vercel.json` disables automatic Git deployments pending owner approval.
- AI: none. No judgment-dependent control is needed.

Data lives in localStorage under `grocery-tracker:v1`. Clearing browser data removes lists. Devices and browsers do not synchronize. Export/import supports migration and backups. Corrupt stored data is preserved and editing stops until a valid backup is imported. Write failures are surfaced instead of reporting success.

## Deployment gate — October 9, 2026

Continue only after 0 failed automated tests, 0 horizontal overflows at 320/375/390/430px, and 1 successful actual-browser reload persistence test. Public deployment additionally requires Q's explicit approval. Current browser checks are pending: this execution environment has no supported browser QA capability. Do not claim a production control passed based on model tests.

Vercel target: Anubis Quant Hobby account, repository `pokerbrainupgrade-a11y/personal-grocery-tracker`. Framework Other; build `npm run build`; output `dist`; no environment variables; no install command required. Select the build branch for manual deployment after approval. Automatic Git deployments are disabled in configuration. Do not enable them or merge into main before approval. Vercel account/project association has not been verified; its connector is not installed.

## Walk test after authorized deployment

1. Open deployed HTTPS URL on iPhone Safari and Android Chrome.
2. Verify seven Costco seed items and empty Sprouts. Add apples to Sprouts, edit to 2 bags, check the item.
3. Reload and close/reopen. Confirm store, quantity and check survive.
4. Save a reusable list, remove an item, reuse the list. Confirm restored item, unchecked state, and no duplicates.
5. Export and re-import backup. Verify lists match. Cancel removal and confirm data is unchanged.
6. Verify no horizontal overflow at 320, 375, 390, 430 and 768 pixels and usable touch targets.
7. Install to Home Screen, open once online, close, enable airplane mode, reopen. Confirm list and editing work offline.
8. Record browser versions, results, deployment URL and exact commit in verification report.

Installed-app storage can differ from browser storage. Use backup import when necessary. Offline assets are versioned in `sw.js`; increment cache name when publishing changed assets.
