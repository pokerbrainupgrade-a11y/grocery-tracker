import {add,norm} from './model.js';

export const RECIPE_KINDS=['Breakfast','Dinner','Side','Dessert','Drink','Other'];
const units={cup:['volume',48],cups:['volume',48],tbsp:['volume',3],tsp:['volume',1],lb:['weight',16],lbs:['weight',16],oz:['weight',1],g:['weight',1/28.349523125],kg:['weight',1000/28.349523125]};
const cookingOnly=new Set(['water','filtered water','ice']);
export const formatAmount=n=>String(Number(n.toFixed(4)));

export function parseRecipeIngredients(text){
 if(typeof text!=='string'||text.length>10000||!text.trim())throw Error('Add at least one ingredient.');
 const rows=text.split(/\n|;/).map(x=>x.trim()).filter(Boolean).map(line=>{
  const parts=line.split('|').map(x=>x.trim());
  const leading=parts[0].match(/^(\d+(?:\.\d+)?)\s+(.+)$/);
  const name=parts.length>1?parts[0]:leading?leading[2]:parts[0];
  const amount=parts.length>1?Number(parts[1]):leading?Number(leading[1]):1;
  const unit=parts[2]||'each';
  if(parts.length>3||!name.trim()||name.length>120||!Number.isFinite(amount)||amount<=0||amount>100000||unit.length>30)throw Error('Each ingredient needs a name, a positive amount and a short unit.');
  return {name:name.trim(),amount,unit};
 });
 if(rows.length>100)throw Error('Use no more than 100 ingredient rows.');
 return rows;
}

export function recipeShoppingRows(recipe,multiplier=1){
 if(!Number.isFinite(multiplier)||multiplier<=0||multiplier>10)throw Error('Choose a valid batch size.');
 const groups=new Map();
 for(const row of parseRecipeIngredients(recipe.ingredients)){
  const unit=norm(row.unit),measure=units[unit]||[unit,1],key=norm(row.name),amount=row.amount*multiplier;
  if(amount>100000)throw Error('Ingredient amount is too large.');
  const old=groups.get(key);
  if(old){if(old.dimension!==measure[0])throw Error('Use compatible units for repeated ingredient '+row.name+'.');old.amount+=amount*measure[1]/old.factor;}
  else groups.set(key,{...row,amount,dimension:measure[0],factor:measure[1]});
 }
 return [...groups.values()].map(({dimension,factor,...row})=>{
  if(row.amount>100000)throw Error('Ingredient amount is too large.');
  return row;
 });
}

export function addRecipeIngredients(s,recipe,multiplier,makeId,store=s.store){
 if(!['Costco','Sprouts'].includes(store))throw Error('Choose Costco or Sprouts.');
 // Share grocery collections while keeping the user's selected store unchanged.
 const target={...s,store};
 const rows=recipeShoppingRows(recipe,multiplier),result={added:0,existing:0,skipped:0,cookingOnly:0};
 for(const row of rows){
  if(cookingOnly.has(norm(row.name))){result.cookingOnly++;continue;}
  if(s.pantry.some(p=>norm(p.name)===norm(row.name)&&p.stock==='have')){result.skipped++;continue;}
  const existing=s.lists[store].some(i=>norm(i.name)===norm(row.name));
  add(target,{...row,quantity:formatAmount(row.amount)+' '+row.unit,notes:'For '+recipe.name+'. Recipe measures; choose a suitable retail pack.'},makeId());
  if(existing)result.existing++;else result.added++;
 }
 return result;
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
 const recipe={...(existing||{}),id:existing?.id||makeId(),name,url,ingredients,notes,baseServings,minutes,kind:input.kind};
 if(existing)Object.assign(existing,recipe);else s.recipes.push(recipe);
 return recipe;
}
