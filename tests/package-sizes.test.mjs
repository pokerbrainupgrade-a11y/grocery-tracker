import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {IDBFactory} from 'fake-indexeddb';
import {convert,validPackageSize,packageText} from '../units.js';
import {seed,validate,save,load,migrate} from '../model.js';
import {ensurePlanner,estimate,phoenixDate} from '../planner-engine.js';
import {updateStock,availableStock,ensureProduct,setPackageSize,removePackageSize,productFor,convertFor,inventoryStatus,saveEssential} from '../inventory-model.js';
import {openLocalStore} from '../local-storage.js';
import {documentFixture} from './dom-fixture.mjs';
const memory=()=>{const values=new Map();return {getItem:k=>values.get(k)??null,setItem:(k,v)=>values.set(k,v)};};
const blank=()=>{const s=seed();s.lists={Costco:[],Sprouts:[]};ensurePlanner(s);return s;};

// Failure caught: a bag converting to pounds without a size (a guessed density), or a size leaking to another product.
test('0.5 bag rice with 1 bag = 25 lb covers a 2 lb need; without a size the pair is flagged, never converted',()=>{
 const s=blank();updateStock(s,{name:'Rice',amount:.5,unit:'bag',store:'Costco',category:'Pantry'});
 assert.equal(availableStock(s,'Rice','lb'),0);assert.equal(convertFor(s,'Rice',.5,'bag','lb'),null);
 let e=estimate(s,[{name:'Rice',amount:2,unit:'lb',source:'meal',recipeId:'r'}],phoenixDate());
 assert.ok(e.warnings.some(w=>/Pantry Rice: unit bag \(Rice\) cannot cover.*Set a package size/.test(w)),e.warnings.join(' '));assert.ok(Math.abs(e.lines[0].net[0].amount-2)<1e-9);
 setPackageSize(s,productFor(s,'Rice').id,{unit:'bag',amount:25,to:'lb'});validate(s);
 assert.equal(availableStock(s,'Rice','lb'),12.5);assert.equal(convertFor(s,'Rice',2,'lb','bag'),.08);assert.equal(availableStock(s,'Rice','oz'),200);
 e=estimate(s,[{name:'Rice',amount:2,unit:'lb',source:'meal',recipeId:'r'}],phoenixDate());assert.deepEqual(e.warnings,[]);assert.equal(e.lines[0].net.length,0);assert.match(e.lines[0].calculation,/2 recipe − 12½ owned = 0 lb to buy/);
 // The size belongs to rice only.
 updateStock(s,{name:'Spinach',amount:1,unit:'bag',store:'Sprouts',category:'Produce'});assert.equal(availableStock(s,'Spinach','oz'),0);assert.equal(convert(1,'bag','oz'),null);
 // Count-to-count sizes and the built-in dozen.
 ensureProduct(s,'Black beans');setPackageSize(s,productFor(s,'Black beans').id,{unit:'can',amount:15,to:'oz'});assert.equal(convertFor(s,'Black beans',2,'can','oz'),30);assert.equal(convertFor(s,'Black beans',30,'oz','can'),2);assert.equal(convertFor(s,'Black beans',1,'can','lb'),15/16);
 ensureProduct(s,'Chicken broth');setPackageSize(s,productFor(s,'Chicken broth').id,{unit:'carton',amount:4,to:'cup'});assert.equal(convertFor(s,'Chicken broth',.5,'carton','cup'),2);assert.equal(convertFor(s,'Chicken broth',1,'carton','fl oz'),32);
 assert.equal(convert(1,'dozen','each'),12);assert.equal(convertFor(s,'Eggs',1.5,'dozen','each'),18);
 assert.equal(packageText({unit:'bags',amount:25,to:'lb'}),'1 bag = 25 lb');
});
// Failure caught: an invalid size entering the saved data, or a backup losing sizes on the round trip.
test('package sizes are validated, stored on the product, kept in backups and removable',()=>{
 const s=blank();ensureProduct(s,'Rice');const id=productFor(s,'Rice').id;
 for(const bad of [{unit:'bag',amount:0,to:'lb'},{unit:'bag',amount:-1,to:'lb'},{unit:'bag',amount:100001,to:'lb'},{unit:'bag',amount:NaN,to:'lb'},{unit:'bag',amount:25,to:'furlong'},{unit:'sprig',amount:1,to:'oz'},{unit:'',amount:1,to:'oz'},{unit:'bag',amount:1,to:''}])assert.throws(()=>setPackageSize(s,id,bad),JSON.stringify(bad));
 assert.throws(()=>setPackageSize(s,id,{unit:'lb',amount:16,to:'oz'}),/already convert/);
 assert.throws(()=>setPackageSize(s,'product:nothing',{unit:'bag',amount:25,to:'lb'}),/existing product/);
 setPackageSize(s,id,{unit:'Bags',amount:25,to:'LB'});setPackageSize(s,id,{unit:'bag',amount:20,to:'lb'});setPackageSize(s,id,{unit:'box',amount:2,to:'lb'});
 assert.deepEqual([...productFor(s,'Rice').packages].sort((a,b)=>a.unit.localeCompare(b.unit)),[{unit:'bag',amount:20,to:'lb'},{unit:'box',amount:2,to:'lb'}],'re-saving a unit replaces its size; units are normalised');
 assert.equal(productFor(s,'Rice').packages.length,2);assert.equal(productFor(s,'Rice').packages.find(p=>p.unit==='bag').amount,20);
 validate(s);const storage=memory();save(storage,s);assert.deepEqual(load(storage),s);assert.deepEqual(migrate(JSON.parse(JSON.stringify(s))).planner.products.find(p=>p.id===id).packages,productFor(s,'Rice').packages);
 for(const broken of [[{unit:'bag',amount:0,to:'lb'}],[{unit:'bag',amount:25,to:'lb'},{unit:'bags',amount:30,to:'lb'}],Array.from({length:11},(_,i)=>({unit:'bag',amount:i+1,to:'lb'})),'bag']){const copy=structuredClone(s);copy.planner.products.find(p=>p.id===id).packages=broken;assert.throws(()=>validate(copy));}
 removePackageSize(s,id,'bag');assert.equal(productFor(s,'Rice').packages.length,1);removePackageSize(s,id,'boxes');assert.equal(productFor(s,'Rice').packages,undefined);validate(s);
 assert.ok(validPackageSize({unit:'carton',amount:4,to:'cup'}));assert.ok(!validPackageSize({unit:'cup',amount:48,to:'tsp'}));
 // Low-stock status uses the size too: essential target in lb, stock in bags.
 updateStock(s,{name:'Rice',amount:.5,unit:'bag',store:'Costco',category:'Pantry'});saveEssential(s,{name:'Rice',unit:'lb',minimum:5,target:20});
 assert.equal(inventoryStatus(s,s.pantry[0]),'In Stock');setPackageSize(s,id,{unit:'bag',amount:8,to:'lb'});assert.equal(inventoryStatus(s,s.pantry[0]),'Low Stock');
});
// Failure caught: the Pantry form saving a size that the stock row then ignores, or showing it on the wrong row.
test('the Pantry form saves "1 bag = 25 lb" with the stock line and shows it on the row',async()=>{
 const html=await readFile(new URL('../index.html',import.meta.url),'utf8'),storage=memory(),factory=new IDBFactory(),s=seed();s.lists={Costco:[],Sprouts:[]};
 const db=await openLocalStore(factory);await db.put('snapshot',{state:s,migration:'complete',connected:false});
 const globals={document:globalThis.document,window:globalThis.window,navigator:Object.getOwnPropertyDescriptor(globalThis,'navigator'),localStorage:globalThis.localStorage,indexedDB:globalThis.indexedDB};
 globalThis.document=documentFixture(html);globalThis.window={addEventListener(){}};Object.defineProperty(globalThis,'navigator',{value:{},configurable:true});globalThis.localStorage=storage;globalThis.indexedDB=factory;
 try{
  const app=await import('../app.js?test=package-sizes');await app.flushStorage();const doc=globalThis.document,$=id=>doc.getElementById(id),state=async()=>{await app.flushStorage();return app.currentState();};
  $('tab-pantry').click();$('stock-name').value='Rice';$('stock-unit').value='bag';$('stock-unit').dispatch('input');assert.equal($('stock-package-of').textContent,'1 bag =');assert.equal($('stock-package-clear').hidden,true);
  $('stock-plus').click();$('stock-fraction-50').click();$('stock-package-amount').value='25';$('stock-package-unit').value='lb';$('stock-form').dispatch('submit');
  let current=await state();assert.equal(availableStock(current,'Rice','lb'),37.5);assert.deepEqual(productFor(current,'Rice').packages,[{unit:'bag',amount:25,to:'lb'}]);assert.match($('inventory-stock-list').textContent,/1½ bag.*Package size: 1 bag = 25 lb/s);
  $('stock-name').value='Rice';$('stock-name').dispatch('input');$('stock-unit').value='bag';$('stock-unit').dispatch('input');assert.equal($('stock-package-amount').value,'25');assert.equal($('stock-package-unit').value,'lb');assert.equal($('stock-package-clear').hidden,false);
  $('stock-name').value='Spinach';$('stock-name').dispatch('input');assert.equal($('stock-package-amount').value,'');$('stock-amount').value='1';$('stock-package-amount').value='10';$('stock-package-unit').value='';$('stock-form').dispatch('submit');assert.match($('status').textContent,/both an amount and a unit/);current=await state();assert.equal(current.pantry.length,1);
  $('stock-package-amount').value='';$('stock-form').dispatch('submit');current=await state();assert.equal(current.pantry.length,2);assert.equal(productFor(current,'Spinach').packages,undefined);assert.equal(availableStock(current,'Spinach','oz'),0);
  $('stock-name').value='Rice';$('stock-name').dispatch('input');$('stock-unit').value='bag';$('stock-unit').dispatch('input');$('stock-package-clear').click();current=await state();assert.equal(productFor(current,'Rice').packages,undefined);assert.equal(availableStock(current,'Rice','lb'),0);assert.doesNotMatch($('inventory-stock-list').textContent,/Package size/);
  validate(current);
 }finally{globalThis.document=globals.document;globalThis.window=globals.window;globalThis.localStorage=globals.localStorage;globalThis.indexedDB=globals.indexedDB;if(globals.navigator)Object.defineProperty(globalThis,'navigator',globals.navigator);else delete globalThis.navigator;db.close();}
});
