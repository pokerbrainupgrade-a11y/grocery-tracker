# Store navigation during the V7 saved-data upgrade

The prior release (c66f549) correctly waited for confirmation before copying V7
localStorage data into IndexedDB. Its confirmation was inside a collapsed backup
section, and store selection called the same guarded change function as edits.
Existing users therefore could not switch from Sprouts to Costco and received
an unhelpful migration error. Fresh-device checks did not exercise this path.

Store browsing now works in memory while saving is blocked. It does not write
the old record or bypass confirmation for grocery edits. The copy explanation,
record counts, and “Keep using my saved groceries” button appear above the store
buttons. Saving failures receive a separate message, and storage-controller flags
reflect a completed copy or backup import. The offline cache version was updated.

Verification on October 14, 2026:

- The new existing-data regression failed before the fix: Costco selection left
  Sprouts selected. It passes after the fix, including confirmation, edit/reload,
  preservation of original lists and recipe edits, and an unchanged V7 record.
- All 62 application tests passed. Production build and syntax checks passed.
- A local browser check used 37 synthetic Costco items and 17 synthetic Sprouts
  items. Costco opened before confirmation with no error. After confirmation,
  adding a new Costco item and reloading preserved 38 Costco items and 17 Sprouts
  items. Direct checks confirmed the original V7 string was unchanged and every
  original shopping item and recipe edit remained intact in the new snapshot.
- No real phone data was read, replaced, or cleared during these checks.

Deployment uses the existing personal-grocery-tracker Vercel project and public
address. Firebase and household synchronization are outside this fix.
