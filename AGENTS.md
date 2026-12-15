# grocery-tracker

Costco/Sprouts grocery, inventory, planner and family-recipes PWA. Plain HTML/CSS/JS, no runtime packages.
Node 20+: `npm test` then `npm run build` (copies to `dist/`).

Public repo. Deploys to GitHub Pages at https://pokerbrainupgrade-a11y.github.io/grocery-tracker/ on every push
to `main` (`.github/workflows/deploy.yml`); a failing test blocks the deploy. Vercel is retired: never run a
Vercel command or add `vercel.json`. The app lives under `/grocery-tracker/`, so keep every path relative.

Never commit `*.local` or `.env*` files. Pre-migration history and unmerged branches stay in the private archive
repo `pokerbrainupgrade-a11y/personal-grocery-tracker`; never push them here.

The dated `*_Verification_*.md` files at the root and in `docs/` are verify records; `VERIFICATION.md` is the
checklist. Venture PERS.

Guided cooking: one hand-written guide per recipe in `guides/*.js`, used only while its `source` hash matches the
recipe. Never edit the source recipe files (`*-recipes.js`, Family photos) to fit a guide, never add amounts,
times, temperatures or substitutions the recipe does not state (added help is a `tip`, shown as "Kitchen note"),
and keep Family ingredients out of lists, pantry and the planner. Photos: free stock first, generated last and
labelled; look at each one beside its recipe and record it in `tests/fixtures/photo-review.json`; never add
photos to the service worker's install list. How to add a guide is in README "Guided cooking".
