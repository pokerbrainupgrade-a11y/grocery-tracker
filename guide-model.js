// Guided cooking cards: one guide shape for every recipe (brief docs/2026-12-14_Guided_Recipe_Cards_Sprint_v1.md §5).
// guideFor(recipe) returns the authored guide from guides/ when its source hash still matches the recipe, and
// otherwise builds one from the recipe text with plain rules. No AI runs here; nothing is invented: amounts,
// times and temperatures come only from the recipe. Added help lives in `tip` and is shown as a Kitchen note.
import {GUIDES} from './guides/index.js';
import {formatAmount} from './units.js';

// A short, stable fingerprint of the text a guide was written from (cyrb53, base 36).
export function hashText(text){
 let h1=0xdeadbeef,h2=0x41c6ce57;
 for(let i=0;i<text.length;i++){const c=text.charCodeAt(i);h1=Math.imul(h1^c,2654435761);h2=Math.imul(h2^c,1597334677);}
 h1=Math.imul(h1^(h1>>>16),2246822507)^Math.imul(h2^(h2>>>13),3266489909);
 h2=Math.imul(h2^(h2>>>16),2246822507)^Math.imul(h1^(h1>>>13),3266489909);
 return (4294967296*(2097151&h2)+(h1>>>0)).toString(36);
}
export const isFamily=recipe=>typeof recipe?.original==='string'&&Array.isArray(recipe.groceries);
export const sourceText=recipe=>isFamily(recipe)?recipe.original:String(recipe.ingredients||'')+'\n--\n'+String(recipe.notes||'');
export const sourceHash=recipe=>hashText(sourceText(recipe));
// The lines a step's `original` numbers point at (1-based): the method notes, or the Family card text.
export const sourceLines=recipe=>(isFamily(recipe)?recipe.original:String(recipe.notes||'')).split('\n');

// ---------- Ingredient rows ----------
const OPTIONAL=/\((?:opt|optional)\)|\boptional\b/i;
const FAMILY_UNITS={c:'cup','c.':'cup',t:'tbsp','t.':'tbsp',tsp:'tsp','tsp.':'tsp',tbsp:'tbsp',pkg:'pack',oz:'oz'};
function familyRow(line,row){
 const base={row,name:line,amount:null,unit:'',optional:OPTIONAL.test(line),original:line};
 const m=line.match(/^(\d+(?:\s+\d+\/\d+)?|\d+\/\d+)\s+(.+)$/);if(!m||/\+/.test(line))return base;
 const amount=m[1].split(/\s+/).reduce((t,p)=>t+(p.includes('/')?Number(p.split('/')[0])/Number(p.split('/')[1]):Number(p)),0);
 const words=m[2].split(/\s+/),unit=FAMILY_UNITS[words[0].toLowerCase()];
 const name=(unit?words.slice(1).join(' '):m[2]).replace(/\s*\(opt\)\s*$/i,'').trim();
 return name?{...base,name,amount,unit:unit||'each'}:base;
}
export function ingredientRows(recipe){
 if(isFamily(recipe))return recipe.ingredients.map(familyRow);
 return String(recipe.ingredients||'').split(/\n|;/).map(x=>x.trim()).filter(Boolean).map((line,row)=>{
  const parts=line.split('|').map(x=>x.trim());
  if(parts.length<3)return {row,name:parts[0],amount:null,unit:'',optional:OPTIONAL.test(line),original:line};
  const amount=parts[1]==='taste'?null:Number(parts[1]);
  return {row,name:parts[0],amount:Number.isFinite(amount)&&amount>0?amount:null,unit:parts[1]==='taste'?'':parts[2],optional:OPTIONAL.test(parts[0]),original:line};
 });
}

// ---------- Times and temperatures, read only from the text ----------
const NUM='(\\d+(?:\\.\\d+)?(?:\\s+\\d+\\/\\d+)?|\\d+\\/\\d+)';
const TIME=new RegExp(NUM+'(?:\\s*(?:–|-|to)\\s*'+NUM+')?\\s*(hours?|hrs?|hr|minutes?|mins?|min|seconds?|secs?)\\b(\\s+per\\s+side|\\s+each\\s+side)?','gi');
const num=t=>t.split(/\s+/).reduce((s,p)=>s+(p.includes('/')?Number(p.split('/')[0])/Number(p.split('/')[1]):Number(p)),0);
const UNIT_SECONDS=u=>/^h/i.test(u)?3600:/^m/i.test(u)?60:1;
export function readTimers(text){
 const timers=[];let m;TIME.lastIndex=0;
 while((m=TIME.exec(text))){
  const per=UNIT_SECONDS(m[3]),min=Math.round(num(m[1])*per),max=m[2]?Math.round(num(m[2])*per):min;
  if(max<30)continue;
  timers.push({id:'t'+timers.length,label:m[0].trim(),min,max});
 }
 return timers;
}
const TEMP=/(\d{2,3})\s*°\s*([FC])?\b|(\d{3})\s*degrees(?:\s*F)?/i;
export function readTemp(text){
 const m=String(text).match(TEMP);if(!m)return null;
 const value=Number(m[1]||m[3]),unit=(m[2]||'F').toUpperCase();
 let f=unit==='C'?null:value;if(unit==='C'){const paired=String(text).match(/\((\d{3})\s*°\s*F\)/);f=paired?Number(paired[1]):null;}
 if(!f)return null;
 const t=String(text).toLowerCase(),kind=/oven|bake|roast|preheat|broil/.test(t)?'oven':/reach|internal|thermometer|until/.test(t)?'inside':/oil|fry/.test(t)?'oil':'oven';
 return {f,for:kind};
}

// ---------- Ingredient names in step text ----------
const DESCRIPTORS=new Set('organic pasture-raised grass-fed grass-finished wild-caught wild pure extra-virgin raw unsalted salted plain large small medium boneless skinless filtered low-sodium unsweetened frozen dried chopped minced diced sliced shredded grated cooked canned fresh packed firm soft softened melted cold warm hot whole ripe leaves leaf'.split(' '));
const GENERIC=new Set('oil sauce powder juice extract seasoning vinegar flakes mix leaves'.split(' '));
const cleanName=name=>String(name).toLowerCase().replace(/\([^)]*\)|\[[^\]]*\]/g,' ').split(',')[0].replace(/[^a-z0-9\s'-]/g,' ').split(/\s+/).filter(w=>w&&!DESCRIPTORS.has(w));
function nameKeys(name){
 const words=cleanName(name),keys=new Set();
 for(let a=0;a<words.length;a++)for(let b=a+2;b<=words.length;b++){const k=words.slice(a,b);if(['of','and','for','with','the','a'].includes(k[0])||['of','and','for','with','the','a'].includes(k.at(-1)))continue;keys.add(k.join(' '));}
 if(words.length)keys.add(words.at(-1));
 return keys;
}
const escape=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const keyPattern=key=>{const stem=key.replace(/(?:es|s)$/,'');return new RegExp('\\b'+escape(stem)+'(?:s|es)?\\b','gi');};
// Which ingredient rows a sentence names. Longer phrases claim their words first; a one-word key two different
// ingredients share ("pepper" for black pepper and bell pepper) is not used.
export function rowsInText(text,rows){
 const owners=new Map();
 for(const r of rows)for(const k of nameKeys(r.name)){const set=owners.get(k)||new Set();set.add(cleanName(r.name).join(' '));owners.set(k,set);}
 const candidates=[];
 for(const r of rows)for(const k of nameKeys(r.name)){
  if(!k.includes(' ')&&(owners.get(k).size>1||GENERIC.has(k)&&cleanName(r.name).length>1&&owners.get(k).size>1))continue;
  const re=keyPattern(k);let m;while((m=re.exec(text)))candidates.push({row:r.row,start:m.index,end:m.index+m[0].length,len:k.length});
 }
 candidates.sort((a,b)=>b.len-a.len||a.start-b.start);
 const claimed=[],found=new Set();
 for(const c of candidates){if(claimed.some(x=>c.start<x.end&&x.start<c.end&&!(x.row===c.row)))continue;claimed.push(c);found.add(c.row);}
 return rows.filter(r=>found.has(r.row)).map(r=>r.row);
}

// ---------- Equipment named in the text ----------
const TOOLS=[['slow cooker',/slow cooker|crock ?pot/],['Dutch oven',/dutch oven/],['air fryer',/air fryer/],['food processor',/food processor/],['stand mixer',/stand mixer/],['hand mixer',/hand mixer|electric mixer/],['blender',/(?<!pastry )\bblender\b|(?:^|[.;]\s*|\band\s)blend\b/],['pastry blender',/pastry blender/],['skillet',/skillet|frying pan|\bpan-fry/],['saucepan',/saucepan|sauce pan/],['pot',/\bpot\b|stockpot/],['baking sheet',/baking sheet|sheet pan|cookie sheet/],['baking dish',/baking dish|casserole|pyrex|9 ?x ?13|\b13 ?x ?9\b/],['loaf pan',/loaf pans?/],['pie dish',/pie (?:dish|plate|pan)|pie crust/],['muffin tin',/muffin (?:tin|pan)/],['grill',/\bgrill(?:ed|ing)?\b/],['oven',/\boven\b|\bbake\b|\bbaked\b|\broast\b|broil/],['meat thermometer',/internal|thermometer|reach(?:es)? \d+\s*°/],['whisk',/\bwhisk/],['mixing bowl',/\bbowl\b/],['cutting board and knife',/\b(?:chop|dice|slice|mince|cube|quarter|halve)/],['rolling pin',/roll(?:ed)? out/],['wire rack',/wire rack|cooling rack/],['spatula',/spatula/],['ladle',/ladle/],['jar with lid',/\bjar\b/],['cocktail shaker',/shaker|\bshake\b/]];
export function toolsInText(text){const t=String(text).toLowerCase();return TOOLS.filter(([,re])=>re.test(t)).map(([name])=>name);}
const slug=s=>String(s).toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');

// ---------- Built-in parser ----------
const NUMBERED=/^\s*(\d+)[.)]\s+/;
const SOURCE_LINE=/^(Source|Completeness):/;
const FAMILY_INFO=/^(\d{3}(?:-\d{3})?°?|Preheat .*|Time required:.*|Makes .*|\d+ squares\.?|\d+-\d+ min\.?|\d+ minutes)$/i;
const TRAILING=new Set('a an the in to of and with for on until into over about at by or from'.split(' '));
function titleFrom(text){
 const clause=text.split(/[.;:,(]/)[0].trim(),words=clause.split(/\s+/).filter(Boolean).slice(0,5);
 while(words.length>1&&TRAILING.has(words.at(-1).toLowerCase()))words.pop();
 let title=words.join(' ');if(title&&title===title.toUpperCase())title=title[0]+title.slice(1).toLowerCase();
 return title?title[0].toUpperCase()+title.slice(1):'Step';
}
function classify(recipe){
 const lines=sourceLines(recipe),before=[],steps=[],notes=[],source=[];
 if(isFamily(recipe)){
  // Ingredient lines are rows in card order. A step takes the ingredient block written just above it
  // ("Cream together."), and a line ending in ":" ("ADD:") takes the block below it.
  let row=0,pending=[];const rowAt=new Map();
  for(const [i,raw] of lines.entries())if(raw.startsWith('- '))rowAt.set(i,row++);
  for(let i=0;i<lines.length;i++){
   const line=lines[i].trim();if(!line)continue;
   if(lines[i].startsWith('- ')){pending.push(rowAt.get(i));continue;}
   if(line.startsWith('### '))continue;
   if(FAMILY_INFO.test(line)){before.push(i+1);continue;}
   if(/:$/.test(line)&&lines.slice(i+1).find(l=>l.trim())?.startsWith('- ')){
    const block=[];let j=i+1;for(;j<lines.length&&(lines[j].startsWith('- ')||!lines[j].trim());j++)if(lines[j].startsWith('- '))block.push(j);
    steps.push({lines:[i+1],text:line+' '+block.map(k=>lines[k].slice(2)).join(', '),rows:block.map(k=>rowAt.get(k))});pending=[];i=j-1;continue;
   }
   steps.push({lines:[i+1],text:line,rows:pending});pending=[];
  }
  return {before,steps,notes,source};
 }
 const numbered=lines.map((l,i)=>NUMBERED.test(l)?i:-1).filter(i=>i>=0);
 if(!numbered.length){
  for(const [i,raw] of lines.entries()){const line=raw.trim();if(!line)continue;if(SOURCE_LINE.test(line))source.push(i+1);else steps.push({lines:[i+1],text:line});}
  return {before,steps,notes,source};
 }
 const first=numbered[0],last=numbered.at(-1);
 for(const [i,raw] of lines.entries()){
  const line=raw.trim();if(!line)continue;
  if(SOURCE_LINE.test(line))source.push(i+1);
  else if(i<first)before.push(i+1);
  else if(i>last)notes.push(i+1);
  else steps.push({lines:[i+1],text:line.replace(NUMBERED,'')});
 }
 return {before,steps,notes,source};
}
export function parseGuide(recipe){
 const rows=ingredientRows(recipe),{before,steps,notes,source}=classify(recipe);
 const perStep=steps.map(s=>[...new Set([...(s.rows||[]),...rowsInText(s.text,rows)])]),count=new Map();
 for(const list of perStep)for(const r of list)count.set(r,(count.get(r)||0)+1);
 const tools=new Map();
 const built=steps.map((s,n)=>{
  for(const t of toolsInText(s.text))if(!tools.has(t))tools.set(t,{id:'e-'+slug(t),name:t,basis:'stated'});
  const temp=readTemp(s.text);
  return {id:'s'+(n+1),title:titleFrom(s.text),text:s.text,parsed:true,uses:perStep[n].map(row=>count.get(row)>1?{row,total:true}:{row,share:1}),...(temp?{temp}:{}),timers:readTimers(s.text),original:s.lines};
 });
 return {kind:'parsed',emptyMethod:!built.length,source:sourceHash(recipe),description:'',equipment:[...tools.values()],variations:[],before,notes,sourceBlock:source,steps:built,unplaced:[],conflicts:[]};
}

// ---------- Authored guides ----------
const isStr=(v,max=2000)=>typeof v==='string'&&v.length<=max;
const isIdList=v=>Array.isArray(v)&&v.every(n=>Number.isInteger(n)&&n>=1);
function validUse(u,rows){
 if(!u||!Number.isInteger(u.row)||!rows[u.row])return false;
 if('share'in u)return typeof u.share==='number'&&u.share>0&&u.share<=1;
 if('amount'in u)return typeof u.amount==='number'&&u.amount>0&&isStr(u.unit,40);
 if('words'in u)return isStr(u.words,60);
 return Object.keys(u).length===1;
}
const validTimer=t=>t&&isStr(t.id,40)&&isStr(t.label,120)&&Number.isInteger(t.min)&&Number.isInteger(t.max)&&t.min>=30&&t.max>=t.min;
export function validStep(s,rows){
 return !!s&&isStr(s.id,40)&&isStr(s.title,60)&&isStr(s.text,1200)&&Array.isArray(s.uses)&&s.uses.every(u=>validUse(u,rows))&&(s.temp===undefined||(Number.isInteger(s.temp.f)&&['oven','inside','oil'].includes(s.temp.for)))&&(s.timers===undefined||Array.isArray(s.timers)&&s.timers.every(validTimer))&&(s.tip===undefined||isStr(s.tip,600))&&isIdList(s.original)&&(s.photo===undefined||isStr(s.photo,80))&&tokensValid(s,rows);
}
function tokensValid(step,rows){
 // Every {n} names one of this step's uses; an amount token never points at a row with no stated amount.
 for(const m of step.text.matchAll(/\{(\d+)(:total)?\}/g)){const u=step.uses[Number(m[1])];if(!u)return false;if(rows[u.row].amount===null&&(m[2]||!('words'in u)))return false;}
 return !/\{(?!\d+(?::total)?\})/.test(step.text);
}
export function validGuide(g,recipe){
 const rows=ingredientRows(recipe);
 if(!g||!isStr(g.source,20)||!isStr(g.description,140)||!Array.isArray(g.steps)||!g.steps.length||!g.steps.every(s=>validStep(s,rows))||new Set(g.steps.map(s=>s.id)).size!==g.steps.length)return false;
 if(!Array.isArray(g.equipment)||!g.equipment.every(e=>e&&isStr(e.id,60)&&isStr(e.name,80)&&['stated','implied'].includes(e.basis)&&(e.tip===undefined||isStr(e.tip,300))))return false;
 if(g.variations!==undefined&&!(Array.isArray(g.variations)&&g.variations.every(v=>v&&isStr(v.id,40)&&isStr(v.label,80)&&Array.isArray(v.options)&&v.options.length>=2&&v.options.every(o=>o&&isStr(o.id,40)&&isStr(o.label,80)&&validOverrides(o.overrides,g,rows)))))return false;
 for(const key of ['before','notes'])if(g[key]!==undefined&&!isIdList(g[key]))return false;
 if(g.unplaced!==undefined&&!(Array.isArray(g.unplaced)&&g.unplaced.every(u=>u&&rows[u.row]&&isStr(u.reason,300))))return false;
 if(g.conflicts!==undefined&&!(Array.isArray(g.conflicts)&&g.conflicts.every(c=>c&&isStr(c.text,400))))return false;
 if(g.optional!==undefined&&!(Array.isArray(g.optional)&&g.optional.every(r=>Number.isInteger(r)&&rows[r])))return false;
 return true;
}
function validOverrides(o,g,rows){
 if(o===undefined)return true;if(!o||typeof o!=='object')return false;
 const ids=new Set(g.steps.map(s=>s.id));
 if(o.time!==undefined&&!isStr(o.time,80))return false;
 if(o.skip!==undefined&&!(Array.isArray(o.skip)&&o.skip.every(id=>ids.has(id))))return false;
 if(o.hideRows!==undefined&&!(Array.isArray(o.hideRows)&&o.hideRows.every(r=>rows[r])))return false;
 if(o.steps!==undefined){if(typeof o.steps!=='object')return false;for(const [id,patch]of Object.entries(o.steps)){const base=g.steps.find(s=>s.id===id);if(!base||!validStep({...base,...patch},rows))return false;}}
 return true;
}

// ---------- The one entry point ----------
export function guideFor(recipe){
 const authored=GUIDES[recipe.id],hash=sourceHash(recipe);
 if(authored&&authored.source===hash&&validGuide(authored,recipe))return {...structuredClone(authored),kind:'authored',sourceBlock:classify(recipe).source,before:authored.before||[],notes:authored.notes||[],variations:authored.variations||[],unplaced:authored.unplaced||[],conflicts:authored.conflicts||[]};
 const parsed=parseGuide(recipe);
 if(authored)parsed.editedNotice=authored.source!==hash?'Built from your edited version':'';
 return parsed;
}

// ---------- Reading a guide at a serving size and with chosen options ----------
// Display amounts: kitchen fractions when exact, otherwise two decimals.
// A third stored to three places (0.333, 0.666) is shown as ⅓ or ⅔.
export function cookAmount(n){const whole=Math.floor(n),rest=n-whole;for(const third of [1/3,2/3])if(Math.abs(rest-third)<0.005)n=whole+third;const text=formatAmount(n);return /\.\d{3,}/.test(text)?String(Number(n.toFixed(2))):text;}
export const quantityText=(amount,unit)=>amount===null?'Amount not stated':(cookAmount(amount)+(unit&&unit!=='each'?' '+unit:'')).trim();
// The total time a chosen variation states, when it states one (carnitas on low or high).
export function chosenTime(guide,choices={}){
 for(const v of guide.variations||[]){const o=v.options.find(x=>x.id===choices[v.id])||v.options[0];if(o.overrides?.time)return o.overrides.time;}
 return null;
}
export function defaultChoices(guide){return Object.fromEntries((guide.variations||[]).map(v=>[v.id,v.options[0].id]));}
export function applyChoices(guide,choices={}){
 let steps=guide.steps.map(s=>({...s})),hidden=new Set();
 for(const v of guide.variations||[]){
  const option=v.options.find(o=>o.id===choices[v.id])||v.options[0],o=option.overrides||{};
  if(o.skip)steps=steps.filter(s=>!o.skip.includes(s.id));
  for(const r of o.hideRows||[])hidden.add(r);
  if(o.steps)steps=steps.map(s=>o.steps[s.id]?{...s,...o.steps[s.id]}:s);
 }
 return {steps,hiddenRows:hidden};
}
// The checklist rows at a multiplier, in recipe order. Optional rows are labelled and never count toward done.
export function checklist(recipe,guide,multiplier=1,choices={}){
 const {hiddenRows}=applyChoices(guide,choices),optional=new Set(guide.optional||[]);
 return ingredientRows(recipe).filter(r=>!hiddenRows.has(r.row)).map(r=>({id:'r'+r.row,row:r.row,name:r.name,optional:r.optional||optional.has(r.row),original:r.original,family:isFamily(recipe),amount:r.amount===null?null:r.amount*multiplier,unit:r.unit,text:r.amount===null?(isFamily(recipe)?'As written'+(multiplier!==1?' — make '+cookAmount(multiplier)+'×':''):'Amount not stated'):quantityText(r.amount*multiplier,r.unit)}));
}
function useAmount(use,rows,multiplier){
 const row=rows[use.row];
 if('words'in use)return {text:use.words};
 if(row.amount===null)return {text:'Amount not stated'};
 if(use.total)return {text:'Recipe total: '+quantityText(row.amount*multiplier,row.unit),total:true};
 if('amount'in use)return {text:quantityText(use.amount*multiplier,use.unit)};
 return {text:quantityText(row.amount*(use.share??1)*multiplier,row.unit)};
}
// A step at a multiplier: text split into plain parts and amount parts, plus its ingredient lines.
export function resolveStep(recipe,step,multiplier=1){
 const rows=ingredientRows(recipe),parts=[];let last=0;
 for(const m of step.text.matchAll(/\{(\d+)(:total)?\}/g)){
  if(m.index>last)parts.push({type:'text',text:step.text.slice(last,m.index)});
  const use=step.uses[Number(m[1])],row=rows[use.row];
  parts.push({type:'amount',text:m[2]?quantityText(row.amount*multiplier,row.unit):useAmount(use,rows,multiplier).text});
  last=m.index+m[0].length;
 }
 if(last<step.text.length)parts.push({type:'text',text:step.text.slice(last)});
 const items=step.uses.map(u=>({row:u.row,name:rows[u.row].name,optional:rows[u.row].optional,...useAmount(u,rows,multiplier)}));
 return {parts,items,plain:parts.map(p=>p.text).join('')};
}
// Facts for the overview, without treating a placeholder as a fact.
export function overviewFacts(recipe,guide){
 const notes=isFamily(recipe)?'':String(recipe.notes||''),servingsPlaceholder=/Servings not stated/i.test(notes),timePlaceholder=/Time not stated/i.test(notes);
 const oven=guide.steps.map(s=>s.temp).find(t=>t?.for==='oven')||(isFamily(recipe)?familyOven(recipe):null);
 const family=isFamily(recipe);
 return {
  servingsStated:!family&&!servingsPlaceholder&&!!recipe.baseServings,
  baseServings:family?null:recipe.baseServings||1,
  timeText:family?familyTime(recipe):timePlaceholder||!recipe.minutes?'Time not stated':recipe.timeLabel?recipe.timeLabel:'Total '+recipe.minutes+' min',
  ovenF:oven?.f||null,
  incompleteVideo:recipe.collection==='Saved Videos'&&recipe.sourceCompleteness&&recipe.sourceCompleteness!=='Full',
  url:recipe.url||''
 };
}
function familyOven(recipe){const m=recipe.original.match(/(?:^|\n|@ ?)(\d{3})(?:-(\d{3}))?°?(?:\n|$)/);return m?{f:Number(m[1]),for:'oven'}:null;}
function familyTime(recipe){const m=recipe.original.match(/Time required: ([^\n]+)/);return m?m[1]:'Time not stated';}
// Plain text for "Copy complete recipe": ingredients at the chosen size, every step, the source.
export function recipeText(recipe,guide,{multiplier=1,servingsLabel='',choices={}}={}){
 const lines=[recipe.name,servingsLabel,''],rows=checklist(recipe,guide,multiplier,choices);
 lines.push('INGREDIENTS');for(const r of rows)lines.push('- '+(r.family?r.original+(multiplier!==1?' (×'+cookAmount(multiplier)+')':''):r.text+' — '+r.name)+(r.optional?' (optional)':''));
 const {steps}=applyChoices(guide,choices),src=sourceLines(recipe),time=chosenTime(guide,choices);
 if(time)lines.splice(2,0,time);
 if(guide.before?.length){lines.push('','BEFORE YOU START');for(const n of guide.before)lines.push(src[n-1].trim());}
 lines.push('','STEPS');steps.forEach((s,n)=>{lines.push((n+1)+'. '+s.title+' — '+resolveStep(recipe,s,multiplier).plain);if(s.tip)lines.push('   Kitchen note: '+s.tip);});
 if(guide.notes?.length){lines.push('','NOTES');for(const n of guide.notes)lines.push(src[n-1].trim());}
 for(const n of guide.sourceBlock||[])lines.push('',src[n-1].trim());
 if(recipe.url)lines.push('','Link: '+recipe.url);
 return lines.filter((l,i,a)=>!(l===''&&a[i-1]==='')).join('\n').trim()+'\n';
}
