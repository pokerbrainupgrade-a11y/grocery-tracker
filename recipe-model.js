import {add,norm} from './model.js';
import {measure,formatAmount,formatQuantity} from './units.js';
import {takeStock,inventoryStatus} from './inventory-model.js';
import {phoenixDate} from './planner-engine.js';
export {formatAmount};
import {PROTEINS,recipeProtein,validRecipeMetadata} from './recipe-metadata.js';

export const RECIPE_KINDS=['Breakfast','Dinner','Side','Dessert','Drink','Other'];
// Units come from units.js; an unmeasurable unit ("to taste") is its own group.
const dim=unit=>measure(unit)||[norm(unit),1];
const cookingOnly=new Set(['water','filtered water','ice']);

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
  const measure=dim(row.unit),key=norm(row.name),amount=row.amount===null?null:row.amount*multiplier;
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
// One component per measurement dimension: [{amount, unit}], amounts null when a recipe gave none.
function combineComponents(rows){
 const components=[];
 for(const row of rows){
  const measure=dim(row.unit),old=components.find(c=>c.dimension===measure[0]);
  if(old){if(row.amount!==null)old.amount=(old.amount??0)+row.amount*measure[1]/old.factor;}
  else components.push({amount:row.amount,unit:row.unit,dimension:measure[0],factor:measure[1]});
 }
 if(components.some(c=>c.amount>100000))throw Error('Combined ingredient amount is too large.');
 return components.map(({dimension,factor,...c})=>c);
}
// Turns components back into one shopping row: a single measure, or "mixed measures" with the text kept.
function rowFromComponents(name,components){
 const quantity=components.map(ingredientQuantity).join(' + ');
 if(quantity.length>40)throw Error('Too many different measures for '+name+'. Add a smaller selection.');
 const first=components[0];return {name,amount:components.length===1&&first.amount!==null?first.amount:1,unit:components.length===1?first.unit:'mixed measures',quantity};
}
function combineRows(rows){
 const groups=new Map();
 for(const row of rows){const key=norm(row.name);let group=groups.get(key);if(!group){group={name:row.name,rows:[]};groups.set(key,group);}group.rows.push(row);}
 return [...groups.values()].map(group=>rowFromComponents(group.name,combineComponents(group.rows)));
}
function selectionRows(selections){
 if(!Array.isArray(selections)||!selections.length||selections.length>100)throw Error('Select 1–100 recipes.');
 return selections.map(({recipe,multiplier=1,key})=>({key:key||'recipe:'+(recipe.id||recipe.name),name:recipe.name,rows:recipeShoppingRows(recipe,multiplier)}));
}
export function recipeSelectionShoppingRows(selections){return combineRows(selectionRows(selections).flatMap(x=>x.rows));}

// Rule changes 2026-12-03 (owner-approved, docs/inventory-contract.md §6.5):
//   need = every recipe contribution on the line · have = usable matched stock in the need's unit · buy = max(0, need − have).
// A line Q never edited by hand (its quantity is still what the recipe math wrote) follows the math; a hand-edited
// or priced line keeps his number. A line the recipe buttons created is zeroed when fully covered and shown under
// "Covered by your pantry" (its need still counts, so a second recipe cannot reuse the same stock); manual lines stay.
// The gross need of a line: every recipe contribution, before any pantry subtraction.
export const recipeLineComponents=line=>combineComponents(Object.values(line.recipeAmounts||{}).flat().map(r=>({...r,name:line.name})));
const lineComponents=recipeLineComponents;
// Ownership: the recipe math may rewrite a line's quantity only if the recipe buttons created the line
// (recipeOrigin) and its quantity is still what the math last wrote. A manual line is never owned (contract
// rule D). Lines from before 2026-12-03 have no recipeOrigin yet: they are adopted once if their quantity still
// equals what the old buttons wrote (recipeRequired), then marked recipeOrigin.
// A line that already carries recipeStock but no recipeOrigin came from a pre-release build of this sprint; it is
// adopted when its quantity is still what the math wrote and its note is the one the recipe buttons write ("For …").
const BUTTON_NOTE=/^For .*\. Recipe measures; choose a suitable retail pack\.$/;
const preRelease=line=>line.recipeStock&&line.recipeOrigin===undefined&&line.quantity===line.recipeStock.buy&&BUTTON_NOTE.test(line.notes||'');
export const ownsRecipeAmount=line=>line.price===null&&(line.recipeStock?(line.recipeOrigin===true||preRelease(line))&&line.quantity===line.recipeStock.buy:line.recipeRequired!==undefined&&line.quantity===line.recipeRequired);
// A recipe-created line the pantry fully covers: kept for its need, shown apart, never bought.
export const coveredLine=line=>line.recipeOrigin===true&&line.amount===0&&!!line.recipeStock;
function stockForLine(s,line,used,date){
 const components=lineComponents(line),need=components.map(ingredientQuantity).join(' + '),have=[],counted=[],flags=[],buy=[];let reduced=false,incomparable=false;
 for(const c of components){
  if(c.amount===null){buy.push(c);continue;}
  const take=takeStock(s,line.name,c.amount,c.unit,used,date),remaining=Math.max(0,Number((c.amount-take.taken).toFixed(8)));
  for(const part of take.counted){have.push(formatQuantity(part.converted,c.unit)+' ('+part.row.name+')');counted.push(part.row.name+' '+formatQuantity(part.amount,part.unit));}
  for(const row of take.incompatible){incomparable=true;flags.push("Can't compare: you have "+formatQuantity(row.amount,row.unit)+' ('+row.name+'), recipe needs '+formatQuantity(c.amount,c.unit)+'. Set a package size.');}
  for(const row of take.unusable)flags.push('Pantry '+row.name+' ('+inventoryStatus(s,row)+') is not counted until it is confirmed.');
  if(take.taken>0)reduced=true;
  if(remaining>1e-9||incomparable&&take.taken===0)buy.push({amount:remaining>1e-9?remaining:c.amount,unit:c.unit});
 }
 const covered=components.length>0&&components.every(c=>c.amount!==null)&&!buy.length;
 return {components,covered,reduced,buy,recipeStock:{need,have:have.join(' + ')||'0',buy:covered?'0 '+components[0].unit:buy.map(ingredientQuantity).join(' + '),flag:[...new Set(flags)].join(' '),counted:counted.join(' · ')}};
}
// Recalculates every recipe-driven line on both lists against today's pantry. Stock is counted once:
// Costco lines first, then Sprouts, each list in the order its lines were added, so the same pound of beef
// never reduces two lines and a line Q already saw covered keeps its stock when a newer recipe arrives.
export function refreshRecipeLines(s,date=phoenixDate(),{frozen=new Set()}={}){
 const used=new Map(),outcome={reduced:[],covered:[],flagged:[]};
 for(const store of ['Costco','Sprouts']){
  const lines=s.lists[store].filter(i=>i.recipeAmounts&&Object.keys(i.recipeAmounts).length&&!i.planner?.generated);
  for(const line of lines){
   const owns=!frozen.has(line)&&ownsRecipeAmount(line),result=stockForLine(s,line,used,date);
   if(owns&&(!line.recipeStock||preRelease(line)))line.recipeOrigin=true;
   line.recipeRequired=result.recipeStock.need;
   if(result.covered)outcome.covered.push(line);else if(result.reduced)outcome.reduced.push(line);
   if(result.recipeStock.flag)outcome.flagged.push(line);
   if(owns){if(result.covered&&line.recipeOrigin){line.amount=0;line.unit=result.components[0].unit;line.quantity=result.recipeStock.buy;line.checked=false;}else if(!result.covered){const row=rowFromComponents(line.name,result.buy);line.amount=row.amount;line.unit=row.unit;line.quantity=row.quantity;}}
   line.recipeStock=result.recipeStock;
  }
 }
 return outcome;
}
export function addRecipeSelection(s,selections,makeId,store=s.store){
 if(!['Costco','Sprouts'].includes(store))throw Error('Choose Costco or Sprouts.');
 const groups=new Map(),result={added:0,existing:0,skipped:0,reduced:0,flagged:0,cookingOnly:0};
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
  const existing=s.lists[store].find(i=>norm(i.name)===norm(group.name));
  const recipeAmounts={...(existing?.recipeAmounts||{}),...group.contributions};
  if(Object.keys(recipeAmounts).length>100)throw Error('Too many recipe requirements for '+group.name+'.');
  const row=combineRows(Object.values(recipeAmounts).flat().map(r=>({...r,name:group.name})))[0];
  plans.push({existing,row,recipeAmounts});
 }
 const target={...s,store},touched=[],created=[],frozen=new Set();
 for(const {existing,row,recipeAmounts}of plans){
  // Decide ownership before the line's provenance changes: a manual line keeps its number (rule D).
  if(existing&&!ownsRecipeAmount(existing))frozen.add(existing);
  const grocery=existing||add(target,{...row,notes:('For '+selections.map(x=>x.recipe.name).join('; ')+'. Recipe measures; choose a suitable retail pack.').slice(0,1000)},makeId());
  if(!existing){grocery.recipeOrigin=true;created.push(grocery);}
  grocery.recipeAmounts=recipeAmounts;grocery.recipeRequired=row.quantity;grocery.checked=false;touched.push(grocery);
 }
 // Then subtract what the pantry already holds, across both lists, counting stock once.
 const outcome=refreshRecipeLines(s,phoenixDate(),{frozen});
 for(const line of touched){
  const covered=outcome.covered.includes(line);
  if(created.includes(line)){if(covered)result.skipped++;else result.added++;}else{result.existing++;if(covered)result.skipped++;}
  if(outcome.reduced.includes(line))result.reduced++;
  if(outcome.flagged.includes(line))result.flagged++;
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
