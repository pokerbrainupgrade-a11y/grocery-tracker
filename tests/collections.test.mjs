import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {HEALTHY_RECIPES} from '../healthy-recipes.js';
import {AIP_RECIPES} from '../aip-recipes.js';
import {setFamilyChecked} from '../family-model.js';
import {FAMILY_RECIPES} from '../family-recipes.js';
import {seed,KEY,load,save,add,validate,ensureStarterRecipes,shareText} from '../model.js';
import {recipeShoppingRows,servingsMultiplier,recipeSelectionShoppingRows,addRecipeSelection,addRecipeIngredients,scheduleMeal} from '../recipe-model.js';
import {matchesRecipe,recipeProtein} from '../recipe-metadata.js';
const memory=()=>{const m=new Map();return {getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v)};};
const blank=()=>{const s=seed();s.lists={Costco:[],Sprouts:[]};return s;};
let counter=0;const id=()=>`collection-${counter++}`;
const aip=slug=>AIP_RECIPES.find(r=>r.id.endsWith(slug));
const healthy=slug=>HEALTHY_RECIPES.find(r=>r.id.endsWith(slug));

test('twenty-two original recipe cards retain source metadata, ingredients and numbered instructions',()=>{
 assert.equal(HEALTHY_RECIPES.length,12);assert.equal(AIP_RECIPES.length,10);
 assert.equal(new Set([...HEALTHY_RECIPES,...AIP_RECIPES].map(r=>r.id)).size,22);
 const healthyCounts=[[13,5],[11,5],[9,5],[13,6],[8,6],[11,6],[13,7],[11,7],[13,7],[13,6],[14,8],[20,9]];
 const aipCounts=[[11,7],[13,6],[10,7],[13,8],[11,6],[10,8],[11,7],[9,7],[11,7],[11,8]];
 for(const [recipes,counts,collection]of [[HEALTHY_RECIPES,healthyCounts,'Healthy Meals'],[AIP_RECIPES,aipCounts,'AIP Meals']])recipes.forEach((r,index)=>{
  assert.equal(r.collection,collection);assert.equal(r.originalIngredients.split('\n').length,counts[index][0],r.name);
  const steps=r.notes.split('\n');assert.equal(steps.length,counts[index][1],r.name);steps.forEach((step,i)=>assert.ok(step.startsWith((i+1)+'. ')));
  assert.ok(r.style);assert.ok(r.minutes>0);assert.ok([4,6].includes(r.baseServings));assert.ok(recipeShoppingRows(r).length>0);
 });
 for(const r of AIP_RECIPES)assert.equal(r.dietaryLabel,'Core AIP Elimination');
 assert.equal(aip('carnitas').timeLabel,'4 hours 15 minutes on high or approximately 7–8 hours on low');
 assert.match(aip('turkey-stuffing').originalIngredients,/1\/2 cup organic turkey or chicken bone broth, AIP-compliant/);
 assert.match(aip('lamb-chops').notes,/at least 145°F, followed by a 3-minute rest/);
 assert.match(healthy('steak-salad').notes,/145°F with a 3-minute rest/);
});
test('AIP upgrade is additive and preserves Healthy, custom edits, family and grocery data through reload',()=>{
 const s=blank(),storage=memory();s.recipes=s.recipes.filter(r=>r.collection!=='AIP Meals');
 s.recipes.find(r=>r.collection==='Healthy Meals').notes='Owner edit, do not overwrite';
 setFamilyChecked(s,FAMILY_RECIPES[0].id,0,true);
 add(s,{name:'Keep my grocery amount',amount:7,unit:'pack',notes:'Unchanged'},id());
 const before=structuredClone(s),family=JSON.stringify(FAMILY_RECIPES);storage.setItem(KEY,JSON.stringify(s));const upgraded=load(storage);
 assert.equal(upgraded.recipes.length,118);assert.deepEqual(upgraded.recipes.filter(r=>r.collection!=='AIP Meals'),before.recipes);
 for(const key of ['lists','catalog','pantry','templates','familyChecklists','meals','receipts'])assert.deepEqual(upgraded[key],before[key]);
 assert.equal(JSON.stringify(FAMILY_RECIPES),family);assert.equal(ensureStarterRecipes(upgraded),0);save(storage,upgraded);assert.deepEqual(load(storage),upgraded);
});
test('servings scale fractions, package sizes and unspecific measures without altering originals',()=>{
 for(const r of [...HEALTHY_RECIPES,...AIP_RECIPES]){
  const original=JSON.stringify(r),base=recipeShoppingRows(r),scaled=recipeShoppingRows(r,servingsMultiplier(r,r.baseServings*2));
  base.forEach((row,i)=>{assert.equal(scaled[i].amount,row.amount===null?null:row.amount*2);assert.equal(scaled[i].unit,row.unit);});assert.equal(JSON.stringify(r),original);
 }
 assert.equal(recipeShoppingRows(aip('coconut-soup'),2).find(i=>/coconut milk/.test(i.name)).unit,'can (13.5 oz)');
 assert.equal(recipeShoppingRows(healthy('chicken-bowls'),2).find(i=>/feta/.test(i.name)).amount,2/3);
 for(const value of [0,1.5,101,NaN])assert.throws(()=>servingsMultiplier(aip('cod-salsa'),value));
});
test('protein and collection filters combine and soup uses its primary protein',()=>{
 assert.equal(recipeProtein(aip('carnitas')),'Pork');assert.equal(recipeProtein(aip('coconut-soup')),'Chicken');
 for(const protein of ['Pork','Lamb','Bison','Turkey','Seafood','Chicken','Beef'])assert.ok(AIP_RECIPES.some(r=>matchesRecipe(r,{protein})));
 assert.equal(seed().recipes.filter(r=>matchesRecipe(r,{collection:'AIP Meals'})).length,10);
 assert.equal(seed().recipes.filter(r=>matchesRecipe(r,{collection:'Healthy Meals',protein:'Beef'})).length,5);
 assert.equal(matchesRecipe(aip('carnitas'),{collection:'Healthy Meals',protein:'Pork'}),false);
});
test('separate additions total shared ingredients, repeat is idempotent, resizing replaces contributions',()=>{
 const s=blank(),first=healthy('chicken-bowls'),second=healthy('shrimp-chickpeas');
 addRecipeIngredients(s,first,1,id,'Costco');addRecipeIngredients(s,second,1,id,'Costco');
 const garlic=s.lists.Costco.find(i=>i.name==='Garlic');assert.equal(garlic.amount,7);assert.equal(garlic.quantity,'7 clove');
 addRecipeIngredients(s,second,1,id,'Costco');assert.equal(garlic.amount,7);
 addRecipeIngredients(s,first,2,id,'Costco');assert.equal(garlic.amount,10);assert.equal(s.lists.Sprouts.length,0);
 const costco=structuredClone(s.lists.Costco);addRecipeIngredients(s,first,1,id,'Sprouts');assert.equal(s.lists.Sprouts.find(i=>i.name==='Garlic').amount,3);assert.deepEqual(s.lists.Costco,costco);
 const storage=memory();save(storage,s);assert.deepEqual(load(storage),s);
});
test('units consolidate compatibly and mixed units remain explicit; manual quantities are preserved',()=>{
 const s=blank(),first=aip('short-ribs'),second=aip('lamb-chops');
 const selection=[{recipe:first},{recipe:second}];const rosemary=recipeSelectionShoppingRows(selection).find(i=>i.name==='Fresh rosemary');assert.equal(rosemary.quantity,'2 sprig + 2 tbsp');
 add(s,{name:'Garlic',amount:2,unit:'bulb',notes:'Retail pack',price:2},id());addRecipeSelection(s,selection,id);
 const garlic=s.lists.Costco.find(i=>i.name==='Garlic');assert.equal(garlic.amount,2);assert.equal(garlic.quantity,'2 bulb');assert.equal(garlic.notes,'Retail pack');assert.equal(garlic.recipeRequired,'8 clove');assert.match(shareText(s),/Recipes need: 8 clove/);
 assert.equal(s.lists.Costco.filter(i=>i.name==='Fresh rosemary').length,1);assert.equal(s.lists.Costco.find(i=>i.name==='Fresh rosemary').quantity,'2 sprig + 2 tbsp');
 const cup={id:'cup',name:'Cup',ingredients:'Produce | 1 | cup'},pint={id:'pint',name:'Pint',ingredients:'Produce | 1 | pint'};
 assert.equal(recipeSelectionShoppingRows([{recipe:cup},{recipe:pint}])[0].quantity,'3 cup');
});
test('two scheduled instances of the same recipe count twice and repeated calendar additions do not',()=>{
 const s=blank(),r=aip('plantain-hash');scheduleMeal(s,{date:'2026-10-10',recipeId:r.id,servings:4},id);scheduleMeal(s,{date:'2026-10-11',recipeId:r.id,servings:8},id);
 const selections=s.meals.map(m=>({recipe:r,key:'meal:'+m.id,multiplier:servingsMultiplier(r,m.servings)}));
 addRecipeSelection(s,selections,id,'Sprouts');const beef=s.lists.Sprouts.find(i=>/ground beef/.test(i.name));assert.equal(beef.amount,3);addRecipeSelection(s,selections,id,'Sprouts');assert.equal(beef.amount,3);
});
test('invalid combined additions preflight atomically; invalid provenance cannot enter backups',()=>{
 const s=blank(),before=structuredClone(s);const recipe={id:'bad',name:'Bad',ingredients:'Normal | 1 | each\nHuge | 100000 | each'};
 assert.throws(()=>addRecipeSelection(s,[{recipe,multiplier:2}],id));assert.deepEqual(s,before);
 addRecipeIngredients(s,aip('short-ribs'),1,id);const bad=structuredClone(s);bad.lists.Costco[0].recipeAmounts['recipe:bad']=[{amount:-1,unit:'lb'}];assert.throws(()=>validate(bad));
});
test('AIP import contains no explicit excluded ingredient or silent source alternative',()=>{
 const excluded=/\b(black pepper|paprika|cumin|mustard|tomato|bell pepper|white potato|purple potato|quinoa|rice|oats|beans|chickpea|almond|nuts|seeds|egg|cheese|yogurt|butter(?! lettuce)|wheat|soy sauce|canola|sunflower oil)\b/i;
 for(const r of AIP_RECIPES)for(const row of recipeShoppingRows(r))assert.ok(!excluded.test(row.name),row.name);
 assert.ok(recipeShoppingRows(aip('turkey-stuffing')).some(i=>i.name==='Organic turkey or chicken bone broth, AIP-compliant'));
 assert.ok(recipeShoppingRows(aip('coconut-soup')).some(i=>i.name==='Coconut aminos, soy-free and AIP-compliant'));
});
test('AIP collection remains in Meals alongside the dedicated planner tab, and ships offline',async()=>{
 const html=await readFile('index.html','utf8');assert.equal((html.match(/role="tab"/g)||[]).length,6);assert.match(html,/<option>AIP Meals<\/option>/);assert.ok(html.includes('data-tab="planner"'));assert.ok(!html.includes('pane-aip'));
 for(const file of ['aip-recipes.js','healthy-recipes.js','recipe-requirements.js','recipe-metadata.js']){assert.ok((await readFile('sw.js','utf8')).includes(file));assert.ok((await readFile('build.mjs','utf8')).includes(file));}
});
