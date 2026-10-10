// Optional grocery provenance. Older saved lists need no migration.
export function validRecipeRequirements(item){
 if(item.recipeAmounts===undefined)return item.recipeRequired===undefined;
 const entries=item.recipeAmounts;
 return !!entries&&typeof entries==='object'&&!Array.isArray(entries)&&Object.keys(entries).length<=100&&
  typeof item.recipeRequired==='string'&&item.recipeRequired.length<=40&&
  Object.entries(entries).every(([key,rows])=>/^(recipe|meal):/.test(key)&&key.length<=260&&Array.isArray(rows)&&rows.length>0&&rows.length<=100&&rows.every(r=>r&&(r.amount===null||(typeof r.amount==='number'&&Number.isFinite(r.amount)&&r.amount>0&&r.amount<=100000))&&typeof r.unit==='string'&&r.unit.length<=30));
}
