import {FAMILY_RECIPES} from './family-recipes.js';

// Family recipe content stays immutable; only recipe-scoped checkbox IDs are state.
export function familyRecipe(id){
 const recipe=FAMILY_RECIPES.find(r=>r.id===id);
 if(!recipe)throw Error('Family recipe not found.');
 return recipe;
}
export function validateFamilyChecklists(value){
 if(value===undefined)return;
 if(!value||typeof value!=='object'||Array.isArray(value))throw Error('Invalid family recipe checklists.');
 for(const [id,rows] of Object.entries(value)){
  const recipe=familyRecipe(id);
  if(!Array.isArray(rows)||rows.length>recipe.groceries.length||new Set(rows).size!==rows.length||!rows.every(n=>Number.isInteger(n)&&n>=0&&n<recipe.groceries.length))throw Error('Invalid family grocery checkbox.');
 }
}
export function setFamilyChecked(state,id,index,checked){
 const recipe=familyRecipe(id);
 if(!Number.isInteger(index)||index<0||index>=recipe.groceries.length||typeof checked!=='boolean')throw Error('Invalid family grocery checkbox.');
 validateFamilyChecklists(state.familyChecklists);
 const rows=new Set(state.familyChecklists?.[id]||[]);
 if(checked)rows.add(index);else rows.delete(index);
 state.familyChecklists={...state.familyChecklists,[id]:[...rows].sort((a,b)=>a-b)};
}
