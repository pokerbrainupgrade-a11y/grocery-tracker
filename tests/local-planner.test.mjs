import test from 'node:test';
import assert from 'node:assert/strict';
import {IDBFactory} from 'fake-indexeddb';
import {seed,validate} from '../model.js';
import {createLocalStore} from '../local-storage.js';
import {ensurePlanner,generateWeek,budget,phoenixDate} from '../planner-engine.js';
import {updateStock,availableStock} from '../inventory-model.js';
import {savePlan,linkPlan,prepareMeal} from '../planner-integration.js';

const options={week:'2026-10-12',tripDate:'2026-10-14',seed:'local-acceptance'};
function fiveRiceMeals(){
 const state=seed();state.lists={Costco:[],Sprouts:[]};state.catalog=[];state.recipes=Array.from({length:5},(_,index)=>({id:'local-recipe-'+index,name:'Local Dinner '+index,ingredients:'Rice | 1 | lb',baseServings:2,url:'',notes:'',kind:'Dinner'}));
 const planner=ensurePlanner(state);planner.settings.leftoverMeals=0;planner.prices.push({id:'rice-sprouts',name:'Rice',store:'Sprouts',size:1,unit:'lb',cents:200,updated:phoenixDate(),source:'verified'});return state;
}

test('local planner generates five meals, observes the fixed weekly/monthly budgets, and makes a grocery list',()=>{
 const state=fiveRiceMeals();const plan=generateWeek(state,options);assert.equal(plan.meals.length,5);assert.equal(new Set(plan.meals.map(meal=>meal.recipeId)).size,5);assert.ok(plan.meals.every(meal=>meal.servings>=2));savePlan(state,plan);linkPlan(state,plan.id);
 const rice=state.lists.Sprouts.find(item=>item.name==='Rice');assert.ok(rice);assert.equal(rice.planner.generated,true);assert.ok(rice.amount>0);const allowance=budget(state,options.tripDate);assert.equal(allowance.weeklyRemaining,20000);assert.equal(allowance.monthlyRemaining,80000);validate(state);
});

test('preparing a planned meal deducts inventory exactly once and preserves its stock history',()=>{
 const state=fiveRiceMeals();updateStock(state,{name:'Rice',amount:10,unit:'lb',store:'Sprouts'});const plan=generateWeek(state,options);savePlan(state,plan);const before=state.planner.inventoryEvents.length;prepareMeal(state,plan.id,0);
 assert.equal(availableStock(state,'Rice','lb'),9);assert.equal(state.planner.inventoryEvents.length,before+1);assert.throws(()=>prepareMeal(state,plan.id,0),/unavailable or already prepared/);assert.equal(availableStock(state,'Rice','lb'),9);validate(state);
});

test('V7 data is copied to IndexedDB only after confirmation and its original localStorage record remains intact',async()=>{
 const factory=new IDBFactory(),original=seed(),raw=JSON.stringify(original),storage={getItem:key=>key==='grocery-tracker:v1'?raw:null};
 const local=await createLocalStore({factory,storage});assert.equal(local.needsMigration,true);assert.deepEqual(local.state,original);assert.equal(storage.getItem('grocery-tracker:v1'),raw);
 await local.confirmMigration(local.state);const reopened=await createLocalStore({factory,storage});assert.equal(reopened.needsMigration,false);assert.deepEqual(reopened.state,original);assert.equal(storage.getItem('grocery-tracker:v1'),raw);await reopened.close();
});

test('the shipped application has no Firebase authentication or household-account controls',async()=>{
 const {readFile}=await import('node:fs/promises');const [html,app,worker]=await Promise.all(['index.html','app.js','sw.js'].map(file=>readFile(new URL('../'+file,import.meta.url),'utf8')));
 assert.doesNotMatch(html+app+worker,/firebase|household-settings|household-connect|household-signout|household-identity|household-code|createHouseholdController|mountHousehold/i);
});
