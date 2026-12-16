import {productFor,productKey,essentialFor,availableStock,productPackages,usableStock,takeStock} from './inventory-model.js';
import {parseRecipeIngredients,recipeLineComponents,ownsRecipeAmount} from './recipe-model.js';
import {recipeProtein} from './recipe-metadata.js';
import {FAMILY_RECIPES} from './family-recipes.js';
import {plannerDefaults,validDate} from './planner-schema.js';
import {measure,convert,formatAmount,formatQuantity} from './units.js';
export {measure,convert};

export const identity=name=>name.trim().toLowerCase(); // No fuzzy matching, stemming or brand removal.
export const planner=s=>s.planner||plannerDefaults();
// Contract rule B: an absent eater count is initialised to 2, never treated as zero.
export const DEFAULT_EATERS=2;
export function ensurePlanner(s){const p=s.planner||=plannerDefaults();for(const key of ['products','inventoryEvents','demands'])p[key]||=[];p.shopping||={enabled:false,overrides:[]};if(p.settings.eaters==null)p.settings.eaters=DEFAULT_EATERS;return p;}
export const eaterCount=s=>planner(s).settings.eaters??DEFAULT_EATERS;
export function phoenixDate(now=new Date()){
 if(typeof now==='string'&&validDate(now))return now;
 const parts=new Intl.DateTimeFormat('en-US',{timeZone:'America/Phoenix',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date(now));
 return ['year','month','day'].map(k=>parts.find(p=>p.type===k).value).join('-');
}
export function addDays(date,n){if(!validDate(date))throw Error('Choose a valid calendar date.');const d=new Date(date+'T12:00:00Z');d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10);}
export function weekStart(date=phoenixDate()){const d=new Date(date+'T12:00:00Z');return addDays(date,-((d.getUTCDay()+6)%7));}
export function spendingRecords(s){
 const records=new Map((planner(s).inventoryEvents||[]).filter(e=>e.kind==='purchase').map(e=>[e.id,e]));
 for(const r of planner(s).spending)records.set(r.id,r);
 for(const r of s.receipts)if(!records.has('receipt:'+r.id))records.set('receipt:'+r.id,{id:'receipt:'+r.id,date:r.date,store:r.store,cents:Math.round(r.total*100),note:'Imported receipt total',week:null,lines:[]});
 return [...records.values()];
}
export function budget(s,date,estimated=0,incomplete=false){
 const week=weekStart(date),month=date.slice(0,7),records=spendingRecords(s);
 const weeklySpent=records.filter(r=>weekStart(r.date)===week).reduce((n,r)=>n+r.cents,0);
 const monthlySpent=records.filter(r=>r.date.startsWith(month)).reduce((n,r)=>n+r.cents,0);
 const weeklyRemaining=20000-weeklySpent,monthlyRemaining=80000-monthlySpent,allowance=Math.max(0,Math.min(weeklyRemaining,monthlyRemaining));
 const excess=Math.max(0,estimated-Math.min(weeklyRemaining,monthlyRemaining));
 const status=excess>0?'Over budget':incomplete?'Incomplete estimate':estimated>=allowance*.9?'Approaching limit':'Within budget';
 return {weeklySpent,monthlySpent,weeklyRemaining,monthlyRemaining,allowance,estimated,excess,status,weeklyAfter:weeklyRemaining-estimated,monthlyAfter:monthlyRemaining-estimated};
}

export function isProtein(name,category=''){
 return category==='Meat & seafood'||/\b(chicken|beef|pork|lamb|bison|turkey|duck|venison|bacon|sausage|ham|steak|meat|poultry|seafood|fish|salmon|tuna|cod|shrimp|prawn|scallop|halibut|trout|tilapia|crab|lobster|sardine|anchov\w*|mussel|clam|oyster)(?:s|es)?\b/i.test(name);
}
export function categoryFor(name){
 if(isProtein(name))return 'Meat & seafood';
 if(/soap|detergent|towel|trash|cleaner|supply|supplies|tissue/i.test(name))return 'Household';
 if(/frozen/i.test(name))return 'Frozen';
 if(/milk|kefir|yogurt|egg|cheese|butter/i.test(name)&&!/coconut|almond|cocoa/i.test(name))return 'Dairy & eggs';
 if(/beverage|coffee|tea|water|juice|soda/i.test(name))return 'Beverages';
 if(/fresh|organic (?:carrot|onion|apple|lettuce|spinach|broccoli|lime|lemon)|avocado|garlic|fruit/i.test(name))return 'Produce';
 return 'Pantry';
}
export function allRecipes(s){
 const p=planner(s);
 return [...s.recipes,...FAMILY_RECIPES.map(f=>{const m=p.familyMeasures.find(x=>x.id===f.id);return {...f,ingredients:m?.ingredients||'',baseServings:m?.baseServings,collection:'Family',kind:'Other'};})];
}
// Pet food, baby food and home remedies are not household meals: never auto-scheduled (still in the gallery and addable by hand).
const householdMeal=r=>!['Pet','Baby food','Remedy'].includes(r.recipeCategory)&&r.style!=='Home remedy';
export function eligibleRecipes(s){const settings=planner(s).settings,f=settings.filters;return allRecipes(s).filter(r=>householdMeal(r)&&(r.collection==='Family'?f.family:r.collection==='AIP Meals'?f.aip:f.regular)&&(r.collection==='Family'||settings.mealType==='all'||r.kind===settings.mealType));}
// Meal search: every recipe whose name matches, with the reason when the planner can't use it in this slot.
const searchText=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[’']/g,'').replace(/[^a-z0-9]+/g,' ').trim();
export function mealBlocker(s,plan,index,r){
 const {settings}=planner(s),at=plan.meals.findIndex(m=>m.recipeId===r.id);
 if(at===index)return 'Already this meal';
 if(at>=0)return 'Already in this week';
 if(!householdMeal(r))return 'Not a household meal';
 const group=r.collection==='Family'?'family':r.collection==='AIP Meals'?'aip':'regular';
 if(!settings.filters[group])return ({family:'Family',aip:'AIP',regular:'Regular'})[group]+' recipes are turned off in Household & recipe categories';
 if(group!=='family'&&settings.mealType!=='all'&&r.kind!==settings.mealType)return r.kind+' recipe · planner is set to '+settings.mealType+' recipes';
 try{recipeNeeds(s,r,plan.meals[index].servings);}catch{return group==='family'?'Needs planning measures first (Recipe readiness)':'Ingredients need amounts first';}
 return '';
}
export function searchMeals(s,plan,index,query){
 const terms=searchText(query).split(' ').filter(Boolean);if(terms.join('').length<2)return [];
 const all=allRecipes(s).map(r=>({r,name:' '+searchText(r.name)}));
 // Match the start of a word ("ench" is enchiladas, not French toast); fall back to any part of the name.
 let found=all.filter(x=>terms.every(t=>x.name.includes(' '+t)));if(!found.length)found=all.filter(x=>terms.every(t=>x.name.includes(t)));
 return found.map(({r})=>({recipe:r,blocked:mealBlocker(s,plan,index,r)})).sort((a,b)=>Number(!!a.blocked)-Number(!!b.blocked)||a.recipe.name.localeCompare(b.recipe.name));
}
export function recipeNeeds(s,r,servings){
 if(!Number.isInteger(servings)||servings<2||servings>6)throw Error('Choose 2–6 whole servings.');
 if(!r.ingredients)throw Error(r.name+': enter planning measures from the original Family card.');
 if(!r.baseServings)throw Error(r.name+': set the base serving count before planning.');
 return parseRecipeIngredients(r.ingredients).filter(x=>!['water','filtered water','ice'].includes(identity(x.name))).map(row=>{
  const correction=planner(s).measures.find(m=>m.recipeId===r.id&&identity(m.name)===identity(row.name));
  const value=correction||row;
  return {...row,amount:value.amount===null?null:value.amount*servings/r.baseServings,unit:value.unit,source:'meal',recipeId:r.id};
 });
}
export const manualRef=(store,i)=>store+':'+i.id;
export function manualItems(s,plan){return ['Costco','Sprouts'].flatMap(store=>s.lists[store].filter(i=>!i.planner?.generated&&(!plan||plan.manualRefs.includes(manualRef(store,i)))).map(i=>({...i,store})));}
export function collectNeeds(s,plan,{meals=true,nonMeals=true}={}){
 const rows=[],issues=[];
 if(meals&&plan)for(const m of plan.meals.filter(m=>!m.cooked)){
  const r=allRecipes(s).find(r=>r.id===m.recipeId);
  if(!r){issues.push('Recipe unavailable: '+m.recipeId);continue;}
  try{rows.push(...recipeNeeds(s,r,m.servings));}catch(e){issues.push(e.message);}
 }
 if(nonMeals){
  for(const d of planner(s).demands||[]){if(plan?.meals.some(m=>m.recipeId===d.recipeId)&&d.id.startsWith('recipe:'))continue;const r=allRecipes(s).find(r=>r.id===d.recipeId);if(!r){issues.push('Recipe unavailable: '+d.recipeId);continue;}try{rows.push(...parseRecipeIngredients(r.ingredients).filter(x=>!['water','filtered water','ice'].includes(identity(x.name))).map(x=>{const corrected=planner(s).measures.find(m=>m.recipeId===r.id&&identity(m.name)===identity(x.name))||x;return {...corrected,amount:corrected.amount===null?null:corrected.amount*d.multiplier,source:'meal',recipeId:r.id};}));}catch(e){issues.push(e.message);}}
  rows.push(...planner(s).essentials.filter(x=>x.enabled).map(x=>({...x,amount:x.productId?x.target:x.amount,source:x.productId?'target':'essential'})));
  rows.push(...manualItems(s,plan).map(x=>{
   // A line the recipe buttons wrote already has pantry stock subtracted; give the planner its gross need so
   // the same stock is not subtracted twice. One measure is swapped in; an unspecified amount stays a missing
   // quantity and mixed measures stay flagged, exactly as before. Hand-edited and manual lines keep their numbers.
   if(x.recipeAmounts&&ownsRecipeAmount(x)){const c=recipeLineComponents(x);x=c.length===1?{...x,amount:c[0].amount,unit:c[0].unit}:{...x,amount:null,unit:'mixed measures'};}
   const packagePrice=/^(pack|packs|package|packages)$/.test(identity(x.unit))?planner(s).prices.find(p=>identity(p.name)===identity(x.name)&&p.store===x.store):null;
   return {...x,...packagePrice&&x.amount!==null?{amount:x.amount*packagePrice.size,unit:packagePrice.unit}:{},source:'manual',ref:manualRef(x.store,x)};
  }));
 }
 if(nonMeals&&plan)for(const override of plan.overrides||[]){
  if(rows.some(r=>identity(r.name)===identity(override.name)))continue;
  const price=planner(s).prices.find(p=>identity(p.name)===identity(override.name)&&p.store===override.store);
  rows.push({name:override.name,amount:price?override.amount*price.size:null,unit:price?.unit||'pack',source:'manual package override'});
 }
 return {rows,issues};
}
export function estimate(s,rows,date=phoenixDate(),initialIssues=[]){
 const p=planner(s),groups=new Map(),issues=[...initialIssues],warnings=[],lines=[];
 for(const row of rows){const product=productFor(s,row.name),key=identity(product.name),dimension=measure(row.unit)?.[0]||'unknown',groupKey=key+'|'+dimension;let group=groups.get(groupKey);if(!group){group={key,name:product.name,productId:product.id,dimension,rows:[]};groups.set(groupKey,group);}group.rows.push(row);}
 for(const g of groups.values())if([...groups.values()].filter(x=>x.productId===g.productId).length>1)g.key+='|'+g.dimension;
 // Stock is counted once: rows used by one line are not available to the next (matched by rule, see inventory-model.js).
 const used=new Map();
 for(const g of groups.values()){
  const problems=[],rule=p.rules.find(r=>productKey(s,r.name)===g.productId),product=productFor(s,g.name),essential=essentialFor(s,g.name),category=g.rows.find(r=>r.category)?.category||product.category;
  const preference=essential?.store||rule?.store||product.store,protein=isProtein(g.name,category)||rule?.protein,forced=protein?'Sprouts':preference&&preference!=='auto'?preference:null;
  const requirements=new Map(),calculations=[];
  for(const r of g.rows){
   if(r.source==='target'&&r.amount===null){warnings.push('Essential '+g.name+': set a target before replenishing.');continue;}
   const u=measure(r.unit);if(r.amount===null||!Number.isFinite(r.amount)||r.amount<0||!u){problems.push('Missing quantity for '+g.name+' ('+(r.recipeId||r.source)+').');continue;}
   let req=requirements.get(u[0]);if(!req){req={amount:0,meal:0,target:0,minimum:null,manual:0,legacy:0,unit:r.unit,factor:u[1]};requirements.set(u[0],req);}
   const amount=r.amount*u[1]/req.factor;
   if(r.source==='target'){req.target=Math.max(req.target,amount);req.minimum=r.minimum==null?null:r.minimum*u[1]/req.factor;}
   // Contract rule D: separate manual entries are distinct requests and add together.
   else if(r.source==='manual'||r.source==='manual package override')req.manual+=amount;
   else if(r.source==='essential')req.legacy+=amount;
   else req.meal+=amount;
  }
  const stocks=usableStock(s,g.name,date).map(m=>m.row),counted=[];
  if([...groups.values()].some(x=>x.productId===g.productId&&x.dimension!==g.dimension))warnings.push('Incompatible measurement dimensions for '+g.name+'; quantities stay separate.');
  for(const stock of stocks)if(![...requirements.values()].some(req=>convert(1,stock.unit,req.unit,[...productPackages(s,stock.name),...productPackages(s,g.name)])!==null))warnings.push('Pantry '+g.name+': unit '+stock.unit+' ('+stock.name+') cannot cover these requirements. Set a package size.');
  // buy = recipe + legacy weekly + max(stock-target top-up, manual total) - usable owned.
  // A manual entry for a stock-target product is that top-up request, not an extra one.
  const fmt=formatAmount;
  for(const req of requirements.values()){
   const owned=takeStock(s,g.name,Infinity,req.unit,used,date,{commit:false}).taken,replenish=req.minimum!==null&&owned-req.meal<req.minimum,desired=replenish?req.target:0;
   const gross=req.meal+req.legacy+Math.max(desired,req.manual);req.amount=Math.max(0,gross-owned);
   counted.push(...takeStock(s,g.name,Math.min(owned,gross),req.unit,used,date).counted);
   const parts=[];if(req.meal)parts.push(fmt(req.meal)+' recipe');if(req.legacy)parts.push(fmt(req.legacy)+' weekly essential');if(desired)parts.push(fmt(desired)+' stock target');else if(req.minimum!==null)parts.push('stock target met');if(req.manual)parts.push(fmt(req.manual)+' manual'+(desired?' (counts toward target)':''));
   calculations.push(`${parts.join(' + ')||'0'} − ${fmt(owned)} owned = ${fmt(req.amount)} ${req.unit} to buy`);
  }
  const required=[...requirements.values()].filter(r=>r.amount>1e-8);
  const options=[];
  for(const price of p.prices.filter(x=>productKey(s,x.name)===g.productId&&(!forced||x.store===forced))){
   const amounts=required.map(r=>convert(r.amount,r.unit,price.unit,productPackages(s,g.name)));if(amounts.some(a=>a===null))continue;
   const net=amounts.reduce((n,a)=>n+a,0),packages=Math.ceil(net/price.size-1e-9),subtotal=packages*price.cents;
   const taxable=rule?.taxable??['Household','Personal care','Clothing'].includes(category),tax=Math.round(subtotal*(taxable?p.settings.taxPercent:0)/100);
   options.push({store:price.store,price,packages,subtotal,tax,cents:subtotal+tax,purchaseAmount:packages*price.size,unit:price.unit});
  }
  options.sort((a,b)=>a.cents-b.cents||a.store.localeCompare(b.store));
  let option=options[0];
  const override=planner(s).plans.find(p=>p.id===weekStart(date))?.overrides?.find(i=>identity(i.name)===g.key);
  if(option&&override){
   if(override.amount<option.packages)problems.push('Manual package override for '+g.name+' is below the required '+option.packages+' packs. Increase it in Shopping.');
   if(override.amount>option.packages){const subtotal=override.amount*option.price.cents,taxable=rule?.taxable??['Household','Personal care','Clothing'].includes(category);option={...option,packages:override.amount,subtotal,tax:Math.round(subtotal*(taxable?p.settings.taxPercent:0)/100),purchaseAmount:override.amount*option.price.size};option.cents=option.subtotal+option.tax;}
  }
  if(required.length&&!option){problems.push((p.prices.some(x=>productKey(s,x.name)===g.productId)?'No compatible package size / unit at an allowed store for ':'Missing package price for ')+g.name+'.');}
  if(!required.length&&!problems.length&&!override)option={store:option?.store||forced||g.rows.find(r=>r.store)?.store||'Sprouts',price:null,packages:0,subtotal:0,tax:0,cents:0,purchaseAmount:0,unit:requirements.values().next().value?.unit||'each'};
  if(option?.packages>100000)problems.push('More than 100000 packages would be needed for '+g.name+'. Correct the package size or requirement.');
  if(option?.price&&option.price.updated<addDays(date,-90))warnings.push('Stale price: '+g.name+' at '+option.store+' ('+option.price.updated+').');
  const requiredText=required.map(r=>fmt(r.amount)+' '+r.unit).join(' + ')||(problems.length?'Quantity to confirm':'Available at home');
  issues.push(...problems);
  const countedText=counted.length?'Counted: '+counted.map(c=>c.row.name+' '+formatQuantity(c.amount,c.unit)).join(' · '):'';
  lines.push({...g,category,calculation:calculations.join('; '),counted:countedText,net:required,required:requiredText,problems,...(option||{store:forced||'Sprouts',price:null,packages:required.length===1?required[0].amount:0,subtotal:0,tax:0,cents:0,purchaseAmount:required.length===1?required[0].amount:0,unit:required.length===1?required[0].unit:'to confirm'})});
 }
 const complete=!issues.length,stale=lines.some(l=>l.price&&l.price.updated<addDays(date,-90));
 // Contract rule C: unknown prices are never zero. Label totals by evidence.
 const confidence=!complete?'incomplete':stale||lines.some(l=>l.price?.source==='estimated')?'estimated':'confirmed';
 return {lines,issues:[...new Set(issues)],warnings:[...new Set(warnings)],complete,confidence,unpriced:lines.filter(l=>l.problems.length).length,cents:lines.reduce((n,l)=>n+l.cents,0),tax:lines.reduce((n,l)=>n+l.tax,0)};
}
export function estimatePlan(s,plan){const n=collectNeeds(s,plan);return estimate(s,n.rows,plan.tripDate,n.issues);}
export function calendar(plan){
 const eaters=plan.eaters??DEFAULT_EATERS;let assigned=0;const offsets=[0,1,2,4,5],remaining=plan.meals.map(m=>Math.max(0,m.servings-eaters));
 return Array.from({length:7},(_,day)=>{const idx=offsets.indexOf(day);if(idx>=0)return {date:addDays(plan.id,day),type:'cook',meal:idx,portions:plan.meals[idx].servings};
  const source=remaining.findIndex((n,i)=>offsets[i]<day&&day-offsets[i]<=3&&n>=eaters);
  if(source<0||assigned>=(plan.leftoverMeals??2))return {date:addDays(plan.id,day),type:'open'};
  assigned++;remaining[source]-=eaters;return {date:addDays(plan.id,day),type:'leftover',meal:source,portions:eaters};
 });
}
export function seededRandom(seed){let h=2166136261;for(const c of seed)h=Math.imul(h^c.charCodeAt(0),16777619);return ()=>{h+=0x6D2B79F5;let t=Math.imul(h^h>>>15,1|h);t^=t+Math.imul(t^t>>>7,61|t);return ((t^t>>>14)>>>0)/4294967296;};}
export function generateWeek(s,{week=weekStart(),tripDate=week,seed=crypto.randomUUID(),previous=null,swap=null}={}){
 const p=planner(s),eaters=eaterCount(s);
 if(!Number.isInteger(eaters)||eaters<1)throw Error('Choose 2–6 servings per meal.');
 if(eaters>6)throw Error('The household needs more than the maximum six servings per recipe. Reduce the eater count for this plan or change the serving rule.');
 if(weekStart(week)!==week||weekStart(tripDate)!==week)throw Error('The shopping date must be within the Monday–Sunday planning week.');
 const locked=previous?.meals.map((m,i)=>({...m,index:i})).filter(m=>m.locked||m.cooked||swap!==null&&m.index!==swap)||[];
 if(swap!==null&&(previous.meals[swap].locked||previous.meals[swap].cooked))throw Error('Unlock the meal before swapping; prepared meals cannot be replaced.');
 const eligible=eligibleRecipes(s);
 if(locked.some(m=>!eligible.some(r=>r.id===m.recipeId)))throw Error('A locked meal conflicts with the current category filters. Unlock it or restore its category.');
 if(locked.some(m=>m.servings<eaters))throw Error('A locked meal has fewer servings than the eater count. Adjust it before regeneration.');
 const base=Math.max(2,eaters),template={id:week,tripDate,seed,eaters,linked:previous?.linked||false,overrides:structuredClone(previous?.overrides||[]),leftoverMeals:p.settings.leftoverMeals,manualRefs:previous?.manualRefs||manualItems(s).map(i=>manualRef(i.store,i)),meals:[]};
 const non=collectNeeds(s,template,{meals:false}),essential=estimate(s,non.rows,tripDate,non.issues),allowance=budget(s,tripDate).allowance;
 // Rule C: incomplete non-meal needs do not block, but their known cost still counts.
 if(essential.cents>allowance)throw Error('Required non-meal groceries'+(essential.complete?'':' (known prices only)')+' exceed the remaining allowance by $'+((essential.cents-allowance)/100).toFixed(2)+'. Edit their quantities or record corrected prices.');
 const diagnostics=[],candidates=[],standaloneCosts=new Map();
 for(const r of eligible){try{const e=estimate(s,recipeNeeds(s,r,base),tripDate);candidates.push(r);standaloneCosts.set(r.id,e.cents+(e.complete?0:20000));}catch(e){diagnostics.push(e.message);}}
 if(candidates.length<5)throw Error('Only '+candidates.length+' of '+eligible.length+' eligible recipes have planning ingredients; five distinct meals are required. '+[...new Set(diagnostics)].slice(0,4).join(' '));
 const excluded=new Set(locked.map(m=>m.recipeId));if(swap!==null)excluded.add(previous.meals[swap].recipeId);
 const pool=candidates.filter(r=>!excluded.has(r.id)),slots=5-locked.length;
 if(pool.length<slots)throw Error('No distinct replacement is available with these filters and locks. Add prices for another eligible recipe.');
 const random=seededRandom(seed),recent=new Set(p.plans.filter(w=>w.id<week&&w.id>=addDays(week,-28)).flatMap(w=>w.meals.map(m=>m.recipeId)));
 let best=null,bestScore=-Infinity,lowest=Infinity;const combinationIssues=new Set();
 // Bounded reproducible search, with every financial decision made by the same estimator.
 for(let attempt=0;attempt<300;attempt++){
  const choices=pool.map(r=>({r,rank:(attempt===0?standaloneCosts.get(r.id):attempt<30?standaloneCosts.get(r.id)/Math.max(1,allowance)+random()*.4:random()+(recent.has(r.id)?.7:0))})).sort((a,b)=>a.rank-b.rank).slice(0,slots).map(x=>x.r);
  const meals=Array.from({length:5},(_,i)=>{const fixed=locked.find(m=>m.index===i);return fixed?{recipeId:fixed.recipeId,servings:fixed.servings,locked:fixed.locked,cooked:fixed.cooked}:{recipeId:choices.shift().id,servings:base,locked:false,cooked:false};});
  // A known partial total above the allowance is over budget even before missing prices.
  const plan={...template,meals},e=estimatePlan(s,plan);lowest=Math.min(lowest,e.cents);if(!e.complete)e.issues.forEach(i=>combinationIssues.add(i));if(e.cents>allowance)continue;
  // First try full leftover dinners on Wednesday and Saturday. Keep only affordable increments.
  for(const index of [2,4].slice(0,p.settings.leftoverMeals)){const m=meals[index];if(!m.locked&&!m.cooked&&base+eaters<=6){const before=estimatePlan(s,plan);m.servings=base+eaters;const extra=estimatePlan(s,plan);if(extra.cents>allowance||before.complete&&!extra.complete)m.servings=base;}}
  const final=estimatePlan(s,plan),recipes=meals.map(m=>eligible.find(r=>r.id===m.recipeId)),variety=new Set(recipes.map(recipeProtein)).size+new Set(recipes.map(r=>r.style||r.recipeCategory||r.kind)).size*.3;
  const repeat=meals.filter(m=>recent.has(m.recipeId)).length,unchanged=meals.filter((m,i)=>!m.locked&&previous?.meals[i]?.recipeId===m.recipeId).length;
  const overlap=recipes.reduce((n,r)=>n+parseRecipeIngredients(r.ingredients).length,0)-final.lines.length;
  const score=variety*2-repeat*4-unchanged*2+overlap*.07-final.cents/5000+(final.complete?1000:0)+random()*5;
  if(score>bestScore){best=structuredClone(plan);bestScore=score;}
 }
 if(!best)throw Error('No affordable combination found in 300 attempts. Lowest checkout tried (known prices): $'+(lowest/100).toFixed(2)+'; allowance: $'+(allowance/100).toFixed(2)+'. Reduce servings, revise prices / essentials, or widen eligible categories. Locked meals were kept.'+(combinationIssues.size?' Also incomplete: '+[...combinationIssues].slice(0,3).join(' '):''));
 return best;
}
