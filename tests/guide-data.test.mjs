import test from 'node:test';
import assert from 'node:assert/strict';
import {STARTER_RECIPES} from '../starter-recipes.js';
import {HEALTHY_RECIPES} from '../healthy-recipes.js';
import {AIP_RECIPES} from '../aip-recipes.js';
import {FACEBOOK_RECIPES} from '../facebook-recipes.js';
import {FAMILY_RECIPES} from '../family-recipes.js';
import {GUIDES} from '../guides/index.js';
import {guideFor,resolveStep,applyChoices,checklist,chosenTime,recipeText} from '../guide-model.js';
import {dataProblems} from './guide-checks.mjs';

// The four data checks of brief §5 Stage 5, run against every hand-written guide on every push.
const ALL=[...STARTER_RECIPES,...HEALTHY_RECIPES,...AIP_RECIPES,...FACEBOOK_RECIPES,...FAMILY_RECIPES];
const byId=id=>ALL.find(r=>r.id===id);

// Failure caught: a hand-written guide that drifted from its recipe, lost an amount, invented a number or skipped a line.
test('every hand-written guide passes the four data checks',()=>{
 assert.ok(Object.keys(GUIDES).length>=3);
 for(const [id,g] of Object.entries(GUIDES)){
  const r=byId(id);assert.ok(r,id+' is a real recipe');
  assert.deepEqual(dataProblems(r,g),[],id);
  assert.equal(guideFor(r).kind,'authored',id+' is used by the card');
 }
});

// Failure caught: a data check that cannot fail. Each deliberate break must be reported.
test('each data check reports a deliberately broken guide',()=>{
 const r=byId('healthy-20261212-siete-enchiladas'),good=GUIDES[r.id],broken=patch=>{const g=structuredClone(good);patch(g);return dataProblems(r,g);};
 assert.match(broken(g=>{g.source='0000';}).join('\n'),/hash/);
 assert.match(broken(g=>{g.steps.find(s=>s.id==='brown').uses[0].share=.5;}).join('\n'),/not placed in full/);
 assert.match(broken(g=>{g.steps.find(s=>s.id==='top').uses[1].words='Some';}).join('\n'),/Enchilada Sauce.*not placed/);
 assert.match(broken(g=>{g.steps.find(s=>s.id==='bake').text='Bake 25 minutes.';}).join('\n'),/25 is not in the source/);
 assert.match(broken(g=>{g.steps.find(s=>s.id==='bake').temp={f:400,for:'oven'};}).join('\n'),/400°F/);
 assert.match(broken(g=>{g.steps.find(s=>s.id==='bake').timers[0].max=1500;}).join('\n'),/does not match its seconds/);
 assert.match(broken(g=>{g.steps=g.steps.filter(s=>s.id!=='finish');}).join('\n'),/line 8 is not covered/);
 assert.equal(broken(g=>{g.steps.find(s=>s.id==='bake').tip='Rest 10 minutes before serving.';}).length,0,'a Kitchen note may carry its own numbers');
});

// Failure caught: the carnitas low/high choice not reaching the step, the timer or the total time (check 7).
test('a variation changes the affected step, its timer and the total time',()=>{
 const r=byId('aip-20261009-carnitas'),g=guideFor(r);
 const low=applyChoices(g,{cook:'low'}).steps.find(s=>s.id==='cook'),high=applyChoices(g,{cook:'high'}).steps.find(s=>s.id==='cook');
 assert.match(low.text,/low for 7–8 hours/);assert.deepEqual(low.timers.map(t=>[t.min,t.max]),[[25200,28800]]);
 assert.match(high.text,/high for about 4 hours/);assert.deepEqual(high.timers.map(t=>[t.min,t.max]),[[14400,14400]]);
 assert.equal(chosenTime(g,{cook:'high'}),'4 hours 15 minutes on high');assert.equal(chosenTime(g,{}),'Approximately 7–8 hours on low');
 assert.match(recipeText(r,g,{choices:{cook:'high'}}),/on high for about 4 hours/);
});

// Failure caught: a serving change that updates the checklist but not the amounts inside sentences (check 8).
test('six servings of the enchiladas scale the checklist and the amounts inside step sentences',()=>{
 const r=byId('healthy-20261212-siete-enchiladas'),g=guideFor(r),m=6/4,step=id=>resolveStep(r,g.steps.find(s=>s.id===id),m).plain;
 assert.equal(checklist(r,g,m).find(x=>/spinach/i.test(x.name)).text,'3 cup');
 assert.equal(step('spinach'),'Stir in 3 cup baby spinach until it wilts. Then stir in ¾ cup of the enchilada sauce.');
 assert.equal(step('brown'),'Add 24 oz Ancestral Blend beef and the garlic. Cook, breaking the meat up as it browns, until it reaches 160°F inside.');
 assert.match(step('warm'),/^Warm 12 almond flour tortillas/);
});

// Failure caught: the Family guide losing the card's own lines or the card-order note.
test('the cookie guide keeps the card lines verbatim and shows the order note',()=>{
 const r=byId('family-20261009-1'),g=guideFor(r);
 assert.deepEqual(checklist(r,g,2).map(x=>x.original),[...r.ingredients]);
 assert.match(g.conflicts[0].text,/Bake 10-12 min\./);
 assert.deepEqual(g.steps.map(s=>s.id).slice(-2),['roll','bake']);
});

// Failure caught: a new guides/*.js file that works online but breaks the app offline (check 20).
test('every guide file is cached for offline use',async()=>{
 const {readdir,readFile}=await import('node:fs/promises');
 const sw=await readFile(new URL('../sw.js',import.meta.url),'utf8');
 for(const f of await readdir(new URL('../guides/',import.meta.url)))if(f.endsWith('.js'))assert.ok(sw.includes("'./guides/"+f+"'"),f+' is in the service worker list');
});

// Failure caught: a recipe falling back to its parser-built guide, by a missing guide or a source edit (check 21).
test('all 124 recipes open with a hand-written guide',()=>{
 assert.equal(ALL.length,124);
 const missing=ALL.filter(r=>guideFor(r).kind!=='authored').map(r=>r.id);
 assert.deepEqual(missing,[]);
});
