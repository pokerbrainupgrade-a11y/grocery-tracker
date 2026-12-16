import {item} from './model.js';
import {productKey,productFor,stockLine,appendStockEvent,updateStock,takeStock,convertFor} from './inventory-model.js';
import {validDate} from './planner-schema.js';
import {planner,ensurePlanner,mealBlocker,identity,estimatePlan,manualItems,manualRef,recipeNeeds,allRecipes,phoenixDate,weekStart,spendingRecords} from './planner-engine.js';

export function savePlan(s,plan){
 const p=ensurePlanner(s),index=p.plans.findIndex(x=>x.id===plan.id);
 if(index<0)p.plans.push(plan);else p.plans[index]=plan;
 if(plan.linked){p.activeWeek=plan.id;refreshGroceries(s);}
}
// Put one chosen recipe in one slot. Servings and the other four meals stay as they are.
export function replaceMeal(s,week,index,recipeId){
 const plan=planner(s).plans.find(x=>x.id===week),meal=plan?.meals[index];if(!meal)throw Error('Generate the week first.');
 if(meal.locked||meal.cooked)throw Error('Unlock the meal before replacing it; prepared meals cannot be replaced.');
 const r=allRecipes(s).find(r=>r.id===recipeId);if(!r)throw Error('Recipe is unavailable.');
 const blocked=mealBlocker(s,plan,index,r);if(blocked)throw Error(r.name+': '+blocked+'.');
 const next=structuredClone(plan);next.meals[index]={recipeId,servings:meal.servings,locked:false,cooked:false};savePlan(s,next);
}
export function linkPlan(s,week){
 const p=ensurePlanner(s),plan=p.plans.find(x=>x.id===week);if(!plan)throw Error('Generate the week first.');
 plan.manualRefs=[...new Set([...plan.manualRefs,...manualItems(s).map(i=>manualRef(i.store,i))])];
 plan.linked=true;p.activeWeek=week;refreshGroceries(s);
}
// All original manual fields remain intact. Planner checkout metadata supplies the
// combined package count and can be removed without losing the user's entry.
export function refreshGroceries(s){
 const p=s.planner,plan=p?.plans.find(x=>x.id===p.activeWeek);if(!plan?.linked)return;
 const e=estimatePlan(s,plan),old=['Costco','Sprouts'].flatMap(store=>s.lists[store].map(i=>({i,store})));
 for(const store of ['Costco','Sprouts'])s.lists[store]=s.lists[store].filter(i=>!i.planner?.generated);
 for(const {i}of old)if(i.planner&&!i.planner.generated)delete i.planner;
 for(const line of e.lines){
  const matches=old.filter(({i,store})=>!i.planner?.generated&&line.rows.some(r=>r.source==='manual'&&r.ref===manualRef(store,i)));
  const prior=old.find(({i})=>i.planner?.generated&&i.planner.week===plan.id&&i.planner.key===line.key)?.i;
  if(!line.packages&&!line.problems.length&&!matches.length)continue;
  const destination=matches.find(m=>m.store===line.store);
  const master=destination?.i||prior||item({name:line.name,category:line.category,amount:Math.max(1,line.packages),unit:'pack'},'wp:'+plan.id+':'+line.key);
  const from=destination?.store;
  if(!from&&!s.lists[line.store].includes(master))s.lists[line.store].push(master);
  const generated=!destination;
  const metadata={week:plan.id,generated,override:!!plan.overrides?.some(o=>identity(o.name)===line.key),key:line.key,store:line.store,amount:line.packages,unit:line.price?'pack':line.unit,price:line.problems.length?null:line.packages?line.cents/100/line.packages:0,required:(line.required+' · '+line.calculation).slice(0,500),incomplete:!!line.problems.length};
  if(master.planner&&(master.planner.amount!==metadata.amount||master.planner.store!==metadata.store))master.checked=false;
  if(generated){master.amount=plan.overrides?.find(o=>identity(o.name)===line.key)?.amount??Math.max(1,line.packages);master.unit=line.price?'pack':line.unit;master.price=line.price?line.price.cents/100:null;master.quantity=master.amount+' '+master.unit;}
  master.planner=metadata;
  for(const {i}of matches.filter(m=>m.i!==master))i.planner={...metadata,generated:false,override:false,amount:0,price:0,required:'Included in the combined purchase at '+line.store};
 }
}
// A planner row and the hand-added rows merged into it are one purchase: they check and uncheck together.
export function setPickedUp(s,row,checked){
 row.checked=checked;
 if(row.planner)for(const i of ['Costco','Sprouts'].flatMap(store=>s.lists[store]))if(i.planner?.week===row.planner.week&&i.planner.key===row.planner.key)i.checked=checked;
}
export function synchronizeReceipts(s){
 if(!s.planner)return;
 for(const record of spendingRecords(s))if(!s.planner.spending.some(r=>r.id===record.id))s.planner.spending.push(record);
}
export const updateInventory=updateStock;
function commitInventory(s,draft){
 const p=ensurePlanner(s);
 p.products=draft.planner.products;p.inventoryEvents=draft.planner.inventoryEvents;s.pantry=draft.pantry;
}
export function recordPurchase(s,{week,store,date=phoenixDate(),cents,note='',id=crypto.randomUUID(),receive=false}){
 if(!Number.isSafeInteger(cents)||cents<0||cents>100000000||!validDate(date)||!['Costco','Sprouts'].includes(store)||typeof note!=='string'||note.length>250||!id||id.length>250)throw Error('Enter a valid purchase date, store and actual full receipt total, including tax.');
 if(spendingRecords(s).some(r=>r.id===id)||(planner(s).inventoryEvents||[]).some(e=>e.id===id))throw Error('This purchase is already recorded.');
 const draft=structuredClone(s),p=ensurePlanner(draft),plan=p.plans.find(x=>x.id===week),lines=[],selectedIds=[];
 if(receive){
  if(plan&&p.activeWeek!==week)throw Error('Link this week to Shopping before receiving purchases.');
  const e=plan?estimatePlan(draft,plan):null,selected=draft.lists[store].filter(i=>i.checked&&(!i.planner||i.planner.week===week&&i.planner.amount>0));
  if(!selected.length)throw Error('Check the purchased items in Shopping first, or save a spending-only record.');
  for(const i of selected){
   if(!i.planner){
    const pack=/^(packs?|packages?)$/.test(identity(i.unit)),price=pack?p.prices.find(x=>productKey(draft,x.name)===productKey(draft,i.name)&&x.store===store):null;
    if(pack&&!price)throw Error('Confirm the package size for '+i.name+' before receiving it.');
    lines.push(stockLine(draft,{name:i.name,amount:i.amount*(price?.size||1),unit:price?.unit||i.unit,store,category:i.category}));selectedIds.push(i.id);continue;
   }
   const l=e?.lines.find(l=>l.key===i.planner.key);
   if(!l||l.problems.length||!l.price)throw Error('Correct the package quantity and price for '+i.name+' before adding it to inventory.');
   lines.push(stockLine(draft,{name:l.name,amount:l.purchaseAmount,unit:l.unit,store,category:l.category}));selectedIds.push(i.id);
  }
 }
 // Repeated manual rows are additive; one event line records each product.
 const combined=new Map();for(const line of lines){const old=combined.get(line.productId);if(old){const amount=convertFor(draft,line.name,line.amount,line.unit,old.unit);if(amount===null)throw Error('Correct incompatible purchase units for '+line.name+'.');old.amount+=amount;}else combined.set(line.productId,{...line});}
 for(const line of combined.values()){const total=(draft.pantry.find(i=>productKey(draft,i.name)===line.productId)?.amount||0)+line.amount;if(total>100000)throw Error('Inventory cannot exceed 100000.');}
 const event={id,kind:'purchase',at:Date.now(),date,store,cents,note,week:plan?.id||null,lines:[...combined.values()]};
 appendStockEvent(draft,event);
 const spending={id,date,store,cents,note,week:plan?.id||null,lines:lines.map(({name,amount,unit})=>({name,amount,unit}))};
 commitInventory(s,draft);ensurePlanner(s).spending.push(spending);
 const savedPlan=planner(s).plans.find(x=>x.id===week);
 if(savedPlan?.overrides)savedPlan.overrides=savedPlan.overrides.filter(o=>!lines.some(l=>l.productId===productKey(s,o.name)));
 // The trip is over: rows with nothing to receive (to-taste items, merged copies) clear with it.
 for(const i of s.lists[store])if(selectedIds.includes(i.id)||receive&&i.checked&&i.planner?.week===week&&i.planner.amount===0)setPickedUp(s,i,false);
 refreshGroceries(s);
}
export function prepareMeal(s,week,index){
 const plan=planner(s).plans.find(p=>p.id===week),meal=plan?.meals[index],id='prep:'+week+':'+index;
 if(!meal||meal.cooked||(planner(s).inventoryEvents||[]).some(e=>e.id===id))throw Error('Meal is unavailable or already prepared.');
 const r=allRecipes(s).find(r=>r.id===meal.recipeId);if(!r)throw Error('Recipe is unavailable.');
 const rows=recipeNeeds(s,r,meal.servings),draft=structuredClone(s),quantities=new Map();
 for(const row of rows){
  if(row.amount===null)throw Error('Correct unspecified recipe quantities before preparing.');
  const productId=productKey(draft,row.name),old=quantities.get(productId);
  if(old){const qty=convertFor(draft,row.name,row.amount,row.unit,old.unit);if(qty===null)throw Error('Correct incompatible units for '+row.name+' before preparing.');old.amount+=qty;}
  else quantities.set(productId,{...row});
 }
 // Deduct from the pantry rows that cover each ingredient (matched by rule), counting each row once.
 const used=new Map(),deductions=new Map();
 for(const row of quantities.values()){
  const take=takeStock(draft,row.name,row.amount,row.unit,used);
  if(take.taken+1e-8<row.amount)throw Error('Confirm enough '+row.name+' in Pantry before marking this meal prepared.');
  for(const part of take.counted){const old=deductions.get(part.row.productId);if(old)old.amount+=part.amount;else deductions.set(part.row.productId,{name:part.row.name,amount:part.amount,unit:part.unit});}
 }
 const lines=[...deductions.values()].map(d=>stockLine(draft,{name:d.name,amount:-d.amount,unit:d.unit,category:productFor(draft,d.name).category}));
 appendStockEvent(draft,{id,kind:'preparation',at:Date.now(),date:phoenixDate(),week,mealIndex:index,recipeId:meal.recipeId,lines});
 commitInventory(s,draft);meal.cooked=true;refreshGroceries(s);
}
export function groceryEdited(s,i,before=null){
 if(!i.planner?.generated)return;
 if(identity(productFor(s,i.name).name)!==i.planner.key.split('|')[0])throw Error('Keep the planned ingredient identity. Add a separate manual item for a different product.');
 if(i.unit!=='pack'||!Number.isInteger(i.amount))throw Error('Planner quantities must be whole packs. Edit package sizes in Meal Planner → Prices.');
 const quantityChanged=!before||before.amount!==i.amount||before.unit!==i.unit;
 if(quantityChanged)i.planner.override=true;
 const plan=ensurePlanner(s).plans.find(p=>p.id===i.planner.week);if(plan&&quantityChanged){plan.overrides||=[];const entry={name:i.name,store:i.planner.store,amount:i.amount},old=plan.overrides.find(o=>identity(o.name)===identity(i.name));if(old)Object.assign(old,entry);else plan.overrides.push(entry);}
 const price=ensurePlanner(s).prices.find(p=>productKey(s,p.name)===productKey(s,i.name)&&p.store===i.planner.store);
 if(price&&i.price!==null&&Math.round(i.price*100)!==price.cents){price.cents=Math.round(i.price*100);price.source='manual';price.updated=phoenixDate();}
 if(price&&i.price===null&&before?.price!==null)s.planner.prices=s.planner.prices.filter(p=>p.id!==price.id);
}
