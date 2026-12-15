// Builds a synthetic backup in the state shape main had on 2026-12-14 (commit eb138df), before the Guided
// Recipe Cards sprint, using only the app's own functions. Every state field is filled: lists, templates,
// catalog, pantry and inventory, recipes (one edited, one added by hand), familyChecklists, meals, trips,
// receipts and receipt batches, budgets, orders, category memory and the planner.
// node tests/fixtures/make-pre-guided-fixture.mjs <repo root at eb138df>
import {writeFile,mkdir} from 'node:fs/promises';
const root=process.argv[2];
const m=await import(root+'/model.js'),rm=await import(root+'/recipe-model.js'),pe=await import(root+'/planner-engine.js'),im=await import(root+'/inventory-model.js'),pi=await import(root+'/planner-integration.js'),fm=await import(root+'/family-model.js');
let n=0;const id=()=>'pre-'+(n++);
const s=m.seed();
m.add(s,{name:'Organic bananas',amount:6,unit:'each',price:.25,notes:'test:true manual Costco line'},id());
s.store='Sprouts';m.add(s,{name:'Lean ground beef',amount:1,unit:'lb',notes:'test:true manual Sprouts line'},id());s.store='Costco';
const chili=s.recipes.find(r=>r.id==='starter-20261009-chili'),carnitas=s.recipes.find(r=>r.id==='aip-20261009-carnitas');
rm.addRecipeIngredients(s,chili,1,id,'Sprouts');rm.addRecipeIngredients(s,carnitas,2,id,'Costco');
// An edited built-in recipe: Q changed the method on his device, so its text no longer matches the source.
const edited=s.recipes.find(r=>r.id==='healthy-20261009-chicken-bowls');
rm.upsertRecipe(s,{name:edited.name,url:edited.url,ingredients:edited.ingredients,notes:edited.notes+'\nAdded on my phone: double the lemon.',baseServings:edited.baseServings,minutes:edited.minutes,kind:edited.kind,protein:edited.protein},edited.id,id);
// A recipe added by hand, with an unnumbered method.
rm.upsertRecipe(s,{name:'Test Weeknight Rice',url:'',ingredients:'Jasmine rice | 2 | cup\nWater | 3 | cup\nSalt | taste | to taste',notes:'test:true\nRinse the rice.\nSimmer covered 15 minutes.\nRest 5 minutes.',baseServings:4,minutes:25,kind:'Side',protein:''},null,id);
rm.scheduleMeal(s,{date:'2026-12-16',recipeId:chili.id,servings:4},id);
m.saveTemplate(s,'Weekly staples',id());
s.budgets.Costco=250;s.budgets.Sprouts=120;
s.orders.Costco=[...s.orders.Costco.slice(1),s.orders.Costco[0]];
s.lists.Costco[0].checked=true;m.finishTrip(s,id(),'2026-12-10T18:00:00.000Z');s.lists.Costco.forEach(i=>{i.checked=false;});
m.mergeReceipts(s,{format:'grocery-receipts',batch:'test-batch-2026-12-08',receipts:[{id:'test-receipt-1',store:'Costco',date:'2026-12-08',subtotal:12.98,total:13.5,rows:[{store:'Costco',date:'2026-12-08',name:'Test eggs',category:'Dairy & eggs',price:6.49,amount:2,discount:0,unit:'each',raw:'TEST EGGS 24CT',sku:'000001',review:false}]}]});
// Family checklists: two recipes partly checked.
fm.setFamilyChecked(s,'family-20261009-1',0,true);fm.setFamilyChecked(s,'family-20261009-1',3,true);fm.setFamilyChecked(s,'family-20261009-2',5,true);
pe.ensurePlanner(s);
im.updateStock(s,{name:'Grass-fed ground beef',amount:.5,unit:'lb',store:'Sprouts',category:'Meat & seafood',eventId:'pre-ev-beef'});
im.updateStock(s,{name:'Eggs',amount:18,unit:'each',store:'Costco',category:'Dairy & eggs',eventId:'pre-ev-eggs'});
im.updateStock(s,{name:'Rice',amount:2,unit:'bag',store:'Costco',category:'Pantry',expiry:'2027-06-01',eventId:'pre-ev-rice'});
im.setAliases(s,im.productFor(s,'Rice').id,['Jasmine rice']);
im.saveEssential(s,{name:'Eggs',unit:'each',minimum:6,target:24,store:'Costco'});
pi.recordPurchase(s,{week:null,store:'Costco',date:'2026-12-11',cents:4567,note:'test:true purchase',id:'pre-purchase'});
s.planner.settings.eaters=3;
// The app recalculates recipe lines on every save (change() in app.js); do the same so this is a real saved snapshot.
im.initializeInventory(s);rm.refreshRecipeLines(s);
m.validate(s);
await mkdir(root+'/tests/fixtures',{recursive:true});
const out=process.argv[3]||root+'/tests/fixtures/backup-2026-12-14-pre-guided-cards.json';
await writeFile(out,JSON.stringify(s,null,1)+'\n');
console.log(out,Object.keys(s).join(','),'recipes',s.recipes.length);
