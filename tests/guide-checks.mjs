// The four data checks of brief §5 Stage 5 for one hand-written guide (used by tests/guide-data.test.mjs).
import {parseGuide,sourceHash,sourceLines,sourceText,ingredientRows,validGuide,readTimers,isFamily} from '../guide-model.js';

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
  if(!covered&&!((optional.has(row.row)||row.optional)&&!uses.length))problems.push(row.name+' is not placed in full (shares '+shares+') and not listed in unplaced');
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
