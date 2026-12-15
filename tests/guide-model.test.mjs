import test from 'node:test';
import assert from 'node:assert/strict';
import {STARTER_RECIPES} from '../starter-recipes.js';
import {HEALTHY_RECIPES} from '../healthy-recipes.js';
import {AIP_RECIPES} from '../aip-recipes.js';
import {FACEBOOK_RECIPES} from '../facebook-recipes.js';
import {FAMILY_RECIPES} from '../family-recipes.js';
import {GUIDES} from '../guides/index.js';
import {guideFor,parseGuide,sourceHash,sourceLines,checklist,resolveStep,readTimers,readTemp,overviewFacts,recipeText,applyChoices,validGuide} from '../guide-model.js';

const REGULAR=[...STARTER_RECIPES,...HEALTHY_RECIPES,...AIP_RECIPES,...FACEBOOK_RECIPES],ALL=[...REGULAR,...FAMILY_RECIPES];
const byId=id=>ALL.find(r=>r.id===id);

// Failure caught: a recipe the card cannot open, or a guide whose steps lack what the card reads.
test('all 125 recipes return a guide of the same shape from the built-in parser',()=>{
 assert.equal(ALL.length,125);
 for(const r of ALL){
  const g=parseGuide(r);
  assert.equal(g.source,sourceHash(r),r.id);assert.ok(g.steps.length>0,r.id+' has steps');assert.ok(Array.isArray(g.equipment)&&Array.isArray(g.before)&&Array.isArray(g.notes),r.id);
  const lines=sourceLines(r);
  for(const s of g.steps){
   assert.match(s.id,/^s\d+$/);assert.ok(s.title.length>0&&s.title.split(' ').length<=5,r.id+' '+s.title);assert.ok(s.text.length>0);
   assert.ok(s.original.every(n=>lines[n-1]!==undefined),r.id+' original line exists');
   for(const t of s.timers)assert.ok(t.min>=30&&t.max>=t.min,r.id+' timer '+t.label);
   assert.equal(typeof resolveStep(r,s,2).plain,'string');
  }
  assert.ok(checklist(r,g,1).length>0,r.id+' checklist');assert.ok(recipeText(r,g).includes(r.name));
 }
});

// Failure caught: the pumpkin pies "FILLING: …" line (unnumbered, between steps 2 and 3) dropped or moved.
test('pumpkin pies: the unnumbered FILLING line between steps 2 and 3 is its own step; COOKIE DOUGH is "Before you start"',()=>{
 const r=byId('starter-20261009-pumpkin-pies'),g=parseGuide(r),lines=sourceLines(r);
 assert.deepEqual(g.steps.map(s=>s.text.slice(0,8)),['Heat ove','Scoop 16','FILLING:','Fill 8 c']);
 assert.equal(g.steps[2].title,'Filling');assert.match(lines[g.steps[2].original[0]-1],/^FILLING:/);
 assert.ok(g.before.some(n=>/^COOKIE DOUGH:/.test(lines[n-1])));assert.ok(g.notes.some(n=>/^Use pasteurized cream cheese/.test(lines[n-1])));
 // Timers and temperature come only from the text.
 assert.deepEqual(g.steps[1].timers.map(t=>[t.min,t.max]),[[660,840]]);assert.deepEqual(g.steps[0].temp,{f:350,for:'oven'});
});

// Failure caught: an invented amount or timer on a Saved Video that states none.
test('an all-unstated recipe shows "Amount not stated" everywhere and gets no invented timer',()=>{
 const r=byId('fb-20261130-cheesy-chicken-patties'),g=guideFor(r);
 // Both the parser-built guide and the hand-written one: no amount, no timer, no number in any step's list.
 for(const guide of [parseGuide(r),g]){
  assert.ok(checklist(r,guide,1).every(row=>row.text==='Amount not stated'&&row.amount===null));
  for(const s of guide.steps){assert.deepEqual(s.timers||[],[]);for(const item of resolveStep(r,s,2).items)assert.ok(!/\d/.test(item.text),item.text);}
 }
 for(const s of parseGuide(r).steps)for(const item of resolveStep(r,s,2).items)assert.equal(item.text,'Amount not stated');
 const facts=overviewFacts(r,g);assert.equal(facts.servingsStated,false,'"Servings not stated; set to 4 as a placeholder" is not a fact');assert.equal(facts.incompleteVideo,true);
 assert.match(recipeText(r,g),/Completeness: ingredients and method; amounts not stated/);
});

// Failure caught: a recipe with no method crashing the card instead of showing the checklists.
test('an empty method gives checklists and no steps',()=>{
 const r={id:'test-empty',name:'Test Empty',ingredients:'Rice | 1 | cup',notes:'',baseServings:2,minutes:0};
 const g=guideFor(r);assert.equal(g.emptyMethod,true);assert.deepEqual(g.steps,[]);assert.equal(checklist(r,g).length,1);assert.equal(overviewFacts(r,g).timeText,'Time not stated');
 const loose=guideFor({...r,notes:'Rinse the rice.\nSimmer covered 15 minutes.\n\nRest.'});assert.deepEqual(loose.steps.map(s=>s.text),['Rinse the rice.','Simmer covered 15 minutes.','Rest.']);assert.deepEqual(loose.steps[1].timers.map(t=>t.min),[900]);
});

// Failure caught: an authored guide used after Q edited the recipe on his device (its steps would no longer match).
test('an authored guide is used only while its source hash matches; an edited recipe falls back with a notice',()=>{
 const r=byId('starter-20261009-carrots'),saved=GUIDES[r.id];
 const authored={source:sourceHash(r),description:'Test guide.',equipment:[],steps:[{id:'a',title:'Do the test',text:'Use {0} of it.',uses:[{row:0,share:.5}],original:[1]}]};
 assert.ok(validGuide(authored,r));
 try{
  GUIDES[r.id]=authored;
  const g=guideFor(r);assert.equal(g.kind,'authored');assert.equal(g.steps.length,1);
  const edited={...r,notes:r.notes+'\nMy change.'},fallback=guideFor(edited);assert.equal(fallback.kind,'parsed');assert.equal(fallback.editedNotice,'Built from your edited version');
 }finally{if(saved)GUIDES[r.id]=saved;else delete GUIDES[r.id];}
});

// Failure caught: Family card text altered, optional "(opt)" lost, or the oven temperature missed.
test('a Family recipe parses from its card text: verbatim lines, (opt) optional, 350° oven, no servings',()=>{
 const cookies=FAMILY_RECIPES.find(r=>r.name==="Quincy Choco Chip Cookies"),g=parseGuide(cookies),rows=checklist(cookies,g,2);
 assert.deepEqual(rows.map(r=>r.original),[...cookies.ingredients]);assert.equal(rows.find(r=>r.original==='1 1/2 C Brown Sugar').text,'3 cup');
 assert.ok(g.steps.some(s=>s.text==='Cream together.'&&s.uses.length===4),'"Cream together." takes the four lines above it');
 const facts=overviewFacts(cookies,g);assert.equal(facts.ovenF,350);assert.equal(facts.servingsStated,false);
 const crust=FAMILY_RECIPES.find(r=>r.name==='Pie Crust'),crustRows=checklist(crust,guideFor(crust));
 assert.equal(crustRows.find(r=>r.original==='2 T Sugar (opt)').optional,true);assert.equal(crustRows.find(r=>/Crisco/.test(r.original)).text,'As written');
});

// Failure caught: a step showing a total as if it were that step's amount, or a scaled sentence not updating.
test('amount rules: one step shows the amount; several steps show "Recipe total"; tokens scale with servings',()=>{
 const r=byId("healthy-20261212-siete-enchiladas"),g=parseGuide(r);
 const sauce=resolveStep(r,g.steps.find(s=>/Pour the remaining sauce/.test(s.text)),1).items.find(i=>/Enchilada Sauce/.test(i.name));assert.equal(sauce.text,'Recipe total: 2 jar (15 oz)');
 const cumin=resolveStep(r,g.steps.find(s=>/cumin/.test(s.text)),1.5).items.find(i=>/cumin/i.test(i.name));assert.equal(cumin.text,'1½ tsp');
 const authored={id:'x',title:'Test',text:'Brown {0} of beef, then {1:total} total.',uses:[{row:0,share:.5},{row:0}],original:[1]};
 assert.equal(resolveStep(r,authored,1.5).plain,'Brown 12 oz of beef, then 24 oz total.');
});

test('timers and temperatures read only what the text says',()=>{
 assert.deepEqual(readTimers('Roast 25–30 minutes.').map(t=>[t.min,t.max]),[[1500,1800]]);
 assert.deepEqual(readTimers('Warm tortillas 10–15 seconds per side.'),[]);
 assert.deepEqual(readTimers('Cook on low for 7–8 hours or high for approximately 4 hours').map(t=>[t.min,t.max]),[[25200,28800],[14400,14400]]);
 assert.deepEqual(readTemp('Heat oven to 425°F.'),{f:425,for:'oven'});assert.deepEqual(readTemp('cook until it reaches 165°F'),{f:165,for:'inside'});
 assert.deepEqual(readTemp('Roast at 200°C (392°F) for 45–60 minutes.'),{f:392,for:'oven'});assert.equal(readTemp('Stir well.'),null);
});

test('variations patch steps, skip steps and hide rows; the first option is the default',()=>{
 const g={steps:[{id:'a',text:'Low'},{id:'b',text:'Broil'}],variations:[{id:'v',label:'Cook',options:[{id:'low',label:'Low'},{id:'high',label:'High',overrides:{steps:{a:{text:'High'}},skip:['b'],hideRows:[2]}}]}]};
 assert.deepEqual(applyChoices(g,{}).steps.map(s=>s.text),['Low','Broil']);
 const high=applyChoices(g,{v:'high'});assert.deepEqual(high.steps.map(s=>s.text),['High']);assert.ok(high.hiddenRows.has(2));
});

// Failure caught: a stored ⅓ (0.333) reading "0.33 cup" on the cooking card, or a real decimal being rounded to a fraction.
test('cooking amounts show thirds stored as 0.333 as kitchen fractions',async()=>{
 const {cookAmount}=await import('../guide-model.js');
 assert.equal(cookAmount(0.333),'⅓');assert.equal(cookAmount(0.666),'⅔');assert.equal(cookAmount(1.333),'1⅓');
 assert.equal(cookAmount(0.3),'0.3');assert.equal(cookAmount(2.5),'2½');
});
