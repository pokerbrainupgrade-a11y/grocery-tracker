export const PROTEINS=['Chicken','Beef','Pork','Lamb','Turkey','Bison','Seafood','Eggs & dairy','Plant-based','Other'];
export function recipeProtein(recipe){
 if(PROTEINS.includes(recipe.protein))return recipe.protein;
 const text=(recipe.ingredients||'').toLowerCase();
 for(const [protein,pattern]of [['Chicken',/chicken/],['Beef',/beef|steak/],['Pork',/pork|carnitas/],['Lamb',/lamb/],['Turkey',/turkey/],['Bison',/bison/],['Seafood',/salmon|shrimp|fish|sardine|tuna|cod|scallop/],['Eggs & dairy',/egg|yogurt|cheese/]])if(pattern.test(text))return protein;
 return text?'Plant-based':'Other';
}
export function validRecipeMetadata(r){
 return (r.protein===undefined||PROTEINS.includes(r.protein))&&['collection','recipeCategory','style','timeLabel','dietaryLabel'].every(k=>r[k]===undefined||(typeof r[k]==='string'&&r[k].length<=120))&&(r.originalIngredients===undefined||(typeof r.originalIngredients==='string'&&r.originalIngredients.length<=10000));
}
export function matchesRecipe(recipe,{query='',kind='all',protein='all',collection='all'}={}){
 return (!query||(recipe.name+' '+recipe.ingredients).toLowerCase().includes(query.toLowerCase().trim()))&&(kind==='all'||(recipe.kind||'Other')===kind)&&(protein==='all'||recipeProtein(recipe)===protein)&&(collection==='all'||recipe.collection===collection);
}
