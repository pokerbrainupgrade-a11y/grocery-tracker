import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {STARTER_RECIPES} from '../starter-recipes.js';
import {KEY,seed,load,save,ensureStarterRecipes,add,pantryAdd,inferCategory} from '../model.js';
import {parseRecipeIngredients,recipeShoppingRows,addRecipeIngredients,upsertRecipe} from '../recipe-model.js';
import {updateStock} from '../inventory-model.js';
const memory=()=>{const values=new Map();return {getItem:k=>values.get(k)??null,setItem:(k,v)=>values.set(k,v)}};
const blank=()=>{const s=seed();s.lists={Costco:[],Sprouts:[]};s.store='Sprouts';return s;};
const ids=()=>{let n=0;return ()=> 'test-'+n++;};
const find=key=>STARTER_RECIPES.find(r=>r.id.endsWith(key));

test('all twelve starter recipes have valid shopping measures and metadata',()=>{
 assert.equal(STARTER_RECIPES.length,12);assert.equal(new Set(STARTER_RECIPES.map(r=>r.id)).size,12);
 for(const r of STARTER_RECIPES){assert.ok(r.baseServings>0);assert.ok(r.minutes>0);assert.ok(r.notes.length>100);assert.ok(recipeShoppingRows(r).length>0);}
 assert.match(find('fajitas').standardNote,/not verified organic/);
});
test('v2 upgrade adds recipes without changing lists, receipts or custom recipes',()=>{
 const storage=memory(),s=blank();s.recipes=[{id:'custom',name:'My dinner',url:'',ingredients:'Test item | 2 | each',notes:'Mine'}];
 add(s,{name:'Keep me',amount:3,checked:true},'kept');storage.setItem(KEY,JSON.stringify(s));
 const upgraded=load(storage);assert.equal(upgraded.recipes.length,120);assert.deepEqual(upgraded.lists,s.lists);assert.deepEqual(upgraded.receipts,s.receipts);assert.equal(upgraded.recipes[0].notes,'Mine');assert.equal(ensureStarterRecipes(upgraded),0);
});
test('renamed starter recipe and chili edits persist without reseeding or calendar changes',()=>{
 const s=blank(),storage=memory(),r=s.recipes.find(r=>r.id===find('chili').id);s.meals.push({id:'meal',date:'2026-10-10',recipeId:r.id});
 upsertRecipe(s,{...r,name:'Our custom chili',ingredients:'Organic grass-fed grass-finished ground beef | 3 | lb',notes:'No beans'},r.id,ids());
 save(storage,s);const reloaded=load(storage);assert.equal(reloaded.recipes.length,119);assert.equal(reloaded.recipes.find(x=>x.id===r.id).notes,'No beans');assert.equal(reloaded.meals[0].recipeId,r.id);
});
test('pumpkin cookie and filling quantities are combined with unit conversion',()=>{
 const rows=recipeShoppingRows(find('pumpkin-pies'));
 assert.equal(rows.filter(i=>/butter/.test(i.name)).length,1);
 assert.equal(rows.find(i=>/butter/.test(i.name)).amount,.375);
 assert.ok(Math.abs(rows.find(i=>/maple/.test(i.name)).amount-(1/3+2/16))<1e-12);
 assert.equal(rows.find(i=>/vanilla/.test(i.name)).amount,1.5);
});
test('double batch adds only to selected store; second click is duplicate-safe',()=>{
 const s=blank(),recipe=find('purple-potatoes'),makeId=ids();addRecipeIngredients(s,recipe,2,makeId);assert.equal(s.lists.Costco.length,0);
 const potato=s.lists.Sprouts.find(i=>/potatoes/.test(i.name));assert.equal(potato.amount,3);potato.checked=true;
 const again=addRecipeIngredients(s,recipe,2,makeId);assert.equal(s.lists.Sprouts.length,6);assert.equal(again.added,0);assert.equal(again.existing,6);assert.equal(potato.checked,false);assert.equal(potato.amount,3);
});
// Rule change 2026-12-03 (contract §6.5): a legacy "Have" row with no confirmed quantity no longer skips the
// ingredient; confirmed usable stock that covers the need does, and partial stock reduces the line.
test('covered ingredients and water skip, partial stock reduces, and existing shopping amounts and notes survive',()=>{
 const s=blank(),makeId=ids(),r=find('smoothie');const existing=add(s,{name:'Organic banana',amount:4,unit:'each',notes:'Already edited',checked:true},makeId());
 const yogurt=add(s,{name:'Organic grass-fed plain Greek yogurt'},makeId());pantryAdd(s,yogurt,makeId());s.lists.Sprouts=s.lists.Sprouts.filter(i=>i.id!==yogurt.id);
 let result=addRecipeIngredients(s,r,1,makeId);assert.equal(result.skipped,0,'a Have row without a confirmed quantity is not counted');assert.equal(result.cookingOnly,1);assert.equal(existing.amount,4);assert.equal(existing.notes,'Already edited');assert.equal(existing.checked,false);assert.ok(!s.lists.Sprouts.some(i=>i.name==='Filtered water'));
 const yogurtLine=s.lists.Sprouts.find(i=>/yogurt/.test(i.name));assert.equal(yogurtLine.quantity,'1 cup');assert.match(yogurtLine.recipeStock.flag,/Needs quantity.*not counted/);
 updateStock(s,{name:'Organic grass-fed plain Greek yogurt',amount:2,unit:'cup',store:'Sprouts'});updateStock(s,{name:'Organic kale',amount:.5,unit:'cup',store:'Sprouts'});
 result=addRecipeIngredients(s,r,1,makeId);assert.equal(result.skipped,1);assert.equal(result.reduced,1);assert.equal(s.lists.Sprouts.find(i=>/yogurt/.test(i.name)).amount,0,'covered recipe line kept at zero');assert.equal(s.lists.Sprouts.find(i=>/yogurt/.test(i.name)).recipeStock.buy,'0 cup');
 const kale=s.lists.Sprouts.find(i=>i.name==='Organic kale');assert.equal(kale.quantity,'½ cup');assert.deepEqual(kale.recipeStock,{need:'1 cup',have:'½ cup (Organic kale)',buy:'½ cup',flag:'',counted:'Organic kale ½ cup'});
});
test('invalid quantities and incompatible repeated units do not mutate lists',()=>{
 const s=blank(),before=structuredClone(s);
 for(const ingredients of ['Good | 1 | each\nBad | -1 | lb','Milk | 1 | cup\nMilk | 1 | bottle','Bad | Infinity | cup'])assert.throws(()=>addRecipeIngredients(s,{name:'Bad',ingredients},1,ids()));
 assert.deepEqual(s,before);assert.throws(()=>recipeShoppingRows(find('chili'),0));
});
test('recipe editor rejects duplicate names, blank recipes and unsafe links',()=>{
 const s=blank(),r={...find('chili')};assert.throws(()=>upsertRecipe(s,r,null,ids()),/already exists/);
 for(const input of [{...r,name:'   '},{...r,name:'New',url:'javascript:bad'},{...r,name:'New',ingredients:''},{...r,name:'New',baseServings:0}])assert.throws(()=>upsertRecipe(s,input,null,ids()));
 assert.equal(s.recipes.length,119);
});
test('new recipes retain structure across backup and reload',()=>{
 const s=blank(),storage=memory();upsertRecipe(s,{name:'Custom bowl',ingredients:'Organic avocado | 1 | each',url:'',notes:'Cook',baseServings:2,minutes:10,kind:'Dinner'},null,ids());save(storage,s);assert.deepEqual(load(storage),s);
});
test('recipe ingredients enter appropriate shopping categories',()=>{
 const s=blank();for(const [name,category]of [['Organic bell peppers','Produce'],['Organic grass-fed grass-finished ground beef','Meat & seafood'],['Organic beef broth','Pantry'],['Organic almond butter','Pantry'],['Hero flour tortillas','Bakery'],['Organic grass-fed cheddar','Dairy & eggs']])assert.equal(inferCategory(s,name),category);
});
test('recipe collection and rules are included in offline build without remote data calls',async()=>{
 const sw=await readFile('sw.js','utf8'),build=await readFile('build.mjs','utf8'),app=await readFile('app.js','utf8');
 for(const file of ['starter-recipes.js','recipe-model.js','facebook-recipes.js']){assert.ok(sw.includes(file));assert.ok(build.includes(file));}
 assert.ok(!app.includes('innerHTML'));assert.ok(!app.includes('fetch('));assert.match(sw,/grocery-v14-search-checkoff/);
});
