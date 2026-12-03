// Optional grocery provenance. Older saved lists need no migration.
const text=(x,n)=>typeof x==='string'&&x.length<=n;
// Rule changes 2026-12-03: what the recipe buttons counted for this line. Optional; older backups have none.
export function validRecipeStock(x){return x===undefined||!!x&&typeof x==='object'&&!Array.isArray(x)&&text(x.need,120)&&text(x.have,500)&&text(x.buy,120)&&text(x.flag,500)&&text(x.counted,500);}
export function validRecipeRequirements(item){
 if(item.recipeOrigin!==undefined&&typeof item.recipeOrigin!=='boolean')return false;
 if(!validRecipeStock(item.recipeStock))return false;
 if(item.recipeAmounts===undefined)return item.recipeRequired===undefined&&item.recipeStock===undefined&&item.recipeOrigin===undefined;
 const entries=item.recipeAmounts;
 return !!entries&&typeof entries==='object'&&!Array.isArray(entries)&&Object.keys(entries).length<=100&&
  typeof item.recipeRequired==='string'&&item.recipeRequired.length<=40&&
  Object.entries(entries).every(([key,rows])=>/^(recipe|meal):/.test(key)&&key.length<=260&&Array.isArray(rows)&&rows.length>0&&rows.length<=100&&rows.every(r=>r&&(r.amount===null||(typeof r.amount==='number'&&Number.isFinite(r.amount)&&r.amount>0&&r.amount<=100000))&&typeof r.unit==='string'&&r.unit.length<=30));
}
