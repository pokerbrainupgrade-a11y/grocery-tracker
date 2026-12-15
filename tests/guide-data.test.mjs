import test from 'node:test';
import assert from 'node:assert/strict';
import {STARTER_RECIPES} from '../starter-recipes.js';
import {HEALTHY_RECIPES} from '../healthy-recipes.js';
import {AIP_RECIPES} from '../aip-recipes.js';
import {FACEBOOK_RECIPES} from '../facebook-recipes.js';
import {FAMILY_RECIPES} from '../family-recipes.js';
import {GUIDES} from '../guides/index.js';
import {guideFor,parseGuide,sourceHash,sourceLines,sourceText,ingredientRows,validGuide,readTimers,isFamily,resolveStep,applyChoices,checklist,chosenTime,recipeText} from '../guide-model.js';

// The four data checks of brief §5 Stage 5, run against every hand-written guide on every push.
const ALL=[...STARTER_RECIPES,...HEALTHY_RECIPES,...AIP_RECIPES,...FACEBOOK_RECIPES,...FAMILY_RECIPES];
const byId=id=>ALL.find(r=>r.id===id);

// Every number written in the source record, as values: "1 1/2" → 1.5, "1/2" → 0.5, "9x13" → 9 and 13.
function sourceNumbers(recipe){
 const text=sourceText(recipe)+'\n'+recipe.name+'\n'+(recipe.timeLabel||'')+'\n'+(recipe.minutes||'')+'\n'+(recipe.baseServings||''),values=new Set();
 for(const m of text.matchAll(/(\d+)\s+(\d+)\/(\d+)|(\d+)\/(\d+)|(\d+(?:\.\d+)?)/g)){
  if(m[1])values.add(+m[1]+ +m[2]/+m[3]),values.add(+m[1]);else if(m[4])values.add(+m[4]/+m[5]);else values.add(+m[6]);
 }
 for(const ch of text.match(/[½⅓⅔¼¾]/g)||[])values.add({'½':.5,'⅓':1/3,'⅔':2/3,'¼':.25,'¾':.75}[ch]);
 return values;
}
// Numbers a reader sees in a piece of guide text, after amount tokens are removed.
const numbersIn=text=>[...String(text).replace(/\{\d+(?::total)?\}/g,'').matchAll(/(\d+)\s+(\d+)\/(\d+)|(\d+)\/(\d+)|(\d+(?:\.\d+)?)/g)].map(m=>m[1]?+m[1]+ +m[2]/+m[3]:m[4]?+m[4]/+m[5]:+m[6]);
const near=(a,b)=>Math.abs(a-b)<1e-6;
const REST=/\b(rest|remaining|all)\b/i;

export function dataProblems(recipe,guide){
 const problems=[],rows=ingredientRows(recipe),numbers=[...sourceNumbers(recipe)];
 // 1. The hash matches, so the guide describes this exact recipe text.
 if(guide.source!==sourceHash(recipe))problems.push('hash does not match the recipe');
 if(!validGuide(guide,recipe))problems.push('guide fails validation');
 const variantSteps=(guide.variations||[]).flatMap(v=>v.options.flatMap(o=>Object.entries(o.overrides?.steps||{}).map(([id,patch])=>({...guide.steps.find(s=>s.id===id),...patch}))));
 const allSteps=[...guide.steps,...variantSteps];
 // 2. Every stated amount is placed in full: shares add to the whole, a step takes "the rest", or it is listed in unplaced.
 const unplaced=new Set((guide.unplaced||[]).map(u=>u.row)),optional=new Set(guide.optional||[]);
 for(const row of rows){
  if(row.amount===null||unplaced.has(row.row))continue;
  const uses=guide.steps.flatMap(s=>s.uses).filter(u=>u.row===row.row);
  const shares=uses.reduce((sum,u)=>sum+('share'in u?u.share:Object.keys(u).length===1?1:0),0);
  if(shares>1+1e-6)problems.push(row.name+' is used more than once in full ('+shares+')');
  const covered=near(shares,1)||uses.some(u=>'words'in u&&REST.test(u.words))&&uses.some(u=>'amount'in u);
  if(!covered&&!(optional.has(row.row)&&!uses.length))problems.push(row.name+' is not placed in full (shares '+shares+') and not listed in unplaced');
 }
 // 3. Every number, time and temperature comes from the source (Kitchen notes are exempt; they are labelled).
 const known=n=>numbers.some(v=>near(v,n));
 const check=(where,text)=>{for(const n of numbersIn(text))if(!known(n))problems.push(where+': '+n+' is not in the source');};
 for(const s of allSteps){
  check(s.id+' text',s.text);check(s.id+' title',s.title);
  for(const t of s.timers||[]){check(s.id+' timer',t.label);const read=readTimers(t.label)[0];if(!read||read.min!==t.min||read.max!==t.max)problems.push(s.id+' timer '+t.label+' does not match its seconds');}
  if(s.temp&&!known(s.temp.f))problems.push(s.id+': '+s.temp.f+'°F is not in the source');
  for(const u of s.uses)if('amount'in u&&!known(u.amount)&&!(rows[u.row].amount!==null&&u.amount<rows[u.row].amount))problems.push(s.id+': amount '+u.amount+' is not in the source');
  for(const u of s.uses)if('words'in u)check(s.id+' words',u.words);
 }
 for(const e of guide.equipment)check('equipment '+e.id,e.name);
 for(const v of guide.variations||[]){check('variation '+v.id,v.label);for(const o of v.options){check('option '+o.id,o.label);if(o.overrides?.time)check('option '+o.id+' time',o.overrides.time);}}
 check('description',guide.description);
 // 4. Every line of the method is covered by a step, the notes or "Before you start".
 const lines=sourceLines(recipe),covered=new Set([...allSteps.flatMap(s=>s.original),...(guide.before||[]),...(guide.notes||[]),...parseGuide(recipe).sourceBlock]);
 lines.forEach((line,i)=>{if(line.trim()&&!(isFamily(recipe)&&/^- /.test(line))&&!covered.has(i+1))problems.push('source line '+(i+1)+' is not covered: '+line.trim());});
 for(const n of covered)if(!lines[n-1]?.trim())problems.push('line '+n+' is cited but blank or missing');
 return problems;
}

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
