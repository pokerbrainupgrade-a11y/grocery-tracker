// SYNTHETIC QA ONLY. Not shipped, imported by the app, or represented as store prices.
import {seed,item} from '../model.js';
import {ensurePlanner,identity,measure,isProtein} from '../planner-engine.js';
import {parseRecipeIngredients} from '../recipe-model.js';
export function plannerFixture(){
 const s=seed();s.lists={Costco:[],Sprouts:[]};const p=ensurePlanner(s);p.settings.eaters=2;p.settings.essentialsReviewed=true;
 const products=new Map();
 for(const r of s.recipes)for(const row of parseRecipeIngredients(r.ingredients)){
  if(['water','filtered water','ice'].includes(identity(row.name)))continue;
  const key=identity(row.name),first=products.get(key),unit=first?.unit||(row.amount===null?'tsp':row.unit);
  if(row.amount===null||first&&measure(row.unit)?.[0]!==measure(first.unit)?.[0])p.measures.push({id:r.id+':'+key,recipeId:r.id,name:row.name,amount:.25,unit});
  if(!first){products.set(key,{...row,unit});p.prices.push({id:'price:'+key,name:row.name,store:isProtein(row.name)?'Sprouts':'Costco',size:100,unit,cents:25,updated:'2026-10-10',source:'estimated'});}
 }
 return s;
}
export const testPlanOptions={week:'2026-10-12',tripDate:'2026-10-14',seed:'acceptance'};
export function pantryRow(name,amount,unit,confirmed=true){return {...item({name,amount,unit},'pantry:'+name),store:'Sprouts',stock:'have',expiry:'',inventoryConfirmed:confirmed};}
