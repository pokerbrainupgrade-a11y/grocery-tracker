import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {IDBFactory} from 'fake-indexeddb';
import {seed,validate,save,load,add,shareText,migrate,ensureStarterRecipes} from '../model.js';
import {ensurePlanner} from '../planner-engine.js';
import {updateStock,setPackageSize,productFor,saveInventoryBatch,parseInventoryBatch} from '../inventory-model.js';
import {addRecipeIngredients,addRecipeSelection,refreshRecipeLines,scheduleMeal,servingsMultiplier,coveredLine} from '../recipe-model.js';
import {openLocalStore} from '../local-storage.js';
import {documentFixture} from './dom-fixture.mjs';
const memory=()=>{const values=new Map();return {getItem:k=>values.get(k)??null,setItem:(k,v)=>values.set(k,v)};};
const blank=()=>{const s=seed();s.lists={Costco:[],Sprouts:[]};ensurePlanner(s);return s;};
let n=0;const id=()=>'rs-'+n++;
const stock=(s,name,amount,unit,extra={})=>updateStock(s,{name,amount,unit,store:'Sprouts',...extra});
const recipe=(name,ingredients,baseServings=2)=>({id:'r-'+name.toLowerCase().replace(/\W+/g,'-'),name,ingredients,baseServings,url:'',notes:'',kind:'Dinner'});
const line=(s,store,re)=>s.lists[store].find(i=>re.test(i.name));
const buying=(s,store,re)=>s.lists[store].filter(i=>re.test(i.name)&&!coveredLine(i));
const covered=(s,store,re)=>s.lists[store].filter(i=>re.test(i.name)&&coveredLine(i));

// Walk scenario 1. Failure caught: no subtraction, or the note not naming the pantry row counted.
test('1 · ½ lb grass-fed ground beef on hand, recipe needs 2 lb lean ground beef → the list gets 1½ lb and names the beef',()=>{
 const s=blank();stock(s,'Grass-fed ground beef',.5,'lb');
 const result=addRecipeIngredients(s,recipe('Beef bowls','Lean ground beef | 2 | lb'),1,id,'Sprouts');
 const beef=line(s,'Sprouts',/Lean ground beef/);assert.equal(beef.amount,1.5);assert.equal(beef.unit,'lb');assert.equal(beef.quantity,'1½ lb');assert.equal(beef.recipeRequired,'2 lb');assert.equal(beef.recipeOrigin,true);
 assert.deepEqual(beef.recipeStock,{need:'2 lb',have:'½ lb (Grass-fed ground beef)',buy:'1½ lb',flag:'',counted:'Grass-fed ground beef ½ lb'});
 assert.deepEqual(result,{added:1,existing:0,skipped:0,reduced:1,flagged:0,cookingOnly:0});assert.match(shareText({...s,store:'Sprouts'}),/1½ lb — Lean ground beef .* Recipes need: 2 lb, you have ½ lb \(Grass-fed ground beef\)/);
 validate(s);const storage=memory();save(storage,s);assert.deepEqual(load(storage),s);
});
// Walk scenario 2. Failure caught: eggs typed as a dozen not covering an egg need, or a covered line being added.
test('2 · 18 eggs entered as "1.5 dozen eggs"; recipe needs 6 eggs → nothing added, reported as covered',()=>{
 const s=blank();assert.equal(saveInventoryBatch(s,parseInventoryBatch('1.5 dozen eggs')).saved,1);assert.equal(s.pantry[0].amount,18);
 const result=addRecipeIngredients(s,recipe('Omelette','Eggs | 6 | each\nSalted butter | 1 | tbsp'),1,id,'Costco');
 assert.deepEqual(buying(s,'Costco',/eggs/i),[]);assert.deepEqual(covered(s,'Costco',/eggs/i).map(i=>[i.amount,i.quantity,i.recipeStock.have]),[[0,'0 each','6 each (eggs)']]);assert.ok(line(s,'Costco',/Salted butter/));assert.deepEqual(result,{added:1,existing:0,skipped:1,reduced:0,flagged:0,cookingOnly:0});
 assert.match(shareText({...s,store:'Costco'}),/Salted butter/);assert.doesNotMatch(shareText({...s,store:'Costco'}),/Eggs/);
 // The covered need still counts: a dozen more is covered (18 ≥ 6 + 12), the next 24 buys only the remaining 24 − 0.
 assert.equal(addRecipeIngredients(s,recipe('Scramble','egg | 1 | dozen'),1,id,'Costco').skipped,1);assert.equal(addRecipeIngredients(s,recipe('Big bake','Pasture-raised eggs | 24 | each'),1,id,'Costco').added,1);assert.equal(line(s,'Costco',/Pasture-raised eggs/).quantity,'24 each','18 eggs were already counted against the two covered lines');
});
// Walk scenario 3. Failure caught: a bag of rice not covering pounds once its package size is set.
test('3 · ½ bag rice with 1 bag = 25 lb; recipe needs 2 lb rice → nothing added',()=>{
 const s=blank();stock(s,'Rice',.5,'bag',{store:'Costco'});setPackageSize(s,productFor(s,'Rice').id,{unit:'bag',amount:25,to:'lb'});
 const result=addRecipeIngredients(s,recipe('Rice bowl','Rice | 2 | lb'),1,id,'Costco');assert.deepEqual(buying(s,'Costco',/Rice/),[]);assert.equal(covered(s,'Costco',/Rice/)[0].recipeStock.have,'2 lb (Rice)');assert.equal(result.skipped,1);assert.equal(result.added,0);
 // ½ bag = 12½ lb; 2 lb already counted, so a 15 lb need buys 15 − 10½ = 4½ lb.
 assert.equal(addRecipeIngredients(s,recipe('Rice feast','Organic rice | 15 | lb'),1,id,'Costco').reduced,1);assert.equal(line(s,'Costco',/Organic rice/).quantity,'4½ lb');assert.equal(line(s,'Costco',/Organic rice/).recipeStock.have,'10½ lb (Rice)');
});
// Walk scenario 4. Failure caught: a bag silently treated as zero cups, or as some guessed number of cups.
test('4 · 1 bag spinach with no package size; recipe needs 2 cup spinach → 2 cup added and flagged "can\'t compare"',()=>{
 const s=blank();stock(s,'Spinach',1,'bag');
 const result=addRecipeIngredients(s,recipe('Green salad','Spinach | 2 | cup'),1,id,'Sprouts');const spinach=line(s,'Sprouts',/Spinach/);
 assert.equal(spinach.quantity,'2 cup');assert.equal(spinach.recipeStock.flag,"Can't compare: you have 1 bag (Spinach), recipe needs 2 cup. Set a package size.");assert.equal(spinach.recipeStock.have,'0');
 assert.deepEqual(result,{added:1,existing:0,skipped:0,reduced:0,flagged:1,cookingOnly:0});
 // Setting the size fixes it on the next save: 1 bag = 10 oz is a weight, cups are volume → still flagged; 1 bag = 4 cup covers it.
 setPackageSize(s,productFor(s,'Spinach').id,{unit:'bag',amount:10,to:'oz'});refreshRecipeLines(s);assert.match(line(s,'Sprouts',/Spinach/).recipeStock.flag,/Can't compare/);
 setPackageSize(s,productFor(s,'Spinach').id,{unit:'bag',amount:4,to:'cup'});refreshRecipeLines(s);assert.ok(coveredLine(line(s,'Sprouts',/Spinach/)),'covered once the size bridges bag → cup');assert.equal(line(s,'Sprouts',/Spinach/).recipeStock.flag,'');validate(s);
});
// Walk scenario 5. Failure caught: unsalted butter covering salted butter.
test('5 · unsalted butter 1 lb on hand; recipe needs salted butter 4 oz → 4 oz added, no match',()=>{
 const s=blank();stock(s,'Unsalted butter',1,'lb');
 const result=addRecipeIngredients(s,recipe('Toast','Salted butter | 4 | oz'),1,id,'Sprouts');const butter=line(s,'Sprouts',/Salted butter/);
 assert.equal(butter.quantity,'4 oz');assert.equal(butter.recipeStock.have,'0');assert.equal(butter.recipeStock.flag,'');assert.deepEqual(result,{added:1,existing:0,skipped:0,reduced:0,flagged:0,cookingOnly:0});
 assert.equal(addRecipeIngredients(s,recipe('Sauce','Unsalted butter | 4 | oz'),1,id,'Sprouts').skipped,1);
});
// Walk scenario 6 and the three exit tests. Failure caught: the same pound of beef subtracted twice.
test('6 · two recipes each need 1 lb ground beef, pantry has 1 lb → 1 lb total added, not 2; re-tapping never doubles',()=>{
 const s=blank();stock(s,'Grass-fed ground beef',1,'lb');
 const a=recipe('Tacos','Lean ground beef | 1 | lb'),b=recipe('Chili','Organic 85/15 ground beef | 1 | lb');
 addRecipeIngredients(s,a,1,id,'Sprouts');addRecipeIngredients(s,b,1,id,'Sprouts');
 const total=()=>s.lists.Sprouts.filter(i=>/ground beef/i.test(i.name)).reduce((t,i)=>t+i.amount,0);
 assert.equal(total(),1);assert.deepEqual(s.lists.Sprouts.filter(i=>/ground beef/i.test(i.name)).map(i=>[i.name,i.amount]),[['Lean ground beef',0],['Organic 85/15 ground beef',1]],'the first line is covered and kept at zero; the other buys 1 lb');
 addRecipeIngredients(s,a,1,id,'Sprouts');addRecipeIngredients(s,b,1,id,'Sprouts');assert.equal(total(),1);assert.equal(buying(s,'Sprouts',/ground beef/i).length,1);
 // Selected recipes together: same answer.
 const t=blank();stock(t,'Grass-fed ground beef',1,'lb');addRecipeSelection(t,[{recipe:a},{recipe:b}],id,'Sprouts');assert.equal(t.lists.Sprouts.filter(i=>/ground beef/i.test(i.name)).reduce((x,i)=>x+i.amount,0),1);addRecipeSelection(t,[{recipe:a},{recipe:b}],id,'Sprouts');assert.equal(t.lists.Sprouts.filter(i=>/ground beef/i.test(i.name)).reduce((x,i)=>x+i.amount,0),1);
 // Two lines with the same name on one list accumulate contributions: 2 lb need, 1 lb stock → buy 1 lb.
 const u=blank();stock(u,'Grass-fed ground beef',1,'lb');addRecipeIngredients(u,a,1,id,'Sprouts');addRecipeIngredients(u,recipe('Burgers','Lean ground beef | 1 | lb'),1,id,'Sprouts');const beef=line(u,'Sprouts',/Lean ground beef/);assert.equal(beef.amount,1);assert.equal(beef.recipeRequired,'2 lb');assert.equal(Object.keys(beef.recipeAmounts).length,2);
});
test('stock split across the Costco and Sprouts lists is counted once; a hand-edited or manual line keeps its number',()=>{
 const s=blank();stock(s,'Grass-fed ground beef',1,'lb');
 addRecipeIngredients(s,recipe('Tacos','Lean ground beef | 1 | lb'),1,id,'Costco');addRecipeIngredients(s,recipe('Chili','Lean ground beef | 1 | lb'),1,id,'Sprouts');
 assert.equal(line(s,'Costco',/Lean ground beef/).amount,0,'Costco is allocated first and is covered');assert.equal(line(s,'Sprouts',/Lean ground beef/).amount,1);
 assert.equal([...s.lists.Costco,...s.lists.Sprouts].filter(i=>/ground beef/i.test(i.name)).reduce((t,i)=>t+i.amount,0),1);
 // Manual line (contract rule D): identity, quantity and store untouched; the note explains.
 const m=blank();stock(m,'Grass-fed ground beef',1,'lb');m.store='Sprouts';const manual=add(m,{name:'Lean ground beef',amount:3,unit:'lb',price:7.99,notes:'My pack'},id());
 const result=addRecipeIngredients(m,recipe('Tacos','Lean ground beef | 1 | lb'),1,id,'Sprouts');assert.equal(result.existing,1);assert.equal(result.skipped,1);
 assert.equal(manual.amount,3);assert.equal(manual.quantity,'3 lb');assert.equal(manual.price,7.99);assert.equal(manual.notes,'My pack');assert.equal(manual.recipeOrigin,undefined);assert.equal(manual.recipeStock.buy,'0 lb');assert.equal(manual.recipeStock.have,'1 lb (Grass-fed ground beef)');
 stock(m,'Grass-fed ground beef',0,'lb');refreshRecipeLines(m);assert.equal(manual.amount,3);assert.equal(manual.recipeStock.buy,'1 lb');assert.ok(m.lists.Sprouts.includes(manual));
 // A recipe line Q edited by hand keeps his amount, even when stock later covers it.
 const h=blank();addRecipeIngredients(h,recipe('Tacos','Lean ground beef | 1 | lb'),1,id,'Sprouts');const edited=line(h,'Sprouts',/Lean ground beef/);edited.amount=5;edited.quantity='5 lb';
 stock(h,'Grass-fed ground beef',2,'lb');refreshRecipeLines(h);assert.equal(edited.amount,5);assert.ok(h.lists.Sprouts.includes(edited));assert.equal(edited.recipeStock.buy,'0 lb');assert.ok(!coveredLine(edited),'a hand-edited line is never hidden');validate(h);
});
// Failure caught: pantry changes not flowing into recipe-driven lines, or an unconfirmed row counting.
test('recipe-driven lines recalculate when pantry stock changes, and Needs quantity rows do not count',()=>{
 const s=blank();addRecipeIngredients(s,recipe('Tacos','Lean ground beef | 2 | lb'),1,id,'Sprouts');const beef=()=>line(s,'Sprouts',/Lean ground beef/);
 assert.equal(beef().quantity,'2 lb');
 stock(s,'Grass-fed ground beef',.5,'lb',{confirmed:false});refreshRecipeLines(s);assert.equal(beef().quantity,'2 lb');assert.equal(beef().recipeStock.flag,'Pantry Grass-fed ground beef (Needs quantity) is not counted until it is confirmed.');
 stock(s,'Grass-fed ground beef',.5,'lb');refreshRecipeLines(s);assert.equal(beef().quantity,'1½ lb');assert.equal(beef().recipeStock.flag,'');
 stock(s,'Grass-fed ground beef',1.25,'lb');refreshRecipeLines(s);assert.equal(beef().quantity,'¾ lb');
 stock(s,'Grass-fed ground beef',2,'lb');refreshRecipeLines(s);assert.ok(coveredLine(beef()),'fully covered recipe-only line zeroed and kept');assert.equal(beef().quantity,'0 lb');
 stock(s,'Grass-fed ground beef',.5,'lb');refreshRecipeLines(s);assert.equal(beef().quantity,'1½ lb');assert.ok(!coveredLine(beef()),'back on the list when stock drops');
 // Expired stock does not count; neither does a conflicting recount.
 const e=blank();stock(e,'Grass-fed ground beef',2,'lb',{expiry:'2020-01-01'});assert.equal(addRecipeIngredients(e,recipe('Tacos','Lean ground beef | 2 | lb'),1,id,'Sprouts').reduced,0);assert.equal(line(e,'Sprouts',/Lean ground beef/).quantity,'2 lb');
 // Meal-list buttons use the same math.
 const m=blank();stock(m,'Grass-fed ground beef',1,'lb');const r=recipe('Tacos','Lean ground beef | 1 | lb');m.recipes.push(r);scheduleMeal(m,{date:'2026-12-10',recipeId:r.id,servings:4},id);scheduleMeal(m,{date:'2026-12-11',recipeId:r.id,servings:2},id);
 const selections=m.meals.map(x=>({recipe:r,key:'meal:'+x.id,multiplier:servingsMultiplier(r,x.servings)}));addRecipeSelection(m,selections,id,'Sprouts');assert.equal(line(m,'Sprouts',/Lean ground beef/).quantity,'2 lb');assert.equal(line(m,'Sprouts',/Lean ground beef/).recipeRequired,'3 lb');addRecipeSelection(m,selections,id,'Sprouts');assert.equal(line(m,'Sprouts',/Lean ground beef/).quantity,'2 lb');validate(m);
});
// Failure caught: the frozen backup's recipe lines breaking under the new math, or a bad recipeStock entering a backup.
test('the frozen backup\'s recipe lines recalculate cleanly and invalid stock notes are rejected',async()=>{
 const s=migrate(JSON.parse(await readFile(new URL('./fixtures/backup-2026-12-03-main.json',import.meta.url),'utf8')));
 const before=[...s.lists.Costco,...s.lists.Sprouts].length;const outcome=refreshRecipeLines(s);validate(s);
 assert.equal([...s.lists.Costco,...s.lists.Sprouts].length,before,'legacy recipe lines are kept: they have no recipeOrigin marker');
 assert.ok([...s.lists.Costco,...s.lists.Sprouts].filter(i=>i.recipeAmounts).every(i=>i.recipeStock));assert.ok(outcome.reduced.length>=1,'the ½ lb grass-fed beef reduces the chili beef line');
 const chiliBeef=s.lists.Sprouts.find(i=>/ground beef/i.test(i.name)&&i.recipeAmounts);assert.ok(chiliBeef.recipeStock.have.includes('Grass-fed ground beef'));
 ensureStarterRecipes(s);const storage=memory();save(storage,s);assert.deepEqual(load(storage),s);
 for(const bad of [{need:'x'},{need:'a',have:'b',buy:'c',flag:'d',counted:5},'note',[]]){const copy=structuredClone(s);copy.lists.Sprouts.find(i=>i.recipeAmounts).recipeStock=bad;assert.throws(()=>validate(copy),JSON.stringify(bad));}
 const copy=structuredClone(s);copy.lists.Sprouts[0].recipeOrigin='yes';assert.throws(()=>validate(copy));
});
// Failure caught: the screen reporting the old "Have items skipped" wording or not showing the line note.
test('the recipe buttons on screen report added, reduced, covered and flagged, and the list shows the note',async()=>{
 const html=await readFile(new URL('../index.html',import.meta.url),'utf8'),storage=memory(),factory=new IDBFactory(),s=blank();
 s.recipes.unshift(recipe('Test tacos','Lean ground beef | 2 | lb\nSpinach | 2 | cup\nEggs | 6 | each\nSalted butter | 4 | oz'));stock(s,'Grass-fed ground beef',.5,'lb');stock(s,'Spinach',1,'bag');stock(s,'Eggs',18,'each',{store:'Costco'});stock(s,'Unsalted butter',1,'lb');
 const db=await openLocalStore(factory);await db.put('snapshot',{state:s,migration:'complete',connected:false});
 const globals={document:globalThis.document,window:globalThis.window,navigator:Object.getOwnPropertyDescriptor(globalThis,'navigator'),localStorage:globalThis.localStorage,indexedDB:globalThis.indexedDB};
 globalThis.document=documentFixture(html);globalThis.window={addEventListener(){}};Object.defineProperty(globalThis,'navigator',{value:{},configurable:true});globalThis.localStorage=storage;globalThis.indexedDB=factory;
 try{
  const app=await import('../app.js?test=recipe-stock');await app.flushStorage();const doc=globalThis.document,$=id=>doc.getElementById(id),state=async()=>{await app.flushStorage();return app.currentState();};
  $('tab-meals').click();const card=$('recipes').children.find(c=>c.dataset.recipeId==='r-test-tacos');card.querySelector('.store-add.sprouts').click();const current=await state();
  assert.equal($('status').textContent,'Sprouts: 3 added; 1 reduced by pantry stock; 1 fully covered by pantry (not added); 1 flagged (can\'t compare units); 0 existing lines updated. Manual shopping amounts kept.');assert.equal($('recipes').children.find(c=>c.dataset.recipeId==='r-test-tacos').querySelector('.recipe-feedback').textContent,$('status').textContent);
  assert.deepEqual(current.lists.Sprouts.map(i=>[i.name,i.quantity]).sort(),[['Eggs','0 each'],['Lean ground beef','1½ lb'],['Salted butter','4 oz'],['Spinach','2 cup']]);
  $('tab-list').click();doc.querySelector('[data-store="Sprouts"]').click();await state();const text=$('items').textContent;
  assert.match(text,/Recipe needs 2 lb · You have ½ lb \(Grass-fed ground beef\) · Buying 1½ lb/);assert.match(text,/Can't compare: you have 1 bag \(Spinach\), recipe needs 2 cup\. Set a package size\./);assert.doesNotMatch(text,/Eggs/);
  assert.equal($('covered-section').hidden,false);assert.equal($('covered-count').textContent,'1');assert.match($('covered-items').textContent,/Eggs.*Recipe needs 6 each · You have 6 each \(Eggs\)/);assert.match($('progress').textContent,/0 of 3 picked up/);assert.equal($('sprouts-count').textContent,'3');
  // Pantry change recalculates through the normal save path.
  $('tab-pantry').click();$('stock-name').value='Grass-fed ground beef';$('stock-amount').value='2';$('stock-unit').value='lb';$('stock-form').dispatch('submit');const after=await state();assert.ok(coveredLine(after.lists.Sprouts.find(i=>i.name==='Lean ground beef')));validate(after);
 }finally{globalThis.document=globals.document;globalThis.window=globals.window;globalThis.localStorage=globals.localStorage;globalThis.indexedDB=globals.indexedDB;if(globals.navigator)Object.defineProperty(globalThis,'navigator',globals.navigator);else delete globalThis.navigator;db.close();}
});
