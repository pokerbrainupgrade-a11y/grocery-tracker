import {item,CATEGORIES} from './model.js';
import {validDate} from './planner-schema.js';
import {ensurePlanner,planner,identity,categoryFor,isProtein,convert,phoenixDate} from './planner-engine.js';
import {parseRecipeIngredients} from './recipe-model.js';

// Product identities are independent of the store where an item was purchased.
// Only exact names and user-confirmed aliases match; no fuzzy food substitutions.
export function productFor(s,name){return planner(s).products?.find(p=>identity(p.name)===identity(name)||p.aliases.some(a=>identity(a)===identity(name)))||{id:'product:'+identity(name),name:name.trim(),aliases:[],category:categoryFor(name),store:'auto'};}
export const productKey=(s,name)=>productFor(s,name).id;
export function ensureProduct(s,name,fields={}){
 if(typeof name!=='string'||!name.trim()||name.length>120)throw Error('Enter a product name of 1–120 characters.');
 const p=ensurePlanner(s);p.products||=[];const match=productFor(s,name),old=p.products.find(x=>x.id===match.id);
 const result=old||{...match};Object.assign(result,fields);if(isProtein(result.name,result.category))result.store='Sprouts';
 if(!old)p.products.push(result);return result;
}
export function setAliases(s,id,aliases){
 const p=ensurePlanner(s).products.find(p=>p.id===id);if(!p)throw Error('Choose an existing product.');
 const clean=[...new Map(aliases.map(x=>x.trim()).filter(Boolean).map(x=>[identity(x),x])).values()];
 if(clean.length>10||clean.some(x=>x.length>120))throw Error('Use at most 10 aliases of 120 characters for shared product validation.');
 for(const alias of clean){const other=productFor(s,alias);if(other.id!==id&&(planner(s).products.some(p=>p.id===other.id)||s.pantry.some(i=>productKey(s,i.name)===other.id)||planner(s).inventoryEvents?.some(e=>e.lines.some(l=>l.productId===other.id))))throw Error(alias+' already has a product identity. Keep its stock separate.');}
 p.aliases=clean;
}
export function existingProducts(s,{suggestions=false}={}){
 const names=[...s.catalog,...Object.values(s.lists).flat(),...planner(s).prices,...(suggestions?[]:s.pantry),...(planner(s).products||[])];
 if(!suggestions)for(const r of s.recipes)try{names.push(...parseRecipeIngredients(r.ingredients));}catch{/* Invalid legacy recipes remain editable. */}
 const found=new Map();for(const entry of names){if(['water','filtered water','ice'].includes(identity(entry.name)))continue;const p=productFor(s,entry.name);if(!found.has(p.id))found.set(p.id,{...p,category:entry.category||p.category});}
 return [...found.values()].sort((a,b)=>a.category.localeCompare(b.category)||a.name.localeCompare(b.name));
}
export function essentialFor(s,name){return planner(s).essentials.find(e=>(e.productId||productKey(s,e.name))===productKey(s,name));}
export function saveEssential(s,{name,unit='each',minimum=null,target=null,enabled=true,everyWeek=true,store='auto'}){
 for(const n of [minimum,target])if(n!==null&&(!Number.isFinite(n)||n<0||n>100000))throw Error('Stock targets must be between 0 and 100000.');
 if(target!==null&&minimum!==null&&minimum>target)throw Error('Minimum stock cannot exceed the target.');
 if(!unit.trim())throw Error('Enter the target unit.');
 const p=ensurePlanner(s),product=ensureProduct(s,name,{store}),old=essentialFor(s,name),rule={id:old?.id||product.id,productId:product.id,name:product.name,unit,minimum,target,enabled,everyWeek,store:product.store};
 if(old)Object.assign(old,rule);else p.essentials.push(rule);return rule;
}
export function availableStock(s,name,unit,date=phoenixDate()){
 return s.pantry.filter(i=>productKey(s,i.name)===productKey(s,name)&&i.inventoryConfirmed&&!i.inventoryConflict&&i.stock!=='out'&&(!i.expiry||validDate(i.expiry)&&i.expiry>=date)).reduce((n,i)=>n+(convert(i.amount,i.unit,unit)??0),0);
}
export function inventoryStatus(s,row){const e=essentialFor(s,row.name);return row.inventoryConflict?'Needs recount':!row.inventoryConfirmed?'Needs quantity':row.amount===0?'Out of Stock':e?.minimum!=null&&convert(row.amount,row.unit,e.unit)!==null&&convert(row.amount,row.unit,e.unit)<e.minimum?'Low Stock':'In Stock';}

// Immutable operations are device-local planner data. The existing
// pantry array is the sole materialized stock view. Every count records the prior
// operations it observed. Deltas commute; concurrent recounts cannot hide a change.
export function stockParents(s,productId){return (planner(s).inventoryEvents||[]).filter(e=>e.lines.some(l=>l.productId===productId)).map(e=>e.id).sort();}
function baseline(s,name){
 const p=ensurePlanner(s);p.inventoryEvents||=[];const product=ensureProduct(s,name);
 if(p.inventoryEvents.some(e=>e.lines.some(l=>l.productId===product.id)))return product;
 const old=s.pantry.filter(i=>productKey(s,i.name)===product.id);
 if(old.length){const first=old[0],compatible=old.every(i=>convert(i.amount,i.unit,first.unit)!==null),amount=compatible?old.reduce((n,i)=>n+(i.stock==='out'?0:convert(i.amount,i.unit,first.unit)),0):0;
  p.inventoryEvents.push({id:'baseline:'+product.id,kind:'adjustment',at:0,date:phoenixDate(),lines:[{productId:product.id,name:product.name,unit:first.unit,amount,mode:'set',parents:[],confirmed:compatible&&old.every(i=>i.inventoryConfirmed===true&&i.expiry===first.expiry),store:first.store,category:first.category,expiry:first.expiry||''}]});
 }
 return product;
}
export function stockLine(s,{name,amount,unit,mode='delta',confirmed=true,store='Sprouts',category,expiry=''}){
 if(!name.trim()||name.length>120||!Number.isFinite(amount)||Math.abs(amount)>100000||mode!=='delta'&&amount<0||!unit.trim()||unit.length>30||!['delta','set','remove'].includes(mode))throw Error('Enter a product, a quantity from 0–100000, and a unit.');
 if(!['Costco','Sprouts'].includes(store)||category&&!CATEGORIES.includes(category)||expiry&&!validDate(expiry))throw Error('Choose a valid store, category and expiry date.');
 const product=baseline(s,name);if(category)ensureProduct(s,name,{category});materializeInventory(s);const row=s.pantry.find(i=>productKey(s,i.name)===product.id);
 if(mode==='delta'&&row){if(row.inventoryConflict||!row.inventoryConfirmed||row.expiry&&row.expiry<phoenixDate())throw Error('Recount '+name+' before adjusting or receiving more.');const converted=convert(amount,unit,row.unit);if(converted===null)throw Error('Correct the unit for '+name+' before adding quantities.');amount=converted;unit=row.unit;expiry=row.expiry;}
 return {productId:product.id,name:product.name,amount,unit,mode,confirmed,parents:stockParents(s,product.id),store:isProtein(product.name,category||product.category)?'Sprouts':store,category:category||product.category,expiry};
}
export function appendStockEvent(s,event){
 const p=ensurePlanner(s);p.inventoryEvents||=[];
 if(p.inventoryEvents.some(e=>e.id===event.id))throw Error('This inventory operation is already recorded.');
 if(new Set(event.lines.map(l=>l.productId)).size!==event.lines.length)throw Error('Combine duplicate product quantities before confirmation.');
 p.inventoryEvents.push(structuredClone(event));materializeInventory(s);
}
export function updateStock(s,{id,name,amount,unit,confirmed=true,store='Sprouts',category,expiry='',mode='set',eventId=crypto.randomUUID()}){
 const draft=structuredClone(s);
 if((planner(s).inventoryEvents||[]).some(e=>e.id===eventId))throw Error('This inventory operation is already recorded.');
 const old=s.pantry.find(i=>i.id===id);if(old&&productKey(s,old.name)!==productKey(s,name))throw Error('Use an alias or a separate product when changing an item identity.');
 const line=stockLine(draft,{name,amount,unit,confirmed,store,category,expiry,mode});
 const total=mode==='delta'?(draft.pantry.find(i=>productKey(draft,i.name)===line.productId)?.amount||0)+line.amount:amount;
 if(total<0||total>100000)throw Error('Inventory must stay between 0 and 100000.');
 appendStockEvent(draft,{id:eventId,kind:'adjustment',at:Date.now(),date:phoenixDate(),lines:[line]});
 const p=ensurePlanner(s);p.products=draft.planner.products;p.inventoryEvents=draft.planner.inventoryEvents;s.pantry=draft.pantry;
}
export function materializeInventory(s){
 const events=planner(s).inventoryEvents||[],groups=new Map();
 for(const e of events)for(const line of e.lines){const rows=groups.get(line.productId)||[];rows.push({...line,id:e.id,at:e.at});groups.set(line.productId,rows);}
 for(const [productId,rows]of groups){
  const sets=rows.filter(r=>r.mode!=='delta').sort((a,b)=>b.parents.length-a.parents.length||b.id.localeCompare(a.id)),base=sets[0];
  const rest=rows.filter(r=>r.id!==base?.id&&!base?.parents.includes(r.id));
  let conflict=!!base&&rest.some(r=>!r.parents.includes(base.id)||r.mode!=='delta');
  const latest=[...rows].sort((a,b)=>b.at-a.at||b.id.localeCompare(a.id))[0],unit=base?.unit||latest.unit;
  let amount=base?.amount||0;
  for(const r of rest){if(r.mode!=='delta')continue;const delta=convert(r.amount,r.unit,unit);if(delta===null)conflict=true;else amount+=delta;}
  if(amount< -1e-8||amount>100000)conflict=true;amount=Math.max(0,Math.min(100000,Number(amount.toFixed(8))));
  const previous=s.pantry.find(i=>i.productId===productId||productKey(s,i.name)===productId);
  s.pantry=s.pantry.filter(i=>i.productId!==productId&&productKey(s,i.name)!==productId);
  if(base?.mode==='remove'&&!rest.length)continue;
  const info=base||latest,row={...item({...previous,name:info.name,amount,unit,quantity:amount+' '+unit,category:info.category},previous?.id||'stock:'+productId),productId,inventoryManaged:true,inventoryConflict:conflict,inventoryConfirmed:!conflict&&(base?.confirmed??true),updatedAt:latest.at,store:info.store,stock:amount?'have':'out',expiry:info.expiry||''};
  if(inventoryStatus(s,row)==='Low Stock')row.stock='low';s.pantry.push(row);
 }
 for(const e of events.filter(e=>e.kind==='preparation')){const plan=planner(s).plans.find(p=>p.id===e.week);const meal=plan?.meals[e.mealIndex];if(meal&&meal.recipeId===e.recipeId)meal.cooked=true;}
 return s;
}
export function removeStock(s,row){updateStock(s,{...row,amount:0,mode:'remove'});}
export function fraction(text){const t=text.trim();if(/^\d+(?:\.\d+)?$/.test(t))return Number(t);const m=t.match(/^(?:(\d+)\s+)?(\d+)\/(\d+)$/);return m&&Number(m[3])?Number(m[1]||0)+Number(m[2])/Number(m[3]):null;}
const quickUnits={eggs:'each',egg:'each',each:'each',count:'each',g:'g',grams:'g',kg:'kg',oz:'oz',lb:'lb',lbs:'lb',pounds:'lb',pound:'lb',cup:'cup',cups:'cup',gallon:'gallon',gallons:'gallon',liter:'l',liters:'l',ml:'ml',l:'l',can:'can',cans:'can',bag:'bag',bags:'bag',bottle:'bottle',bottles:'bottle',container:'container',containers:'container',case:'case',cases:'case',package:'pack',packages:'pack',pack:'pack',packs:'pack',roll:'roll',rolls:'roll',tsp:'tsp',tbsp:'tbsp'};
export function parseInventoryBatch(text){
 return text.split('\n').map(x=>x.trim()).filter(Boolean).map(raw=>{
  const m=raw.match(/^(\d+\s+\d+\/\d+|\d+\/\d+|\d+(?:\.\d+)?)\s+(.+)$/),amount=m?fraction(m[1]):null,tail=m?m[2]:raw,token=tail.split(/\s+/)[0].toLowerCase(),known=quickUnits[token];
  const name=known&&!['egg','eggs'].includes(token)?tail.slice(token.length).trim():tail;
  return {name,amount,unit:known||'',category:categoryFor(name),designation:'Pantry',store:isProtein(name)?'Sprouts':'auto',issue:amount===null?'Enter a quantity':!known?'Confirm the unit':''};
 });
}
export function saveInventoryBatch(s,rows){
 let saved=0;const pending=[];
 for(const row of rows){if(!row.name.trim()||row.amount===null||!Number.isFinite(row.amount)||row.amount<0||!row.unit.trim()){pending.push(row);continue;}
  const draft=structuredClone(s);
  try{const product=ensureProduct(draft,row.name,{category:row.category,store:row.store});
   if(row.designation==='Essentials')saveEssential(draft,{name:product.name,unit:row.unit,target:row.amount,minimum:row.amount,store:row.store});
   else updateStock(draft,{...row,name:product.name,store:product.store==='auto'?'Sprouts':product.store});
   s.planner=draft.planner;s.pantry=draft.pantry;saved++;
  }catch(e){pending.push({...row,issue:e.message});}
 }
 return {saved,pending};
}

export function initializeInventory(s){
 ensurePlanner(s);
 for(const row of [...s.pantry])baseline(s,row.name);
 materializeInventory(s);
}
export function reorderNeeds(s,date=phoenixDate()){
 return planner(s).essentials.filter(e=>e.enabled&&e.productId&&e.minimum!==null&&e.target!==null).map(e=>{
  const owned=availableStock(s,e.name,e.unit,date);
  return {...e,owned,amount:owned<e.minimum?Math.max(0,e.target-owned):0};
 }).filter(e=>e.amount>0);
}
// Products and immutable events sync as independent household records.
export const hasLocalInventory=s=>!!(s.planner?.products?.length||s.planner?.inventoryEvents?.length||s.pantry.some(p=>p.inventoryManaged));
export const inventorySession=controller=>controller;
