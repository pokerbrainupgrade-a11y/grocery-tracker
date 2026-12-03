// Additive extension: absent planner data is a valid V7/V8 backup.
export const plannerDefaults=()=>({
 settings:{mealType:'Dinner',eaters:2,leftoverMeals:2,essentialsReviewed:false,filters:{regular:true,aip:true,family:false},taxPercent:0},
 products:[],inventoryEvents:[],demands:[],shopping:{enabled:false,overrides:[]},prices:[],essentials:[],rules:[],measures:[],familyMeasures:[],plans:[],spending:[],activeWeek:null
});
import {validPackageSize,MAX_PACKAGE_SIZES,unitWord} from './units.js';
const text=(x,n=250)=>typeof x==='string'&&x.length<=n;
const positive=x=>typeof x==='number'&&Number.isFinite(x)&&x>0&&x<=100000;
const cents=x=>Number.isSafeInteger(x)&&x>=0&&x<=100000000;
export const validDate=x=>typeof x==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(x)&&!Number.isNaN(Date.parse(x))&&new Date(x+'T12:00:00Z').toISOString().slice(0,10)===x;
const store=x=>['Costco','Sprouts'].includes(x);
const named=x=>x&&text(x.id)&&x.id.length>0&&text(x.name,120)&&x.name.trim();
export function validatePlanner(p){
 if(p===undefined)return;
 const fail=()=>{throw Error('Invalid meal planner data. Original data was not replaced.');};
 if(!p||typeof p!=='object'||!p.settings)fail();
 const s=p.settings;
 if(!['Dinner','Breakfast','all'].includes(s.mealType)||typeof s.essentialsReviewed!=='boolean'||!(s.eaters==null||Number.isInteger(s.eaters)&&s.eaters>=1&&s.eaters<=20)||!Number.isInteger(s.leftoverMeals)||s.leftoverMeals<0||s.leftoverMeals>2||!s.filters||!['regular','aip','family'].every(k=>typeof s.filters[k]==='boolean')||typeof s.taxPercent!=='number'||!Number.isFinite(s.taxPercent)||s.taxPercent<0||s.taxPercent>30)fail();
 const rows=(key,check)=>{if(!Array.isArray(p[key])||p[key].length>5000||new Set(p[key].map(x=>x?.id)).size!==p[key].length||!p[key].every(x=>x&&text(x.id)&&x.id.length&&check(x)))fail();};
 rows('prices',x=>named(x)&&store(x.store)&&positive(x.size)&&text(x.unit,30)&&x.unit.trim()&&cents(x.cents)&&validDate(x.updated)&&['manual','estimated','verified'].includes(x.source));
 rows('essentials',x=>named(x)&&text(x.unit,30)&&x.unit.trim()&&typeof x.enabled==='boolean'&&(x.productId?text(x.productId)&&[x.minimum,x.target].every(n=>n===null||typeof n==='number'&&Number.isFinite(n)&&n>=0&&n<=100000)&&(x.minimum===null||x.target===null||x.minimum<=x.target)&&typeof x.everyWeek==='boolean'&&['auto','Costco','Sprouts'].includes(x.store):positive(x.amount)));
 for(const kind of ['products','inventoryEvents','demands'])if(p[kind]!==undefined){if(!Array.isArray(p[kind])||p[kind].length>10000||new Set(p[kind].map(x=>x?.id)).size!==p[kind].length)fail();}
 // packages is optional (older backups have none): each entry is one "1 unit = amount unit" rule with known units.
 if(p.products&&!p.products.every(x=>named(x)&&Array.isArray(x.aliases)&&x.aliases.length<=10&&x.aliases.every(a=>text(a,120)&&a.trim())&&text(x.category,40)&&['auto','Costco','Sprouts'].includes(x.store)&&(x.packages===undefined||Array.isArray(x.packages)&&x.packages.length<=MAX_PACKAGE_SIZES&&x.packages.every(validPackageSize)&&new Set(x.packages.map(k=>unitWord(k.unit))).size===x.packages.length)&&['countsAs','noMatch'].every(k=>x[k]===undefined||Array.isArray(x[k])&&x[k].length<=20&&x[k].every(n=>text(n,120)&&n.trim()))))fail();
 if(p.demands&&!p.demands.every(x=>text(x.id)&&text(x.recipeId)&&Number.isFinite(x.multiplier)&&x.multiplier>0&&x.multiplier<=100))fail();
 if(p.shopping&&(!p.shopping||typeof p.shopping.enabled!=='boolean'||!Array.isArray(p.shopping.overrides)))fail();
 if(p.inventoryEvents&&!p.inventoryEvents.every(e=>e&&text(e.id)&&!!e.id&&['adjustment','purchase','preparation'].includes(e.kind)&&Number.isSafeInteger(e.at)&&e.at>=0&&validDate(e.date)&&Array.isArray(e.lines)&&e.lines.length<=500&&new Set(e.lines.map(l=>l.productId)).size===e.lines.length&&e.lines.every(l=>l&&text(l.productId)&&!!l.productId&&text(l.name,120)&&!!l.name.trim()&&Number.isFinite(l.amount)&&Math.abs(l.amount)<=100000&&['set','delta','remove'].includes(l.mode)&&(l.mode==='delta'||l.amount>=0)&&(l.mode!=='remove'||l.amount===0)&&text(l.unit,30)&&l.unit.trim()&&Array.isArray(l.parents)&&l.parents.length<=10000&&new Set(l.parents).size===l.parents.length&&l.parents.every(id=>text(id)&&!!id&&id!==e.id)&&typeof l.confirmed==='boolean'&&store(l.store)&&text(l.category,40)&&text(l.expiry,10)&&(!l.expiry||validDate(l.expiry)))&&(e.kind!=='purchase'||cents(e.cents)&&store(e.store)&&text(e.note,250)&&(e.week===null||validDate(e.week)))&&(e.kind!=='preparation'||validDate(e.week)&&Number.isInteger(e.mealIndex)&&e.mealIndex>=0&&e.mealIndex<5&&text(e.recipeId))))fail();
 rows('rules',x=>named(x)&&['auto','Costco','Sprouts'].includes(x.store)&&typeof x.taxable==='boolean'&&typeof x.protein==='boolean');
 rows('measures',x=>text(x.recipeId)&&text(x.name,120)&&positive(x.amount)&&text(x.unit,30)&&x.unit.trim());
 rows('familyMeasures',x=>text(x.ingredients,10000)&&Number.isInteger(x.baseServings)&&x.baseServings>0&&x.baseServings<=100);
 rows('plans',x=>(x.overrides===undefined||Array.isArray(x.overrides)&&x.overrides.length<=500&&x.overrides.every(o=>text(o.name,120)&&store(o.store)&&Number.isInteger(o.amount)&&o.amount>0&&o.amount<=100000))&&validDate(x.id)&&new Date(x.id+'T12:00:00Z').getUTCDay()===1&&validDate(x.tripDate)&&x.tripDate>=x.id&&Date.parse(x.tripDate)-Date.parse(x.id)<7*86400000&&text(x.seed,100)&&typeof x.linked==='boolean'&&Array.isArray(x.meals)&&x.meals.length===5&&new Set(x.meals.map(m=>m.recipeId)).size===5&&x.meals.every(m=>text(m.recipeId)&&Number.isInteger(m.servings)&&m.servings>=2&&m.servings<=6&&typeof m.locked==='boolean'&&typeof m.cooked==='boolean')&&Array.isArray(x.manualRefs)&&x.manualRefs.every(r=>text(r))&&(x.eaters===null||Number.isInteger(x.eaters)&&x.eaters>=1&&x.eaters<=6)&&x.meals.every(m=>m.servings>=x.eaters));
 rows('spending',x=>validDate(x.date)&&store(x.store)&&cents(x.cents)&&text(x.note,250)&&(x.week===null||validDate(x.week))&&Array.isArray(x.lines)&&x.lines.every(l=>text(l.name,120)&&positive(l.amount)&&text(l.unit,30)));
 if(p.activeWeek!==null&&!validDate(p.activeWeek))fail();
}
export function validPlannerItem(i){
 for(const key of ['inventoryConfirmed','inventoryManaged','inventoryConflict'])if(i[key]!==undefined&&typeof i[key]!=='boolean')return false;
 if(i.productId!==undefined&&(!text(i.productId)||!i.productId))return false;
 if(i.planner===undefined)return true;
 const p=i.planner;
 return p&&validDate(p.week)&&typeof p.generated==='boolean'&&typeof p.override==='boolean'&&text(p.key,250)&&text(p.required,500)&&text(p.store,20)&&store(p.store)&&typeof p.amount==='number'&&Number.isFinite(p.amount)&&p.amount>=0&&p.amount<=100000&&text(p.unit,30)&&(p.price===null||typeof p.price==='number'&&Number.isFinite(p.price)&&p.price>=0)&&typeof p.incomplete==='boolean';
}
// The original manual item stays intact; this is its consolidated checkout view.
export function checkoutItem(i){return i.planner?{...i,amount:i.planner.amount,unit:i.planner.unit,quantity:i.planner.amount+' '+i.planner.unit,price:i.planner.price}:i;}
