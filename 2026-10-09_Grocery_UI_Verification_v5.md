# Grocery UI and explicit store buttons — V5 verification

Date: October 9, 2026, America/Phoenix. Status: owner approved GitHub save and Vercel release at 18:56 America/Phoenix; release in progress.

## Result

- Every regular recipe has separate Add to Costco and Add to Sprouts buttons. Both use the chosen batch and preserve the currently selected store. The batch remains selected after addition. The activated button retains keyboard focus.
- Planned regular meals have separate store destinations too. Family recipes have no store buttons; their original content, eight original photo bytes, and isolated checklists remain unchanged.
- Five actual ARIA tabs: Shopping, Buy again, Pantry, Meals, Family. One tab is selected and tabbable; its associated panel is shown. Left/Right wrap, Home and End select the ends.
- Twelve category colors have icon and text labels. Recipe types use the corresponding food palette. Green anchors the app; Costco actions use cranberry. Native fonts and local SVG icons need no external downloads or runtime packages.
- Mobile rules at 520px and 380px adjust fields, search, rows, cards and buttons. Controls use 48px minimum height; input text is 16px to avoid automatic iOS input zoom. Controls have no motion.

## Evidence

`npm test`: 44 passed, 0 failed. Includes actual app event handlers exercised through a native DOM contract fixture: direct store additions, repeat clicks, retained batch, focused action, planned meals, family isolation, and save/reload. This fixture verifies behavior; it does not render browser layout.

All twelve category text/background pairs exceed 4.5:1 contrast (minimum 5.16:1). Action text, body and secondary text pairs also meet 4.5:1. `npm run build` passed; `dist/ui.js` and all eight original photos are present. Offline cache is bumped to grocery-v5-color-tabs and includes ui.js.

The self-contained review HTML uses a separate preview storage key; it embeds existing original photos and disables service-worker registration. Its bundled JavaScript passed `node --check`. Production continues using grocery-tracker:v1 and retains existing data.

## Limits and release gate

No GitHub write or new Vercel deployment has been submitted for V5. Current build branch remains 1ae4b1af6ec221effcd1d23e6ef7eb20817d8662; current deployed app commit remains 678e8f4802177a100529f55b63d10afa42456c7d.

Browser rendering, actual mobile widths, installed-app storage and offline execution have not been verified for V5. The available browser cannot open a local file preview; protected Vercel preview authentication remains intact. Do not create an authentication bypass or weaken protection. After owner approval, save the reviewed source atomically to build/grocery-pwa, deploy its exact SHA on the existing Anubis Quant Hobby project, verify the stable production URL, and record the release commit and browser findings here.

## Control classification

Software: accessible tabs, direct store targeting, safe DOM rendering, local persistence, offline assets.
Rules: validated store names, existing quantities preserved, duplicate names kept once, pantry Have skips, family checklist isolation, owner approval before release.
AI: none at runtime. Do not build: cloud sync, paid services, new backend, health substitutions to family recipes, external icon/font services, changes to Anubis repositories.
