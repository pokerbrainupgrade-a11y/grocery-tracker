import {item,CATEGORIES} from './model.js';
import {validDate} from './planner-schema.js';
import {ensurePlanner,planner,identity,categoryFor,isProtein,phoenixDate} from './planner-engine.js';
import {convert,knownUnit,splitAmount,parseAmount,formatQuantity,validPackageSize,MAX_PACKAGE_SIZES,unitWord,measure} from './units.js';
import {parseRecipeIngredients} from './recipe-model.js';
import {coreName} from './match-rules.js';

// Product identities are independent of the store where an item was purchased.
// Identity: exact name or a user-confirmed alias. Covering a recipe need is wider (matchPantry below).
export function productFor(s,name){return planner(s).products?.find(p=>identity(p.name)===identity(name)||p.aliases.some(a=>identity(a)===identity(name)))||{id:'product:'+identity(name),name:name.trim(),aliases:[],category:categoryFor(name),store:'auto'};}
export const productKey=(s,name)=>productFor(s,name).id;
// Package sizes belong to one product and convert only that product's amounts.
export const productPackages=(s,name)=>productFor(s,name).packages||[];
export const convertFor=(s,name,amount,from,to)=>convert(amount,from,to,productPackages(s,name));
export function setPackageSize(s,id,{unit,amount,to}){
 const p=ensurePlanner(s).products.find(p=>p.id===id);if(!p)throw Error('Choose an existing product.');
 const entry={unit:unitWord(unit),amount:Number(amount),to:unitWord(to)};
 if(!entry.unit||!entry.to)throw Error('Enter both units of the package size, such as 1 bag = 25 lb.');
 if(!knownUnit(entry.unit)||!knownUnit(entry.to))throw Error('Use known units in the package size (bag, can, lb, oz, cup…).');
 if(measure(entry.unit)[0]===measure(entry.to)[0])throw Error(entry.unit+' and '+entry.to+' already convert; a package size is not needed.');
 if(!validPackageSize(entry))throw Error('Package size must be a positive amount up to 100000 with known units.');
 const packages=(p.packages||[]).filter(k=>unitWord(k.unit)!==entry.unit);packages.push(entry);
 if(packages.length>MAX_PACKAGE_SIZES)throw Error('Use at most '+MAX_PACKAGE_SIZES+' package sizes per product.');
 p.packages=packages;return entry;
}
// Rule changes 2026-12-03 (owner-approved): which pantry products may cover a recipe ingredient.
// 1 exact name · 2 alias or a "counts as" link Q set · 3 core name (match-rules.js) · 4 a "don't match" pair blocks rule 3.
const linked=(product,other)=>(product.countsAs||[]).some(n=>identity(n)===identity(other.name)||other.aliases.some(a=>identity(a)===identity(n)));
const blocked=(product,other)=>(product.noMatch||[]).some(n=>identity(n)===identity(other.name)||other.aliases.some(a=>identity(a)===identity(n)));
export function matchRule(s,pantryName,needName){
 const product=productFor(s,pantryName),target=productFor(s,needName);
 if(product.id===target.id)return 'exact';
 if(linked(product,target)||linked(target,product))return 'counts as';
 if(blocked(product,target)||blocked(target,product))return null;
 return coreName(product.name)===coreName(target.name)?'core name':null;
}
// Every pantry row that may cover `name`, with the rule that matched it, in pantry order.
export function matchPantry(s,name){return s.pantry.map(row=>({row,rule:matchRule(s,row.name,name)})).filter(m=>m.rule);}
// Only usable stock counts: confirmed, not in conflict, not expired, amount > 0.
export const usableRow=(row,date=phoenixDate())=>!!row.inventoryConfirmed&&!row.inventoryConflict&&row.stock!=='out'&&row.amount>0&&(!row.expiry||validDate(row.expiry)&&row.expiry>=date);
export function usableStock(s,name,date=phoenixDate()){return matchPantry(s,name).filter(m=>usableRow(m.row,date));}
// Takes up to `amount unit` of `name` from the matched usable rows, in pantry order, skipping what earlier
// takes already used (`used`: row id → amount taken in the row's unit). Stock is counted once across callers
// that share the same map. Returns the amount taken in `unit`, the rows counted, and rows whose units cannot
// compare (no package size) so the caller can flag them instead of treating them as zero.
export function takeStock(s,name,amount,unit,used=new Map(),date=phoenixDate(),{commit=true}={}){
 if(!commit)used=new Map(used);let taken=0;const counted=[],incompatible=[],unusable=matchPantry(s,name).filter(m=>!usableRow(m.row,date)).map(m=>m.row);
 for(const {row,rule}of usableStock(s,name,date)){
  const packages=[...productPackages(s,row.name),...productPackages(s,name)],remaining=row.amount-(used.get(row.id)||0);if(remaining<=1e-9)continue;
  const available=convert(remaining,row.unit,unit,packages);if(available===null){incompatible.push(row);continue;}
  const need=Math.max(0,amount-taken);if(need<=1e-9)break;
  const take=Math.min(available,need),inRowUnit=convert(take,unit,row.unit,packages);
  used.set(row.id,(used.get(row.id)||0)+inRowUnit);taken+=take;counted.push({row,rule,amount:inRowUnit,unit:row.unit,converted:take});
 }
 return {taken:Number(taken.toFixed(8)),counted,incompatible,unusable};
}
const cleanNames=(names,label)=>{const clean=[...new Map(names.map(x=>String(x).trim()).filter(Boolean).map(x=>[identity(x),x])).values()];if(clean.length>20||clean.some(x=>x.length>120))throw Error('Use at most 20 '+label+' names of 120 characters.');return clean;};
export function setCountsAs(s,id,names){const p=ensurePlanner(s).products.find(p=>p.id===id);if(!p)throw Error('Choose an existing product.');const clean=cleanNames(names,'counts-as');if(clean.some(n=>identity(n)===identity(p.name)||p.aliases.some(a=>identity(a)===identity(n))))throw Error('A product already counts as itself.');if(clean.length)p.countsAs=clean;else delete p.countsAs;}
export function setNoMatch(s,id,names){const p=ensurePlanner(s).products.find(p=>p.id===id);if(!p)throw Error('Choose an existing product.');const clean=cleanNames(names,'don\'t-match');if(clean.some(n=>identity(n)===identity(p.name)||p.aliases.some(a=>identity(a)===identity(n))))throw Error('A product cannot be blocked from itself.');if(clean.length)p.noMatch=clean;else delete p.noMatch;}
export function removePackageSize(s,id,unit){const p=ensurePlanner(s).products.find(p=>p.id===id);if(!p)throw Error('Choose an existing product.');p.packages=(p.packages||[]).filter(k=>unitWord(k.unit)!==unitWord(unit));if(!p.packages.length)delete p.packages;}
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
 return usableStock(s,name,date).reduce((n,{row})=>n+(convert(row.amount,row.unit,unit,[...productPackages(s,row.name),...productPackages(s,name)])??0),0);
}
export function inventoryStatus(s,row){const e=essentialFor(s,row.name);return row.inventoryConflict?'Needs recount':!row.inventoryConfirmed?'Needs quantity':row.amount===0?'Out of Stock':e?.minimum!=null&&convertFor(s,row.name,row.amount,row.unit,e.unit)!==null&&convertFor(s,row.name,row.amount,row.unit,e.unit)<e.minimum?'Low Stock':'In Stock';}

// Immutable operations are device-local planner data. The existing
// pantry array is the sole materialized stock view. Every count records the prior
// operations it observed. Deltas commute; concurrent recounts cannot hide a change.
export function stockParents(s,productId){return (planner(s).inventoryEvents||[]).filter(e=>e.lines.some(l=>l.productId===productId)).map(e=>e.id).sort();}
function baseline(s,name){
 const p=ensurePlanner(s);p.inventoryEvents||=[];const product=ensureProduct(s,name);
 if(p.inventoryEvents.some(e=>e.lines.some(l=>l.productId===product.id)))return product;
 const old=s.pantry.filter(i=>productKey(s,i.name)===product.id);
 if(old.length){const first=old[0],compatible=old.every(i=>convertFor(s,name,i.amount,i.unit,first.unit)!==null),amount=compatible?old.reduce((n,i)=>n+(i.stock==='out'?0:convertFor(s,name,i.amount,i.unit,first.unit)),0):0;
  p.inventoryEvents.push({id:'baseline:'+product.id,kind:'adjustment',at:0,date:phoenixDate(),lines:[{productId:product.id,name:product.name,unit:first.unit,amount,mode:'set',parents:[],confirmed:compatible&&old.every(i=>i.inventoryConfirmed===true&&i.expiry===first.expiry),store:first.store,category:first.category,expiry:first.expiry||''}]});
 }
 return product;
}
export function stockLine(s,{name,amount,unit,mode='delta',confirmed=true,store='Sprouts',category,expiry=''}){
 if(!name.trim()||name.length>120||!Number.isFinite(amount)||Math.abs(amount)>100000||mode!=='delta'&&amount<0||!unit.trim()||unit.length>30||!['delta','set','remove'].includes(mode))throw Error('Enter a product, a quantity from 0–100000, and a unit.');
 if(!['Costco','Sprouts'].includes(store)||category&&!CATEGORIES.includes(category)||expiry&&!validDate(expiry))throw Error('Choose a valid store, category and expiry date.');
 const product=baseline(s,name);if(category)ensureProduct(s,name,{category});materializeInventory(s);const row=s.pantry.find(i=>productKey(s,i.name)===product.id);
 if(mode==='delta'&&row){if(row.inventoryConflict||!row.inventoryConfirmed||row.expiry&&row.expiry<phoenixDate())throw Error('Recount '+name+' before adjusting or receiving more.');const converted=convertFor(s,name,amount,unit,row.unit);if(converted===null)throw Error('Correct the unit for '+name+' before adding quantities, or set a package size.');amount=converted;unit=row.unit;expiry=row.expiry;}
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
  const packages=planner(s).products?.find(p=>p.id===productId)?.packages||[];
  for(const r of rest){if(r.mode!=='delta')continue;const delta=convert(r.amount,r.unit,unit,packages);if(delta===null)conflict=true;else amount+=delta;}
  if(amount< -1e-8||amount>100000)conflict=true;amount=Math.max(0,Math.min(100000,Number(amount.toFixed(8))));
  const previous=s.pantry.find(i=>i.productId===productId||productKey(s,i.name)===productId);
  s.pantry=s.pantry.filter(i=>i.productId!==productId&&productKey(s,i.name)!==productId);
  if(base?.mode==='remove'&&!rest.length)continue;
  const info=base||latest,row={...item({...previous,name:info.name,amount,unit,quantity:formatQuantity(amount,unit),category:info.category},previous?.id||'stock:'+productId),productId,inventoryManaged:true,inventoryConflict:conflict,inventoryConfirmed:!conflict&&(base?.confirmed??true),updatedAt:latest.at,store:info.store,stock:amount?'have':'out',expiry:info.expiry||''};
  if(inventoryStatus(s,row)==='Low Stock')row.stock='low';s.pantry.push(row);
 }
 for(const e of events.filter(e=>e.kind==='preparation')){const plan=planner(s).plans.find(p=>p.id===e.week);const meal=plan?.meals[e.mealIndex];if(meal&&meal.recipeId===e.recipeId)meal.cooked=true;}
 return s;
}
export function removeStock(s,row){updateStock(s,{...row,amount:0,mode:'remove'});}
export const fraction=parseAmount;
// One typed line: "1/2 bag rice", "1 1/2 bag rice", "half bag rice", "three quarter bag", "18 eggs",
// "1 dozen eggs" (→ 12 each), "1.5 dozen eggs" (→ 18 each). Unknown units are held, never guessed.
export function parseInventoryLine(raw){
 const {amount,rest}=splitAmount(raw),words=rest.split(/\s+/),two=words.slice(0,2).join(' ').toLowerCase(),token=knownUnit(two)?two:words[0].toLowerCase(),known=knownUnit(token);
 const name=known&&!['egg','eggs'].includes(token)?rest.slice(token.length).trim():rest;
 const dozen=known==='dozen'&&amount!==null;
 return {name,amount:dozen?amount*12:amount,unit:dozen?'each':known||'',category:categoryFor(name),designation:'Pantry',store:isProtein(name)?'Sprouts':'auto',issue:amount===null?'Enter a quantity':!known?'Confirm the unit':''};
}
export function parseInventoryBatch(text){return text.split('\n').map(x=>x.trim()).filter(Boolean).map(parseInventoryLine);}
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
