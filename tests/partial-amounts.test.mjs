import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {IDBFactory} from 'fake-indexeddb';
import {parseAmount,splitAmount,formatAmount,formatQuantity,isContainerUnit} from '../units.js';
import {parseInventoryBatch,parseInventoryLine,saveInventoryBatch,updateStock,availableStock} from '../inventory-model.js';
import {seed,validate,save,load,add,item} from '../model.js';
import {recipeShoppingRows,ingredientQuantity} from '../recipe-model.js';
import {openLocalStore} from '../local-storage.js';
import {documentFixture} from './dom-fixture.mjs';
const memory=()=>{const values=new Map();return {getItem:k=>values.get(k)??null,setItem:(k,v)=>values.set(k,v)};};

// Failure caught: a typed fraction, fraction word or dozen that is rejected, misread or guessed.
test('batch text accepts every partial-amount form in the brief and stores dozens as each',()=>{
 const rows=parseInventoryBatch('1/2 bag rice\n1 1/2 bag rice\nhalf bag rice\nquarter bag spinach\nthree quarter bag oats\n3/4 bag oats\n18 eggs\n1 dozen eggs\n1.5 dozen eggs\n1½ bag flour\n2 and a half lb beef\nrice\n2 mystery apples');
 assert.deepEqual(rows.map(r=>[r.amount,r.unit,r.name]),[[.5,'bag','rice'],[1.5,'bag','rice'],[.5,'bag','rice'],[.25,'bag','spinach'],[.75,'bag','oats'],[.75,'bag','oats'],[18,'each','eggs'],[12,'each','eggs'],[18,'each','eggs'],[1.5,'bag','flour'],[2.5,'lb','beef'],[null,'','rice'],[2,'','mystery apples']]);
 assert.deepEqual(rows.slice(-2).map(r=>r.issue),['Enter a quantity','Confirm the unit']);assert.ok(rows.slice(0,11).every(r=>r.issue===''));
 assert.deepEqual(parseInventoryLine('1/2 bag rice'),{...parseInventoryLine('1/2 bag rice'),name:'rice',amount:.5,unit:'bag'});
 for(const [text,value]of [['1/2',.5],['1 1/2',1.5],['half',.5],['a half',.5],['quarter',.25],['three quarters',.75],['three-quarter',.75],['3/4',.75],['18',18],['1.5',1.5],['1½',1.5],['¼',.25],['2 and a half',2.5],['two thirds',2/3],['',null],['abc',null],['1/0',null],['-1',null]])assert.equal(parseAmount(text),value,text);
 assert.deepEqual(splitAmount('three quarter bag'),{amount:.75,rest:'bag'});assert.deepEqual(splitAmount('rice'),{amount:null,rest:'rice'});
 const s=seed();const result=saveInventoryBatch(s,parseInventoryBatch('1/2 bag rice\n1.5 dozen eggs'));assert.equal(result.saved,2);
 assert.equal(availableStock(s,'rice','bag'),.5);assert.equal(availableStock(s,'eggs','each'),18);assert.equal(availableStock(s,'eggs','dozen'),1.5);validate(s);
});
// Failure caught: a person reading 1.5 or 0.25 where the brief wants 1½ and ¼.
test('amounts read as fractions everywhere: pantry rows, recipe rows, shopping quantities and backups',()=>{
 for(const [n,text]of [[1.5,'1½'],[.25,'¼'],[.75,'¾'],[2.5,'2½'],[1/3,'⅓'],[1.375,'1⅜'],[3,'3'],[0,'0'],[.4583,'0.4583'],[-1.5,'-1½']])assert.equal(formatAmount(n),text);
 assert.equal(formatQuantity(1.5,'bag'),'1½ bag');assert.equal(ingredientQuantity({amount:.25,unit:'tsp'}),'¼ tsp');assert.equal(ingredientQuantity({amount:null,unit:'to taste'}),'amount not specified');
 assert.equal(recipeShoppingRows({ingredients:'Butter | 6 | tbsp'},1)[0].amount,6);assert.equal(item({name:'Beef',amount:1.5,unit:'lb'},'x').quantity,'1½ lb');
 const s=seed();s.lists={Costco:[],Sprouts:[]};add(s,{name:'Beef',amount:1.5,unit:'lb'},'b');assert.equal(s.lists.Costco[0].quantity,'1½ lb');
 updateStock(s,{name:'Rice',amount:1.5,unit:'bag',store:'Costco'});assert.equal(s.pantry[0].quantity,'1½ bag');assert.equal(s.pantry[0].amount,1.5);
 const storage=memory();save(storage,s);const back=load(storage);assert.deepEqual(back,s);assert.equal(back.pantry[0].amount,1.5);
 assert.ok(['bag','box','jar','container','carton','tub','bottle','pack','loaf','Bags'].every(isContainerUnit));assert.ok(!['each','lb','cup','can','clove'].some(isContainerUnit));
});
// Failure caught: the stepper or chips writing a different amount than the person tapped, or the chips showing for the wrong unit.
test('the Pantry form stepper and chips make "1 bag + ½" two taps, +12 adds a dozen, and a typed line quick-adds',async()=>{
 const html=await readFile(new URL('../index.html',import.meta.url),'utf8'),storage=memory(),factory=new IDBFactory(),s=seed();s.lists={Costco:[],Sprouts:[]};
 const db=await openLocalStore(factory);await db.put('snapshot',{state:s,migration:'complete',connected:false});
 const globals={document:globalThis.document,window:globalThis.window,navigator:Object.getOwnPropertyDescriptor(globalThis,'navigator'),localStorage:globalThis.localStorage,indexedDB:globalThis.indexedDB};
 globalThis.document=documentFixture(html);globalThis.window={addEventListener(){}};Object.defineProperty(globalThis,'navigator',{value:{},configurable:true});globalThis.localStorage=storage;globalThis.indexedDB=factory;
 try{
  const app=await import('../app.js?test=partial-amounts');await app.flushStorage();const doc=globalThis.document,$=id=>doc.getElementById(id),state=async()=>{await app.flushStorage();return app.currentState();};
  $('tab-pantry').click();
  assert.equal($('stock-amount').type,'text');assert.equal($('stock-fractions').hidden,true);assert.equal($('stock-dozen').hidden,false,'each shows +12');
  $('stock-unit').value='bag';$('stock-unit').dispatch('input');assert.equal($('stock-fractions').hidden,false);assert.equal($('stock-dozen').hidden,true);
  $('stock-plus').click();assert.equal($('stock-amount').value,'1');$('stock-fraction-50').click();assert.equal($('stock-amount').value,'1½');assert.equal($('stock-fraction-50').attrs['aria-pressed'],'true');
  $('stock-plus').click();assert.equal($('stock-amount').value,'2½');$('stock-minus').click();$('stock-minus').click();assert.equal($('stock-amount').value,'½');$('stock-minus').click();assert.equal($('stock-amount').value,'½','never below zero');
  $('stock-fraction-25').click();assert.equal($('stock-amount').value,'¼');$('stock-fraction-0').click();assert.equal($('stock-amount').value,'0');$('stock-plus').click();$('stock-fraction-50').click();
  $('stock-name').value='Rice';$('stock-form').dispatch('submit');let current=await state();assert.equal(current.pantry.find(p=>p.name==='Rice').amount,1.5);assert.equal(current.pantry.find(p=>p.name==='Rice').quantity,'1½ bag');assert.match($('inventory-stock-list').textContent,/1½ bag/);
  $('stock-name').value='Eggs';$('stock-unit').value='each';$('stock-unit').dispatch('input');$('stock-amount').value='6';$('stock-amount').dispatch('input');$('stock-dozen').click();assert.equal($('stock-amount').value,'18');$('stock-form').dispatch('submit');current=await state();assert.equal(current.pantry.find(p=>p.name==='Eggs').amount,18);
  $('stock-name').value='Black beans';$('stock-unit').value='can';$('stock-amount').value='1 1/2';$('stock-form').dispatch('submit');current=await state();assert.equal(current.pantry.find(p=>p.name==='Black beans').amount,1.5);
  $('stock-name').value='1/2 bag spinach';$('stock-amount').value='';$('stock-unit').value='each';$('stock-form').dispatch('submit');current=await state();assert.deepEqual([current.pantry.find(p=>p.name==='spinach').amount,current.pantry.find(p=>p.name==='spinach').unit],[.5,'bag']);
  $('stock-name').value='Oats';$('stock-amount').value='some';$('stock-form').dispatch('submit');assert.match($('status').textContent,/Enter a quantity such as 2, 1\/2, 1 1\/2 or half/);assert.equal((await state()).pantry.length,4);
  validate(await state());
 }finally{globalThis.document=globals.document;globalThis.window=globals.window;globalThis.localStorage=globals.localStorage;globalThis.indexedDB=globals.indexedDB;if(globals.navigator)Object.defineProperty(globalThis,'navigator',globals.navigator);else delete globalThis.navigator;db.close();}
});
