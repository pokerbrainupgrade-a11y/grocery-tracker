// Builds a backup in today's (main) state shape using only the app's own functions.
import {writeFile,mkdir} from 'node:fs/promises';
const root=process.argv[2];
const m=await import(root+'/model.js'),rm=await import(root+'/recipe-model.js'),pe=await import(root+'/planner-engine.js'),im=await import(root+'/inventory-model.js'),pi=await import(root+'/planner-integration.js');
let n=0;const id=()=>'fx-'+(n++);
const s=m.seed();
// Manual shopping entries on both lists, one with a price and notes.
m.add(s,{name:'Organic bananas',amount:6,unit:'each',price:.25,notes:'Keep Costco'},id());
s.store='Sprouts';m.add(s,{name:'Lean ground beef',amount:1,unit:'lb',notes:'Manual Sprouts line'},id());s.store='Costco';
// Recipe-driven lines with recipeAmounts/recipeRequired on both lists.
const chili=s.recipes.find(r=>r.id.endsWith('chili')),smoothie=s.recipes.find(r=>r.id.endsWith('smoothie'));
rm.addRecipeIngredients(s,chili,1,id,'Sprouts');rm.addRecipeIngredients(s,smoothie,2,id,'Costco');
// Calendar meal and template.
rm.scheduleMeal(s,{date:'2026-12-05',recipeId:chili.id,servings:4},id);
m.saveTemplate(s,'Weekly staples',id());
s.budgets.Costco=250;
// Legacy pantry rows (stock:'have', no inventory fields) from a finished trip.
s.lists.Costco[0].checked=true;m.finishTrip(s,id(),'2026-12-01T18:00:00.000Z');s.lists.Costco.forEach(i=>{i.checked=false;});
// Inventory rows via events, with an alias, an essential target, prices and a purchase.
pe.ensurePlanner(s);
im.updateStock(s,{name:'Grass-fed ground beef',amount:.5,unit:'lb',store:'Sprouts',category:'Meat & seafood',eventId:'fx-ev-beef'});
im.updateStock(s,{name:'Eggs',amount:18,unit:'each',store:'Costco',category:'Dairy & eggs',eventId:'fx-ev-eggs'});
im.updateStock(s,{name:'Rice',amount:2,unit:'bag',store:'Costco',category:'Pantry',expiry:'2027-06-01',eventId:'fx-ev-rice'});
im.updateStock(s,{name:'Spinach',amount:1,unit:'bag',store:'Sprouts',category:'Produce',confirmed:false,eventId:'fx-ev-spinach'});
im.setAliases(s,im.productFor(s,'Rice').id,['White rice','Jasmine rice']);
im.saveEssential(s,{name:'Eggs',unit:'each',minimum:6,target:24,store:'Costco'});
s.planner.prices.push({id:'price:Costco:eggs',name:'Eggs',store:'Costco',size:24,unit:'each',cents:899,updated:'2026-11-20',source:'manual'});
s.planner.essentials.push({id:'fx-ess-coffee',name:'Coffee',amount:1,unit:'lb',enabled:true});
pi.recordPurchase(s,{week:null,store:'Costco',date:'2026-12-02',cents:4567,note:'Fixture purchase',id:'fx-purchase'});
const held=im.parseInventoryBatch('2 cans black beans\nsoap');
im.saveInventoryBatch(s,held);
s.planner.settings.eaters=3;
m.validate(s);
await mkdir(root+'/tests/fixtures',{recursive:true});
await writeFile(root+'/tests/fixtures/backup-2026-12-03-main.json',JSON.stringify(s,null,1)+'\n');
console.log('pantry',s.pantry.map(p=>[p.name,p.amount,p.unit,p.stock,p.inventoryConfirmed]));
console.log('lists',Object.fromEntries(Object.entries(s.lists).map(([k,v])=>[k,v.length])),'products',s.planner.products.length,'events',s.planner.inventoryEvents.length,'recipeAmounts lines',[...s.lists.Costco,...s.lists.Sprouts].filter(i=>i.recipeAmounts).length);
