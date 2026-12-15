import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {migrate,validate,save,load,KEY,ensureStarterRecipes} from '../model.js';
import {ensurePlanner} from '../planner-engine.js';
import {initializeInventory} from '../inventory-model.js';
import {refreshRecipeLines} from '../recipe-model.js';

// Frozen 2026-12-14 from main at eb138df, before the Guided Recipe Cards sprint, by
// tests/fixtures/make-pre-guided-fixture.mjs: synthetic data in every state field, an edited built-in recipe,
// a hand-added recipe and Family checklists. Failure it catches: a sprint change (new cookSessions field,
// guide loading, import checks) that rejects or alters a backup Q exported before the sprint.
const fixture=async()=>JSON.parse(await readFile(new URL('./fixtures/backup-2026-12-14-pre-guided-cards.json',import.meta.url),'utf8'));
const memory=()=>{const values=new Map();return {getItem:k=>values.get(k)??null,setItem:(k,v)=>values.set(k,v)};};

test('a pre-sprint backup validates and imports with lists, pantry, planner, edited recipes and Family checklists unchanged',async()=>{
 const raw=await fixture(),before=structuredClone(raw);
 assert.equal(raw.cookSessions,undefined,'the pre-sprint shape has no cooking sessions');
 // Exactly what Import backup does in app.js before saving.
 const s=migrate(raw);ensurePlanner(s);initializeInventory(s);refreshRecipeLines(s);validate(s);
 for(const key of ['lists','templates','catalog','pantry','familyChecklists','meals','trips','receipts','receiptBatches','budgets','orders','categoryMemory'])assert.deepEqual(s[key],before[key],key);
 assert.deepEqual(s.planner.inventoryEvents,before.planner.inventoryEvents);assert.deepEqual(s.planner.products,before.planner.products);
 assert.deepEqual(s.recipes,before.recipes);
 const edited=s.recipes.find(r=>r.id==='healthy-20261009-chicken-bowls');assert.match(edited.notes,/Added on my phone/);
 assert.ok(s.recipes.some(r=>r.name==='Test Weeknight Rice'));
 assert.deepEqual(s.familyChecklists,{'family-20261009-1':[0,3],'family-20261009-2':[5]});
 ensureStarterRecipes(s);const storage=memory();save(storage,s);assert.deepEqual(load(storage),s);assert.ok(storage.getItem(KEY).length>1000);
});
