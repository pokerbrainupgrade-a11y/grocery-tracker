# V7 recovery and deployment verification

Date: October 10, 2026, America/Phoenix.
Authorization: owner explicitly approved recovery, commit, push, and deployment of the grocery PWA. No purchases, resource deletion, or unrelated repository writes.

## Recovery evidence

- Repository: pokerbrainupgrade-a11y/personal-grocery-tracker (private), GitHub repository ID 1412160939.
- Branch: build/grocery-pwa.
- Inspected branch head: 088ca97c6dee4cbcedb8feafebe9bda1460a6350.
- Inspected production application commit: 1a16cbd19e235a171041cd9ca0bf36fcea93a05a (V6).
- Existing Vercel team: anubis-quant, team_MD3rVmgpCoRByiQDPhrgxN6q.
- Existing Vercel project: personal-grocery-tracker, prj_icxdGj9FdUOXzBeriL37AtKR6s6x.
- V7 was absent from the inspected GitHub branch and production deployment. Source and both original PNG atlases were recovered from accessible project files, then every recovered file was compared by Git blob hash with the branch tree. The missing historical deployment report was fetched from GitHub. The local receipt audit and private receipt inputs were excluded from release changes.
- Stable recipe sources, grocery and quantity models, Family modules, and all eight original Family JPEGs remain byte-identical to the GitHub baseline.

## Recovered behavior

1. Thirty-two regular recipes each have a distinct photo slot in two local PNG atlases, totaling 7,483,419 bytes. Generated photographs are labeled serving inspiration.
2. Meals uses pages of 12, 12, and 8 cards with responsive grid columns. Search/filter changes reset pagination; selections persist across pages and filters.
3. Photos and titles open full recipe dialogs with original wording, scaled shopping measures, valid/invalid serving controls, and independent Costco/Sprouts buttons.
4. Buttons and icons use the recovered solid-color depth treatment; no added motion.
5. Family remains separate, with isolated persisted grocery checklists. Ten AIP recipes remain in regular Meals with their dietary labels and original content.

## Release checks

- Fresh recovered draft check: npm test, 57 passed, 0 failed, 0 skipped.
- Fresh recovered draft production build: npm run build, passed on Node 24.19.0.
- The final assembled source, Git commit/tree, Vercel build, and live assets must be verified before reporting a completed deployment.
- Release gate: 0 failed tests, matching committed source and production assets, all 32 service-worker paths present, and no missing requested V7 feature. Gate date: October 10, 2026, America/Phoenix.

## Live verification

Pending the exact V7 commit and production deployment. Automatic Git deployments remain disabled; production is released explicitly to the existing project.

Node DOM contract tests establish application control behavior, not native browser layout, native dialog focus containment, a physical-phone install, or a real network-offline run. Only checks performed during this recovery will be recorded as verified.

## Verification in the local repository before release

- Recovery ZIP: `2026-10-10_Grocery_V7_Recovered_Source_v1.zip`. All 53 file sizes and SHA-256 hashes match its recovery manifest; ZIP CRC checks pass. Eight new files and nine modified files integrated; 36 existing files preserved byte-for-byte, including all Family modules and photos.
- `npm test`: 57 passed, 0 failed, 0 skipped. `npm run build`: passed.
- Chromium browser smoke checks against the production build: all 32 recipes reachable on pages of 12/12/8; every photo opens a populated native recipe dialog and Escape closes it. Both atlases decode at 1254 × 1254. Healthy and AIP filters each show ten cards.
- Invalid servings disable additions; eight-serving recipe additions persist after reload. Family retains six separate cards; ticking a Family ingredient leaves both shopping lists unchanged and persists after reload.
- Browser viewport checks at 320, 375, 390, 430, 820 and 1280 pixels: no document horizontal overflow; gallery columns are 2/2/2/2/3/4. Mobile screenshot inspected for photo grid, buttons and icons.
- Service worker caches all 32 required paths; actual offline browser reload opens the gallery successfully. No JavaScript page errors observed.
- Complete source diff and new modules/tests reviewed; no unrelated files or credential patterns found. Temporary recovery files and browser evidence remain outside the repository. GitHub branch still points to baseline `088ca97c6dee4cbcedb8feafebe9bda1460a6350` before this release.
- These are local browser checks, not yet live deployment checks. Physical-device installation has not been tested. Preview and production verification remain required.
