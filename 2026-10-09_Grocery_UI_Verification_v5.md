# Grocery UI and explicit store buttons — V5 verification

Date: October 9, 2026, America/Phoenix. Status: owner approved GitHub save and Vercel release at 18:56 America/Phoenix; published and live controls verified.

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

## Published release and live verification

- App commit: 93c4309abb351b3d402590116e393267f92862c0 on build/grocery-pwa. Source saved atomically against the prior branch head. Existing photos and all other tracked source were retained.
- Vercel production deployment: dpl_H8HpR85J1fFUnnjRhzM9Ugwas2yT, READY, exact matching Git SHA, build 3.629 seconds, alias error null.
- Stable production URL: https://personal-grocery-tracker.vercel.app/ . Browser displayed version 05 after two reloads activated the new service-worker cache.
- While Costco remained selected, Olive-Oil Roasted Carrots at 2× batch added 7 missing ingredients to Sprouts (17 → 24), without changing Costco (43). Repeating the Sprouts action added 0 duplicates and marked 7 existing matches needed. Batch selection remained 2× and focus returned to the activated button. The Costco action matched 7 existing ingredients and preserved that store's quantities.
- Sprouts Shopping displayed Organic carrots at 3 lb, garlic at 4 clove and thyme at 2 tsp. Reload retained Sprouts selection, its 24 items, Costco's 43 items and version 05.
- End moved Shopping to Family; Right wrapped Family to Shopping. Six family cards retained all eight loaded original photos and the pre-existing saved checkbox. No store-add buttons exist in the Family cards.
- Rendered tabs were 68px tall and recipe store buttons 48px tall. Buttons showed the intended cranberry/green colors. Desktop page had no horizontal overflow: viewport and page width both 1348px, main content 800px. Screenshot captured and saved as 2026-10-09_Grocery_UI_Release_v5.jpg.
- No application-origin console errors were observed in the captured log sample; browser-extension metadata messages were excluded.

No authentication settings were changed, no bypass link was created, no services were purchased, and no Anubis repository was modified.

## Remaining verification limits

The available browser has no supported mobile viewport emulation control. Actual 320/375/390/430px browser rendering, a physical phone's installed-app storage, and offline execution have not been verified for V5. Responsive CSS and contrast checks passed; desktop production behavior and reload persistence are verified. The owner should refresh the phone app until version 05 appears and inspect the new controls there. This limit does not change the verified production deployment or functional controls above.

## Control classification

Software: accessible tabs, direct store targeting, safe DOM rendering, local persistence, offline assets.
Rules: validated store names, existing quantities preserved, duplicate names kept once, pantry Have skips, family checklist isolation, owner approval before release.
AI: none at runtime. Do not build: cloud sync, paid services, new backend, health substitutions to family recipes, external icon/font services, changes to Anubis repositories.
