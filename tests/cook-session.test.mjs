import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {IDBFactory} from 'fake-indexeddb';
import {createLocalStore} from '../local-storage.js';
import {seed,migrate,validate} from '../model.js';
import {ensurePlanner} from '../planner-engine.js';
import {initializeInventory} from '../inventory-model.js';
import {refreshRecipeLines} from '../recipe-model.js';
import {parseGuide,checklist} from '../guide-model.js';
import {FAMILY_RECIPES} from '../family-recipes.js';
import {newSession,validSession,dropBadSessions,cleanSessions,reconcile,toggle,startTimer,pauseTimer,resumeTimer,resetTimer,extendTimer,tick,secondsLeft,finishedAgo,timerKey,clock} from '../cook-session.js';

const T0=Date.UTC(2026,11,14,18,0,0);
const memory=()=>{const values=new Map();return {getItem:k=>values.get(k)??null,setItem:(k,v)=>values.set(k,v)};};
const recipe=(s,id)=>s.recipes.find(r=>r.id===id)||FAMILY_RECIPES.find(r=>r.id===id);
const servingsOf=r=>r.baseServings??null;
function cooking(s,id,now,edit){const g=parseGuide(recipe(s,id)),session=newSession(g,{servings:servingsOf(recipe(s,id))},now);edit?.(session,g);s.cookSessions={...s.cookSessions,[id]:session};return session;}
// What app.js does on load and on import, before saving.
function importLike(raw){const s=migrate(raw);ensurePlanner(s);initializeInventory(s);refreshRecipeLines(s);cleanSessions(s);validate(s);return s;}

// Failure caught: one recipe's checkmarks or reset leaking into another recipe's session.
test('two recipes in progress stay independent; resetting one leaves the other',()=>{
 const s=seed(),a='aip-20261009-carnitas',b='healthy-20261212-siete-enchiladas';
 cooking(s,a,T0,x=>{x.gathered=['r0','r1'];x.view='step';x.step='s2';x.done=['s1'];});
 cooking(s,b,T0+1000,x=>{x.gathered=['r3'];x.equipment=['e-oven'];});
 assert.ok(validSession(s.cookSessions[a])&&validSession(s.cookSessions[b]));
 s.cookSessions[a].gathered=toggle(s.cookSessions[a].gathered,'r4',true);
 assert.deepEqual(s.cookSessions[b].gathered,['r3']);assert.deepEqual(s.cookSessions[a].gathered,['r0','r1','r4']);
 const {[a]:gone,...rest}=s.cookSessions;s.cookSessions=rest;
 assert.equal(s.cookSessions[a],undefined);assert.deepEqual(s.cookSessions[b].gathered,['r3']);assert.deepEqual(s.cookSessions[b].equipment,['e-oven']);
 validate(s);
});

// Failure caught: progress lost on reload, or a reload changing anything else in the state.
test('a reload restores the same step, checks and timer from IndexedDB',async()=>{
 const factory=new IDBFactory(),storage=memory();
 const local=await createLocalStore({factory,storage}),s=structuredClone(local.state),id='starter-20261009-tomato-soup';
 cooking(s,id,T0,(x,g)=>{x.gathered=['r0','r2'];x.equipment=['e-oven'];x.view='step';x.step='s2';x.done=['s1'];startTimer(x,timerKey('s2','t0'),{...g.steps[1].timers[0],stepId:'s2'},T0);});
 await local.commit(s);await local.flush();local.close();
 const reopened=await createLocalStore({factory,storage}),back=reopened.state;cleanSessions(back);
 assert.deepEqual(back.cookSessions[id],s.cookSessions[id]);assert.deepEqual(back.lists,s.lists);assert.deepEqual(back.pantry,s.pantry);
 assert.equal(secondsLeft(back.cookSessions[id].timers['s2/t0'],T0+4*60000),6*60);reopened.close();
});

// Failure caught: the sprint breaking a backup exported before it existed (stop rule).
test('a pre-sprint backup imports with no sessions and every field intact; sessions can then start',async()=>{
 const raw=JSON.parse(await readFile(new URL('./fixtures/backup-2026-12-14-pre-guided-cards.json',import.meta.url),'utf8')),before=structuredClone(raw);
 const s=importLike(raw);assert.equal(s.cookSessions,undefined);
 for(const key of ['lists','pantry','recipes','familyChecklists','meals','templates','trips'])assert.deepEqual(s[key],before[key],key);
 cooking(s,'family-20261009-1',T0);validate(s);assert.ok(validSession(s.cookSessions['family-20261009-1']));
});

// Failure caught: one damaged session blocking the whole app from loading, or good sessions dropped with it.
test('a damaged or unknown session is dropped on load and on import; everything else loads',async()=>{
 const s=seed(),good='starter-20261009-chili';cooking(s,good,T0,x=>{x.gathered=['r0'];});
 s.cookSessions['starter-20261009-carrots']={v:1,source:'x',gathered:'nope'};
 s.cookSessions['no-such-recipe']=structuredClone(s.cookSessions[good]);
 s.cookSessions['starter-20261009-salmon']={...structuredClone(s.cookSessions[good]),timers:{'s1/t0':{status:'running',min:60,max:60,duration:60,endsAt:null,remaining:null,label:'x',stepId:'s1',finishedAt:null,extended:false}}};
 s.cookSessions['starter-20261009-smoothie']={...structuredClone(s.cookSessions[good]),extra:true};
 const lists=structuredClone(s.lists);
 // Import path.
 const imported=importLike(JSON.parse(JSON.stringify(s)));assert.deepEqual(Object.keys(imported.cookSessions),[good]);assert.deepEqual(imported.lists,lists);
 // Load path: a snapshot already in IndexedDB.
 const factory=new IDBFactory(),local=await createLocalStore({factory,storage:memory()});await local.commit(s);await local.flush();local.close();
 const reopened=await createLocalStore({factory,storage:memory()});assert.equal(cleanSessions(reopened.state),4);assert.deepEqual(Object.keys(reopened.state.cookSessions),[good]);reopened.close();
 const whole={...seed(),cookSessions:'broken'};assert.equal(dropBadSessions(whole,[]),1);assert.equal(whole.cookSessions,undefined);validate(whole);
});

// Failure caught: an export → import losing a session or altering a timer.
test('backup round trip keeps sessions exactly',()=>{
 const s=seed();cooking(s,'aip-20261009-carnitas',T0,(x,g)=>{x.choices={cook:'high'};x.gathered=['r0'];x.view='step';x.step='s2';startTimer(x,'s2/t0',{min:600,max:900,label:'10–15 minutes',stepId:'s2'},T0);pauseTimer(x,'s2/t0',T0+120000);});
 const back=importLike(JSON.parse(JSON.stringify(s)));assert.deepEqual(back.cookSessions,s.cookSessions);
});

// Failure caught: an app update with a changed guide throwing away all progress or pointing at a missing step.
test('when the guide changes, matching checkmarks stay and the step moves to the nearest valid one',()=>{
 const r=seed().recipes.find(r=>r.id==='starter-20261009-chili'),g=parseGuide(r);
 const old={...newSession(g,{},T0),source:'old-hash',gathered:['r0','r99'],done:['s1','s9'],view:'step',step:'s9',timers:{'s9/t0':{status:'running',min:60,max:60,duration:60,endsAt:T0+60000,remaining:null,label:'x',stepId:'s9',finishedAt:null,extended:false}},choices:{gone:'x'}};
 const fixed=reconcile(old,g,checklist(r,g).map(x=>x.id),g.equipment.map(e=>e.id));
 assert.deepEqual(fixed.gathered,['r0']);assert.deepEqual(fixed.done,['s1']);assert.equal(fixed.step,'s2');assert.deepEqual(fixed.timers,{});assert.deepEqual(fixed.choices,{});assert.equal(fixed.source,g.source);assert.ok(validSession(fixed));
});

// Timers on a fake clock (brief §8): background 10 minutes, reload mid-timer, pause across a reload, zero while closed.
test('timers: 10 minutes in the background, reload mid-timer, pause across a reload, reaching zero while closed',()=>{
 const s=newSession({source:'h',steps:[]},{},T0),k='s3/t0';
 startTimer(s,k,{min:20*60,max:25*60,label:'20–25 minutes',stepId:'s3'},T0);
 assert.equal(secondsLeft(s.timers[k],T0+10*60000),10*60,'10 minutes in the background');
 const reloaded=JSON.parse(JSON.stringify(s));assert.equal(secondsLeft(reloaded.timers[k],T0+12*60000+500),8*60-0,'reload mid-timer reads the saved end time');
 pauseTimer(reloaded,k,T0+15*60000);const paused=JSON.parse(JSON.stringify(reloaded));
 assert.equal(secondsLeft(paused.timers[k],T0+60*60000),5*60,'a paused timer does not run while closed');
 resumeTimer(paused,k,T0+60*60000);assert.equal(secondsLeft(paused.timers[k],T0+62*60000),3*60);
 // Clock reaches zero while the app is closed: on return it is done and says how long ago.
 const closedAt=JSON.parse(JSON.stringify(paused)),back=T0+70*60000;
 assert.deepEqual(tick(closedAt,back),[k]);assert.equal(closedAt.timers[k].finishedAt,T0+65*60000);assert.equal(finishedAgo(closedAt.timers[k],back),'Finished 5 min ago');assert.ok(validSession(closedAt));
 // At the low end of a range the cook may add the remaining 5 minutes, once.
 extendTimer(closedAt,k,back);assert.equal(secondsLeft(closedAt.timers[k],back),5*60);assert.equal(closedAt.timers[k].extended,true);
 tick(closedAt,back+5*60000);extendTimer(closedAt,k,back+5*60000);assert.equal(closedAt.timers[k].status,'done','extends only once');
 resetTimer(closedAt,k,back);assert.equal(closedAt.timers[k],undefined);
});

test('two timers run at once and finishing never advances the step',()=>{
 const s=newSession({source:'h',steps:[]},{},T0);s.view='step';s.step='s2';
 startTimer(s,'s2/t0',{min:60,max:60,label:'1 minute',stepId:'s2'},T0);startTimer(s,'s4/t0',{min:300,max:300,label:'5 minutes',stepId:'s4'},T0+1000);
 assert.equal(secondsLeft(s.timers['s2/t0'],T0+30000),30);assert.equal(secondsLeft(s.timers['s4/t0'],T0+30000),271);
 assert.deepEqual(tick(s,T0+61000),['s2/t0']);assert.equal(s.step,'s2');assert.deepEqual(s.done,[]);assert.equal(s.timers['s4/t0'].status,'running');
 assert.equal(clock(65),'1:05');assert.equal(clock(3725),'1:02:05');
});
