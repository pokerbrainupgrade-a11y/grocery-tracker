import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {IDBFactory} from 'fake-indexeddb';
import {coreName,singular,STRIP_WORDS,KEEP_WORDS,PLURAL_EXCEPTIONS} from '../match-rules.js';
import {seed,validate,save,load,migrate} from '../model.js';
import {ensurePlanner,estimate,phoenixDate,generateWeek} from '../planner-engine.js';
import {updateStock,availableStock,ensureProduct,setAliases,setCountsAs,setNoMatch,matchRule,matchPantry,takeStock,usableStock,productFor,setPackageSize} from '../inventory-model.js';
import {savePlan,prepareMeal} from '../planner-integration.js';
import {openLocalStore} from '../local-storage.js';
import {documentFixture} from './dom-fixture.mjs';
const memory=()=>{const values=new Map();return {getItem:k=>values.get(k)??null,setItem:(k,v)=>values.set(k,v)};};
const blank=()=>{const s=seed();s.lists={Costco:[],Sprouts:[]};ensurePlanner(s);return s;};
const stock=(s,name,amount,unit,extra={})=>updateStock(s,{name,amount,unit,store:'Sprouts',...extra});

// Failure caught: a marketing word that stops a match, or a food-changing word that is wrongly ignored.
test('core names strip marketing words and fat ratios, singularise the last word, and keep words that change the food',()=>{
 for(const [a,b]of [['Organic grass-fed grass-finished ground beef','ground beef'],['lean ground beef','ground beef'],['85/15 ground beef','ground beef'],['93% lean ground beef','ground beef'],['Extra-lean 96/4 ground beef','ground beef'],['Pasture-raised eggs','egg'],['Eggs','egg'],['egg','egg'],['Wild-caught salmon fillets','salmon fillet'],['cage free organic eggs','egg'],['Tomatoes','tomato'],['Peaches','peach'],['Berries','berry'],['Black beans','black bean'],['Hummus','hummus'],['Asparagus','asparagus'],['Molasses','molasses'],['Couscous','couscous'],['Swiss','swiss'],['Grits','grits'],['Bass','bass'],['Unsalted butter','unsalted butter'],['Salted butter','salted butter'],['Chicken breast','chicken breast'],['Chicken thighs','chicken thigh'],['2% milk','2% milk'],['Whole milk','whole milk'],['Boneless skinless chicken thighs','boneless skinless chicken thigh'],['Frozen blueberries','frozen blueberry'],['organic','organic'],['Natural','natural']])assert.equal(coreName(a),b,a);
 assert.notEqual(coreName('unsalted butter'),coreName('salted butter'));assert.notEqual(coreName('chicken breast'),coreName('chicken thigh'));assert.notEqual(coreName('salted butter'),coreName('butter'));assert.notEqual(coreName('2% milk'),coreName('whole milk'));
 for(const word of KEEP_WORDS)assert.ok(!STRIP_WORDS.includes(word)&&!coreName('x '+word+' y').includes('x y'),word+' must never be stripped');
 for(const word of PLURAL_EXCEPTIONS)assert.equal(singular(word),word);assert.equal(singular('eggs'),'egg');assert.equal(singular('boxes'),'box');assert.equal(singular('oats'),'oat');assert.equal(singular('peas'),'pea');
});
// Failure caught: a match outside the four rules, a link ignored, or a "don't match" pair not blocking.
test('matching order: exact, alias or counts-as link, core name, and a don’t-match pair blocks the core-name rule',()=>{
 const s=blank();stock(s,'Grass-fed ground beef',.5,'lb');stock(s,'Lean ground beef',1,'lb');stock(s,'Unsalted butter',1,'lb');stock(s,'Chicken breast',2,'lb');stock(s,'Eggs',18,'each');stock(s,'Hummus',1,'tub');
 assert.equal(matchRule(s,'Grass-fed ground beef','grass-fed ground beef'),'exact');assert.equal(matchRule(s,'Grass-fed ground beef','Lean ground beef'),'core name');assert.equal(matchRule(s,'Eggs','egg'),'core name');assert.equal(matchRule(s,'Eggs','Pasture-raised eggs'),'core name');
 assert.equal(matchRule(s,'Unsalted butter','Salted butter'),null);assert.equal(matchRule(s,'Unsalted butter','butter'),null);assert.equal(matchRule(s,'Chicken breast','Chicken thigh'),null);assert.equal(matchRule(s,'Hummus','hummus'),'exact');
 assert.deepEqual(matchPantry(s,'organic 85/15 ground beef').map(m=>[m.row.name,m.rule]),[['Grass-fed ground beef','core name'],['Lean ground beef','core name']]);
 assert.equal(availableStock(s,'Lean ground beef','lb'),1.5);assert.equal(availableStock(s,'ground beef','oz'),24);assert.equal(availableStock(s,'Salted butter','oz'),0);assert.equal(availableStock(s,'Chicken thigh','lb'),0);assert.equal(availableStock(s,'egg','dozen'),1.5);
 // Rule 2: an alias is identity; a counts-as link covers a different name in either direction.
 setAliases(s,productFor(s,'Eggs').id,['Large eggs']);assert.equal(matchRule(s,'Eggs','Large eggs'),'exact');
 ensureProduct(s,'Ghee');stock(s,'Ghee',8,'oz');setCountsAs(s,productFor(s,'Ghee').id,['Unsalted butter']);assert.equal(matchRule(s,'Ghee','Unsalted butter'),'counts as');assert.equal(matchRule(s,'Unsalted butter','Ghee'),'counts as');assert.equal(availableStock(s,'Unsalted butter','oz'),24);assert.equal(availableStock(s,'Ghee','oz'),24);
 // Rule 4: a don't-match pair blocks rule 3 only, never an exact or linked match.
 setNoMatch(s,productFor(s,'Grass-fed ground beef').id,['Lean ground beef']);assert.equal(matchRule(s,'Grass-fed ground beef','Lean ground beef'),null);assert.equal(matchRule(s,'Lean ground beef','Grass-fed ground beef'),null);assert.equal(availableStock(s,'Lean ground beef','lb'),1);assert.equal(matchRule(s,'Grass-fed ground beef','organic ground beef'),'core name');
 setNoMatch(s,productFor(s,'Ghee').id,['Unsalted butter']);assert.equal(matchRule(s,'Ghee','Unsalted butter'),'counts as','a link outranks a block');
 for(const bad of [['Ghee'],Array.from({length:21},(_,i)=>'n'+i),['x'.repeat(121)]])assert.throws(()=>setCountsAs(s,productFor(s,'Ghee').id,bad));assert.throws(()=>setNoMatch(s,productFor(s,'Eggs').id,['Large eggs']),/itself/);assert.throws(()=>setCountsAs(s,'product:none',['a']),/existing product/);
 setCountsAs(s,productFor(s,'Ghee').id,[]);assert.equal(productFor(s,'Ghee').countsAs,undefined);
 validate(s);const storage=memory();save(storage,s);assert.deepEqual(load(storage),s);const copy=structuredClone(s);copy.planner.products[0].noMatch='Lean';assert.throws(()=>validate(copy));
 // Only usable stock: unconfirmed, conflicting, out and expired rows never count.
 stock(s,'Organic ground beef',3,'lb',{confirmed:false});assert.equal(availableStock(s,'Lean ground beef','lb'),1);assert.deepEqual(takeStock(s,'Lean ground beef',5,'lb').unusable.map(r=>r.name),['Organic ground beef']);
 stock(s,'Premium ground beef',2,'lb',{expiry:'2020-01-01'});assert.equal(availableStock(s,'Lean ground beef','lb'),1);assert.equal(usableStock(s,'Lean ground beef').length,1);
});
// Failure caught: the same pound of beef reducing two lines, or a matched row not being counted in the weekly planner.
test('the weekly planner counts matched stock once across lines and says what it counted',()=>{
 const s=blank();stock(s,'Grass-fed ground beef',1,'lb');
 const rows=[{name:'Lean ground beef',amount:1,unit:'lb',source:'meal',recipeId:'a'},{name:'Organic 85/15 ground beef',amount:1,unit:'lb',source:'meal',recipeId:'b'}];
 let e=estimate(s,rows,phoenixDate());assert.equal(e.lines.length,2);
 const buy=e.lines.map(l=>l.net.reduce((n,r)=>n+r.amount,0));assert.deepEqual(buy,[0,1],'1 lb covers one line, the other buys 1 lb');assert.equal(e.lines[0].counted,'Counted: Grass-fed ground beef 1 lb');assert.equal(e.lines[1].counted,'');
 stock(s,'Lean ground beef',.5,'lb');e=estimate(s,rows,phoenixDate());assert.deepEqual(e.lines.map(l=>l.net.reduce((n,r)=>n+r.amount,0)),[0,.5]);assert.equal(e.lines[1].counted,'Counted: Lean ground beef ½ lb');
 // A single line covered by two rows together.
 e=estimate(s,[{name:'ground beef',amount:1.25,unit:'lb',source:'meal',recipeId:'c'}],phoenixDate());assert.equal(e.lines[0].net.length,0);assert.equal(e.lines[0].counted,'Counted: Grass-fed ground beef 1 lb · Lean ground beef ¼ lb');
 // Different food, no match; incompatible unit flagged with the pantry row named.
 stock(s,'Unsalted butter',1,'lb');e=estimate(s,[{name:'Salted butter',amount:4,unit:'oz',source:'meal',recipeId:'d'}],phoenixDate());assert.equal(e.lines[0].net[0].amount,4);assert.equal(e.lines[0].counted,'');
 stock(s,'Spinach',1,'bag');e=estimate(s,[{name:'Organic spinach',amount:2,unit:'cup',source:'meal',recipeId:'e'}],phoenixDate());assert.equal(e.lines[0].net[0].amount,2);assert.ok(e.warnings.some(w=>/unit bag \(Spinach\) cannot cover.*package size/.test(w)));
 setPackageSize(s,productFor(s,'Spinach').id,{unit:'bag',amount:10,to:'oz'});e=estimate(s,[{name:'Organic spinach',amount:4,unit:'oz',source:'meal',recipeId:'e'}],phoenixDate());assert.equal(e.lines[0].net.length,0);assert.equal(e.lines[0].counted,'Counted: Spinach 0.4 bag');
});
// Failure caught: preparing a meal that the matcher said was covered but deducting from a row that holds nothing.
test('marking a meal prepared deducts from the matched pantry rows, once',()=>{
 const s=blank();s.recipes=Array.from({length:5},(_,i)=>({id:'m-'+i,name:'Beef dinner '+i,ingredients:'Lean ground beef | 1 | lb',baseServings:2,url:'',notes:'',kind:'Dinner'}));s.planner.settings.leftoverMeals=0;
 s.planner.prices.push({id:'beef-price',name:'Lean ground beef',store:'Sprouts',size:1,unit:'lb',cents:800,updated:phoenixDate(),source:'verified'});
 stock(s,'Grass-fed ground beef',.75,'lb');stock(s,'Organic ground beef',.75,'lb');
 const plan=generateWeek(s,{week:'2026-12-07',tripDate:'2026-12-09',seed:'match'});savePlan(s,plan);
 assert.equal(availableStock(s,'Lean ground beef','lb'),1.5);prepareMeal(s,plan.id,0);
 assert.equal(availableStock(s,'Lean ground beef','lb'),.5);assert.equal(availableStock(s,'Grass-fed ground beef','lb'),.5,'first matched row emptied first, then the second');
 const event=s.planner.inventoryEvents.find(e=>e.kind==='preparation');assert.deepEqual(event.lines.map(l=>[l.name,l.amount,l.unit]).sort(),[['Grass-fed ground beef',-.75,'lb'],['Organic ground beef',-.25,'lb']]);
 assert.throws(()=>prepareMeal(s,plan.id,1),/Confirm enough Lean ground beef/);assert.equal(availableStock(s,'Lean ground beef','lb'),.5);validate(s);
});
// Failure caught: today's backup no longer covering a renamed need the way the brief wants.
test('the frozen 2026-12-03 backup: grass-fed ground beef now covers a lean ground beef need; eggs cover egg',async()=>{
 const s=migrate(JSON.parse(await readFile(new URL('./fixtures/backup-2026-12-03-main.json',import.meta.url),'utf8')));
 assert.equal(availableStock(s,'Lean ground beef','lb'),.5);assert.equal(availableStock(s,'egg','each'),18);assert.equal(availableStock(s,'Jasmine rice','bag'),2);assert.equal(availableStock(s,'White rice','lb'),0,'no package size yet');
});
// Failure caught: the Pantry controls saving a link the matcher does not read.
test('the Pantry screen saves counts-as and don’t-match links, shows them on the row and the try-it line reads the rule',async()=>{
 const html=await readFile(new URL('../index.html',import.meta.url),'utf8'),storage=memory(),factory=new IDBFactory(),s=blank();stock(s,'Ghee',8,'oz');stock(s,'Grass-fed ground beef',1,'lb');
 const db=await openLocalStore(factory);await db.put('snapshot',{state:s,migration:'complete',connected:false});
 const globals={document:globalThis.document,window:globalThis.window,navigator:Object.getOwnPropertyDescriptor(globalThis,'navigator'),localStorage:globalThis.localStorage,indexedDB:globalThis.indexedDB};
 globalThis.document=documentFixture(html);globalThis.window={addEventListener(){}};Object.defineProperty(globalThis,'navigator',{value:{},configurable:true});globalThis.localStorage=storage;globalThis.indexedDB=factory;
 try{
  const app=await import('../app.js?test=matching');await app.flushStorage();const doc=globalThis.document,$=id=>doc.getElementById(id),state=async()=>{await app.flushStorage();return app.currentState();};
  $('tab-pantry').click();const row=$('inventory-stock-list').children.find(c=>c.textContent.includes('Ghee'));row.querySelectorAll('button').find(b=>b.textContent==='Counts as…').click();assert.equal($('inventory-matching').open,true);assert.equal($('match-product').value,'Ghee');
  $('match-counts').value='Unsalted butter, Butter';$('match-block').value='';$('inventory-matching').querySelector('form').dispatch('submit');let current=await state();assert.deepEqual(productFor(current,'Ghee').countsAs,['Unsalted butter','Butter']);assert.equal(availableStock(current,'Unsalted butter','oz'),8);
  assert.match($('inventory-stock-list').textContent,/Counts as: Unsalted butter, Butter/);
  $('match-product').value='Grass-fed ground beef';$('match-counts').value='';$('match-block').value='Lean ground beef';$('inventory-matching').querySelector('form').dispatch('submit');current=await state();assert.deepEqual(productFor(current,'Grass-fed ground beef').noMatch,['Lean ground beef']);assert.equal(availableStock(current,'Lean ground beef','lb'),0);assert.equal(availableStock(current,'Organic ground beef','lb'),1);
  assert.match($('inventory-stock-list').textContent,/Don’t match with: Lean ground beef/);
  $('match-try-pantry').value='Grass-fed ground beef';$('match-try-recipe').value='organic ground beef';$('match-try-recipe').dispatch('input');assert.match($('match-try-result').textContent,/covers .* by rule: core name/);
  $('match-try-recipe').value='Lean ground beef';$('match-try-recipe').dispatch('input');assert.match($('match-try-result').textContent,/does not cover/);
  validate(current);
 }finally{globalThis.document=globals.document;globalThis.window=globals.window;globalThis.localStorage=globals.localStorage;globalThis.indexedDB=globals.indexedDB;if(globals.navigator)Object.defineProperty(globalThis,'navigator',globals.navigator);else delete globalThis.navigator;db.close();}
});
