import {add,norm} from './model.js';
import {PROTEINS,recipeProtein,validRecipeMetadata} from './recipe-metadata.js';

export const RECIPE_KINDS=['Breakfast','Dinner','Side','Dessert','Drink','Other'];
const units={cup:['volume',48],cups:['volume',48],pint:['volume',96],pints:['volume',96],tbsp:['volume',3],tsp:['volume',1],'fl oz':['volume',6],lb:['weight',16],lbs:['weight',16],oz:['weight',1],g:['weight',1/28.349523125],kg:['weight',1000/28.349523125]};
const cookingOnly=new Set(['water','filtered water','ice']);
export const formatAmount=n=>String(Number(n.toFixed(4)));

export function parseRecipeIngredients(text){
 if(typeof text!=='string'||text.length>10000||!text.trim())throw Error('Add at least one ingredient.');
 const rows=text.split(/\n|;/).map(x=>x.trim()).filter(Boolean).map(line=>{
  const parts=line.split('|').map(x=>x.trim());
  const leading=parts[0].match(/^(\d+(?:\.\d+)?)\s+(.+)$/);
  const name=parts.length>1?parts[0]:leading?leading[2]:parts[0];
  const amount=parts[1]==='taste'?null:parts.length>1?Number(parts[1]):leading?Number(leading[1]):1;
  const unit=parts[2]||'each';
  if(parts.length>3||!name.trim()||name.length>120||(amount===null?unit!=='to taste':!Number.isFinite(amount)||amount<=0||amount>100000)||unit.length>30)throw Error('Each ingredient needs a name, a positive amount (or taste) and a short unit.');
  return {name:name.trim(),amount,unit};
 });
 if(rows.length>100)throw Error('Use no more than 100 ingredient rows.');
 return rows;
}

export function recipeShoppingRows(recipe,multiplier=1){
 if(!Number.isFinite(multiplier)||multiplier<=0||multiplier>100)throw Error('Choose a valid batch size.');
 const groups=new Map();
 for(const row of parseRecipeIngredients(recipe.ingredients)){
  const unit=norm(row.unit),measure=units[unit]||[unit,1],key=norm(row.name),amount=row.amount===null?null:row.amount*multiplier;
  if(amount>100000)throw Error('Ingredient amount is too large.');
  const old=groups.get(key);
  if(old){if(old.dimension!==measure[0])throw Error('Use compatible units for repeated ingredient '+row.name+'.');if(amount!==null)old.amount+=amount*measure[1]/old.factor;}
  else groups.set(key,{...row,amount,dimension:measure[0],factor:measure[1]});
 }
 return [...groups.values()].map(({dimension,factor,...row})=>{
  if(row.amount>100000)throw Error('Ingredient amount is too large.');
  return row;
 });
}

export const ingredientQuantity=row=>row.amount===null?'amount not specified':formatAmount(row.amount)+' '+row.unit;
export function servingsMultiplier(recipe,servings){
 const base=recipe.baseServings||1;
 if(!Number.isInteger(servings)||servings<1||servings>100)throw Error('Choose 1–100 servings.');
 return servings/base;
}
function combineRows(rows){
 const groups=new Map();
 for(const row of rows){
  const key=norm(row.name),measure=units[norm(row.unit)]||[norm(row.unit),1];
  let group=groups.get(key);if(!group){group={name:row.name,components:[]};groups.set(key,group);}
  const old=group.components.find(c=>c.dimension===measure[0]);
  if(old){if(row.amount!==null)old.amount+=row.amount*measure[1]/old.factor;}
  else group.components.push({...row,dimension:measure[0],factor:measure[1]});
 }
 return [...groups.values()].map(group=>{
  if(group.components.some(c=>c.amount>100000))throw Error('Combined ingredient amount is too large.');
  const quantity=group.components.map(ingredientQuantity).join(' + ');
  if(quantity.length>40)throw Error('Too many different measures for '+group.name+'. Add a smaller selection.');
  const first=group.components[0];return {name:group.name,amount:group.components.length===1&&first.amount!==null?first.amount:1,unit:group.components.length===1?first.unit:'mixed measures',quantity};
 });
}
function selectionRows(selections){
 if(!Array.isArray(selections)||!selections.length||selections.length>100)throw Error('Select 1–100 recipes.');
 return selections.map(({recipe,multiplier=1,key})=>({key:key||'recipe:'+(recipe.id||recipe.name),name:recipe.name,rows:recipeShoppingRows(recipe,multiplier)}));
}
export function recipeSelectionShoppingRows(selections){return combineRows(selectionRows(selections).flatMap(x=>x.rows));}
export function addRecipeSelection(s,selections,makeId,store=s.store){
 if(!['Costco','Sprouts'].includes(store))throw Error('Choose Costco or Sprouts.');
 const groups=new Map(),result={added:0,existing:0,skipped:0,cookingOnly:0};
 for(const selection of selectionRows(selections))for(const row of selection.rows){
  const nameKey=norm(row.name);
  let group=groups.get(nameKey);if(!group){group={name:row.name,contributions:{}};groups.set(nameKey,group);}
  (group.contributions[selection.key]||=[]).push({amount:row.amount,unit:row.unit});
 }
 // Preflight every quantity before mutating a list. Repeat recipe additions replace
 // that recipe's requirements; different recipes and calendar entries accumulate.
 const plans=[];
 for(const group of groups.values()){
  if(cookingOnly.has(norm(group.name))){result.cookingOnly++;continue;}
  if(s.pantry.some(p=>norm(p.name)===norm(group.name)&&p.stock==='have')){result.skipped++;continue;}
  const existing=s.lists[store].find(i=>norm(i.name)===norm(group.name));
  const recipeAmounts={...(existing?.recipeAmounts||{}),...group.contributions};
  if(Object.keys(recipeAmounts).length>100)throw Error('Too many recipe requirements for '+group.name+'.');
  const row=combineRows(Object.values(recipeAmounts).flat().map(r=>({...r,name:group.name})))[0];
  const ownsAmount=existing?.recipeRequired===existing?.quantity&&existing?.price===null;
  plans.push({existing,ownsAmount,row,recipeAmounts});
 }
 const target={...s,store};
 for(const {existing,ownsAmount,row,recipeAmounts}of plans){
  const grocery=existing||add(target,{...row,notes:('For '+selections.map(x=>x.recipe.name).join('; ')+'. Recipe measures; choose a suitable retail pack.').slice(0,1000)},makeId());
  if(ownsAmount){grocery.amount=row.amount;grocery.unit=row.unit;grocery.quantity=row.quantity;}
  grocery.recipeAmounts=recipeAmounts;grocery.recipeRequired=row.quantity;grocery.checked=false;
  if(existing)result.existing++;else result.added++;
 }
 return result;
}
export function addRecipeIngredients(s,recipe,multiplier,makeId,store=s.store){return addRecipeSelection(s,[{recipe,multiplier}],makeId,store);}
export function scheduleMeal(s,{date,recipeId,servings},makeId){
 const recipe=s.recipes.find(r=>r.id===recipeId);
 if(!recipe||!/^\d{4}-\d{2}-\d{2}$/.test(date))throw Error('Choose a date and regular recipe.');
 servingsMultiplier(recipe,servings);s.meals.push({id:makeId(),date,recipeId,servings});
}

export function upsertRecipe(s,input,editingId,makeId){
 const name=input.name?.trim(),ingredients=input.ingredients?.trim(),url=input.url?.trim()||'',notes=input.notes?.trim()||'';
 if(!name||name.length>120||/[|\n;]/.test(name))throw Error('Enter a recipe name under 120 characters.');
 if(url.length>1000||(url&&!/^https?:\/\//.test(url)))throw Error('Use an http or https recipe link.');
 if(notes.length>5000)throw Error('Recipe notes are too long.');
 const baseServings=Number(input.baseServings),minutes=Number(input.minutes);
 if(!Number.isInteger(baseServings)||baseServings<1||baseServings>100)throw Error('Servings must be a whole number from 1 to 100.');
 if(!Number.isInteger(minutes)||minutes<0||minutes>1440)throw Error('Use a preparation time from 0 to 1440 minutes.');
 if(!RECIPE_KINDS.includes(input.kind))throw Error('Choose a recipe type.');
 parseRecipeIngredients(ingredients);recipeShoppingRows({ingredients});
 const existing=editingId?s.recipes.find(r=>r.id===editingId):null;
 if(editingId&&!existing)throw Error('Recipe not found.');
 if(s.recipes.some(r=>r.id!==editingId&&norm(r.name)===norm(name)))throw Error('A recipe with this name already exists. Edit that recipe instead.');
 const recipe={...(existing||{}),id:existing?.id||makeId(),name,url,ingredients,notes,baseServings,minutes,kind:input.kind,protein:input.protein||recipeProtein({ingredients})};
 if(!PROTEINS.includes(recipe.protein)||!validRecipeMetadata(recipe))throw Error('Choose a valid protein and recipe metadata.');
 if(existing)Object.assign(existing,recipe);else s.recipes.push(recipe);
 return recipe;
}
