import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {migrate,validate,save,load,KEY,ensureStarterRecipes} from '../model.js';
import {ensurePlanner} from '../planner-engine.js';
import {initializeInventory,productFor,availableStock,updateStock,setPackageSize,setCountsAs,setNoMatch,saveInventoryBatch,parseInventoryBatch} from '../inventory-model.js';
import {addRecipeIngredients,coveredLine} from '../recipe-model.js';

// Frozen on 2026-12-03 from the main branch with the app's own functions (make-fixture script in the
// Pantry Math verification record). It is the shape of a backup Q could export from his phone today:
// legacy "have" pantry rows, inventory rows with events, an alias, an essential, prices, a purchase,
// recipe-driven list lines with recipeAmounts, manual lines, a template, a meal and budgets.
// Failure it catches: a later validate() or import change that rejects or alters a real existing backup.
// The fixture predates recipes seeded later; load() adds those, so round trips seed them first.
const fixture=async()=>JSON.parse(await readFile(new URL('./fixtures/backup-2026-12-03-main.json',import.meta.url),'utf8'));
const memory=()=>{const values=new Map();return {getItem:k=>values.get(k)??null,setItem:(k,v)=>values.set(k,v)};};

test('a backup exported from today\'s main still validates, imports and round-trips unchanged',async()=>{
 const raw=await fixture(),before=structuredClone(raw);
 const s=migrate(raw);assert.equal(s,raw);
 // Exactly what Import backup does in app.js before saving.
 ensurePlanner(s);initializeInventory(s);validate(s);
 assert.deepEqual(s.lists,before.lists);assert.deepEqual(s.planner.products.filter(p=>p.aliases.length),before.planner.products.filter(p=>p.aliases.length));
 // Import baselines legacy "have" rows into inventory history (today's behaviour): same rows, same amounts, legacy row now Needs quantity.
 assert.deepEqual(s.pantry.map(p=>[p.name,p.amount,p.unit]).sort(),before.pantry.map(p=>[p.name,p.amount,p.unit]).sort());
 assert.equal(s.pantry.find(p=>p.name==='Kinder seasoning').inventoryConfirmed,false);assert.equal(s.planner.inventoryEvents.length,before.planner.inventoryEvents.length+1);
 ensureStarterRecipes(s);const storage=memory();save(storage,s);assert.deepEqual(load(storage),s);
 assert.equal(storage.getItem(KEY).length>1000,true);
});

test('the fixture keeps the data Q relies on: pantry rows, recipe lines, aliases, essentials and history',async()=>{
 const s=migrate(await fixture());
 assert.equal(s.pantry.length,6);assert.equal(s.lists.Costco.length,13);assert.equal(s.lists.Sprouts.length,16);
 assert.equal([...s.lists.Costco,...s.lists.Sprouts].filter(i=>i.recipeAmounts&&typeof i.recipeRequired==='string').length,20);
 assert.ok(s.lists.Sprouts.some(i=>i.name==='Lean ground beef'&&i.notes==='Manual Sprouts line'&&!i.recipeAmounts));
 assert.ok(s.lists.Costco.some(i=>i.name==='Organic bananas'&&i.price===.25));
 assert.ok(s.pantry.some(p=>p.name==='Kinder seasoning'&&p.stock==='have'&&p.inventoryConfirmed===undefined),'legacy have row');
 assert.ok(s.pantry.some(p=>p.name==='Spinach'&&p.inventoryConfirmed===false),'unconfirmed row');
 assert.equal(s.planner.products.length,5);assert.deepEqual(productFor(s,'Jasmine rice').name,'Rice');
 assert.equal(s.planner.inventoryEvents.length,6);assert.ok(s.planner.inventoryEvents.some(e=>e.kind==='purchase'&&e.id==='fx-purchase'));
 assert.equal(s.planner.essentials.length,2);assert.equal(s.planner.prices.length,1);assert.equal(s.templates.length,1);assert.equal(s.meals.length,1);assert.equal(s.budgets.Costco,250);
 assert.equal(availableStock(s,'Grass-fed ground beef','lb'),.5);assert.equal(availableStock(s,'Eggs','each'),18);assert.equal(availableStock(s,'Spinach','bag'),0);
});

// Failure caught: an export → import round trip dropping package sizes, matching links, partial amounts or stock notes.
test('export → import round trip keeps package sizes, counts-as and don’t-match links, partial amounts and recipe stock notes',async()=>{
 const s=migrate(await fixture());ensurePlanner(s);initializeInventory(s);
 saveInventoryBatch(s,parseInventoryBatch('1 1/2 bag oats\nhalf jar salsa'));setPackageSize(s,productFor(s,'Rice').id,{unit:'bag',amount:25,to:'lb'});setCountsAs(s,productFor(s,'Grass-fed ground beef').id,['Lean ground beef']);setNoMatch(s,productFor(s,'Eggs').id,['Duck eggs']);
 updateStock(s,{name:'Butter',amount:.75,unit:'lb',store:'Costco',category:'Dairy & eggs'});let n=0;addRecipeIngredients(s,{id:'rt',name:'Round trip','ingredients':'Lean ground beef | 2 | lb\nRice | 2 | lb\nButter | 4 | oz'},1,()=>'rt-'+n++,'Sprouts');
 validate(s);const exported=JSON.parse(JSON.stringify(s)),imported=migrate(exported);ensurePlanner(imported);initializeInventory(imported);validate(imported);
 assert.deepEqual(imported.planner.products,s.planner.products);assert.deepEqual(imported.lists,s.lists);assert.deepEqual(imported.pantry.map(p=>[p.name,p.amount,p.unit]),s.pantry.map(p=>[p.name,p.amount,p.unit]));
 assert.deepEqual(productFor(imported,'Rice').packages,[{unit:'bag',amount:25,to:'lb'}]);assert.deepEqual(productFor(imported,'Grass-fed ground beef').countsAs,['Lean ground beef']);assert.deepEqual(productFor(imported,'Eggs').noMatch,['Duck eggs']);
 assert.equal(imported.pantry.find(p=>p.name==='oats').amount,1.5);assert.equal(imported.pantry.find(p=>p.name==='salsa').amount,.5);assert.equal(imported.pantry.find(p=>p.name==='Butter').quantity,'¾ lb');
 const beef=imported.lists.Sprouts.find(i=>i.name==='Lean ground beef'&&i.recipeStock),rice=imported.lists.Sprouts.find(i=>i.name==='Rice'&&i.recipeStock),butter=imported.lists.Sprouts.find(i=>i.name==='Butter');
 assert.equal(beef.recipeStock.have,'½ lb (Grass-fed ground beef)');assert.ok(coveredLine(rice));assert.equal(rice.recipeStock.have,'2 lb (Rice)');assert.equal(butter.recipeStock.buy,'0 oz');assert.ok(coveredLine(butter));
 ensureStarterRecipes(imported);const storage=memory();save(storage,imported);assert.deepEqual(load(storage),imported);
});
