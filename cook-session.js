// Cooking sessions (brief §5 Stage 2): optional state.cookSessions, keyed by recipe ID. Each session is checked
// strictly on its own; a bad or unknown one is dropped and never blocks the rest of the app from loading.
// Pure functions: every time-dependent call takes `now` (milliseconds), so tests can run a fake clock.
// Cooking never touches lists, pantry, staples or plans.
export const VIEWS=['overview','options','ingredients','equipment','step','done'];
export const BATCHES=[.5,1,2];
const MAX_SESSIONS=200,MAX_LIST=200,MAX_TIMERS=20;
const plain=v=>!!v&&typeof v==='object'&&!Array.isArray(v);
const str=(v,max)=>typeof v==='string'&&v.length>0&&v.length<=max;
const time=v=>Number.isFinite(v)&&v>=0;
const ids=v=>Array.isArray(v)&&v.length<=MAX_LIST&&v.every(x=>str(x,40))&&new Set(v).size===v.length;
const only=(o,keys)=>Object.keys(o).every(k=>keys.includes(k));
const TIMER_KEYS=['status','min','max','duration','endsAt','remaining','label','stepId','finishedAt','extended'];
export function validTimer(t){
 if(!plain(t)||!only(t,TIMER_KEYS)||!['running','paused','done'].includes(t.status))return false;
 if(!Number.isInteger(t.min)||!Number.isInteger(t.max)||t.min<30||t.max<t.min||t.max>172800||!Number.isInteger(t.duration)||t.duration<1||t.duration>172800)return false;
 if(!str(t.label,120)||!str(t.stepId,40)||typeof t.extended!=='boolean')return false;
 if(t.status==='running')return time(t.endsAt)&&t.remaining===null&&t.finishedAt===null;
 if(t.status==='paused')return t.endsAt===null&&typeof t.remaining==='number'&&t.remaining>=0&&t.remaining<=172800&&t.finishedAt===null;
 return t.endsAt===null&&t.remaining===null&&time(t.finishedAt);
}
const SESSION_KEYS=['v','source','servings','batch','choices','gathered','equipment','done','view','step','timers','started','updated','completed'];
export function validSession(s){
 if(!plain(s)||!only(s,SESSION_KEYS)||s.v!==1||!str(s.source,20))return false;
 if(!(s.servings===null||Number.isInteger(s.servings)&&s.servings>=1&&s.servings<=100))return false;
 if(!(s.batch===null||BATCHES.includes(s.batch)))return false;
 if(!plain(s.choices))return false;
 const choices=Object.entries(s.choices);if(choices.length>20||!choices.every(([k,v])=>str(k,40)&&str(v,40)))return false;
 if(!ids(s.gathered)||!ids(s.equipment)||!ids(s.done))return false;
 if(!VIEWS.includes(s.view)||!(s.step===null||str(s.step,40)))return false;
 if(!plain(s.timers))return false;
 const timers=Object.entries(s.timers);if(timers.length>MAX_TIMERS||!timers.every(([k,t])=>str(k,90)&&validTimer(t)))return false;
 return time(s.started)&&time(s.updated)&&(s.completed===null||time(s.completed));
}
// Removes bad sessions and sessions for recipes that no longer exist. Returns how many were removed.
// A cookSessions value that is not an object is removed whole; everything else in the state is untouched.
export function dropBadSessions(state,knownIds){
 if(state.cookSessions===undefined)return 0;
 if(!plain(state.cookSessions)){delete state.cookSessions;return 1;}
 let removed=0;const known=new Set(knownIds);
 for(const [id,session]of Object.entries(state.cookSessions))if(!str(id,250)||!known.has(id)||!validSession(session)){delete state.cookSessions[id];removed++;}
 const entries=Object.entries(state.cookSessions);
 if(entries.length>MAX_SESSIONS){entries.sort((a,b)=>b[1].updated-a[1].updated);for(const [id]of entries.slice(MAX_SESSIONS)){delete state.cookSessions[id];removed++;}}
 return removed;
}
export function newSession(guide,{servings=null,batch=null,choices={}},now){
 return {v:1,source:guide.source,servings,batch,choices:{...choices},gathered:[],equipment:[],done:[],view:'overview',step:null,timers:{},started:now,updated:now,completed:null};
}
// Fits a saved session to the current guide: checkmarks that still match stay, the step moves to the nearest
// valid one, and timers for steps that no longer exist are dropped. Used when the guide changed between versions.
export function reconcile(session,guide,rowIds,equipmentIds){
 const s=structuredClone(session),stepIds=guide.steps.map(x=>x.id),rows=new Set(rowIds),tools=new Set(equipmentIds);
 s.gathered=s.gathered.filter(id=>rows.has(id));s.equipment=s.equipment.filter(id=>tools.has(id));
 if(s.source!==guide.source){
  const old=s.step,doneBefore=new Set(s.done);s.done=s.done.filter(id=>stepIds.includes(id));
  if(s.view==='step'&&!stepIds.includes(old))s.step=stepIds.find(id=>!doneBefore.has(id))||stepIds[0]||null;
  for(const [key,t]of Object.entries(s.timers))if(!stepIds.includes(t.stepId))delete s.timers[key];
  const valid=new Set((guide.variations||[]).flatMap(v=>v.options.map(o=>v.id+'='+o.id)));
  for(const [k,v]of Object.entries(s.choices))if(!valid.has(k+'='+v))delete s.choices[k];
  s.source=guide.source;
 }
 if(s.view==='step'&&!stepIds.includes(s.step))s.step=stepIds[0]||null;
 if(s.view==='step'&&!stepIds.length)s.view='ingredients';
 return s;
}
export function toggle(list,id,on){const set=new Set(list);if(on)set.add(id);else set.delete(id);return [...set];}

// ---------- Timers: the time left always comes from the saved end timestamp ----------
export const timerKey=(stepId,timerId)=>stepId+'/'+timerId;
export function startTimer(session,key,{min,max,label,stepId},now){
 session.timers[key]={status:'running',min,max,duration:min,endsAt:now+min*1000,remaining:null,label,stepId,finishedAt:null,extended:false};session.updated=now;return session.timers[key];
}
export function pauseTimer(session,key,now){const t=session.timers[key];if(t?.status!=='running')return t;tick(session,now);if(t.status!=='running')return t;t.remaining=Math.max(0,(t.endsAt-now)/1000);t.endsAt=null;t.status='paused';session.updated=now;return t;}
export function resumeTimer(session,key,now){const t=session.timers[key];if(t?.status!=='paused')return t;t.endsAt=now+t.remaining*1000;t.remaining=null;t.status='running';session.updated=now;return t;}
export function resetTimer(session,key,now){delete session.timers[key];session.updated=now;}
// A range ("20–25 minutes") starts at the low end; at the low end the cook may add the rest once.
export function extendTimer(session,key,now){const t=session.timers[key];if(t?.status!=='done'||t.extended||t.max<=t.min)return t;const extra=t.max-t.min;Object.assign(t,{status:'running',duration:extra,endsAt:now+extra*1000,finishedAt:null,extended:true});session.updated=now;return t;}
export function secondsLeft(t,now){if(!t)return 0;if(t.status==='running')return Math.max(0,Math.ceil((t.endsAt-now)/1000));if(t.status==='paused')return Math.ceil(t.remaining);return 0;}
// Marks running timers whose end time has passed as done (finishedAt = their end time). Returns their keys.
export function tick(session,now){
 const finished=[];
 for(const [key,t]of Object.entries(session.timers))if(t.status==='running'&&t.endsAt<=now){t.status='done';t.finishedAt=t.endsAt;t.endsAt=null;finished.push(key);}
 return finished;
}
export function finishedAgo(t,now){if(t?.status!=='done')return '';const mins=Math.floor((now-t.finishedAt)/60000);return mins<1?'Finished just now':mins===1?'Finished 1 min ago':mins<120?'Finished '+mins+' min ago':'Finished '+Math.floor(mins/60)+' hr ago';}
export function clock(seconds){const s=Math.max(0,Math.ceil(seconds)),h=Math.floor(s/3600),m=Math.floor(s%3600/60),r=s%60;return (h?h+':'+String(m).padStart(2,'0'):String(m))+':'+String(r).padStart(2,'0');}
export function runningTimers(sessions,now){
 const out=[];for(const [recipeId,s]of Object.entries(sessions||{}))for(const [key,t]of Object.entries(s.timers))if(t.status!=='done'||now-t.finishedAt<3600000)out.push({recipeId,key,timer:t,left:secondsLeft(t,now)});
 return out.sort((a,b)=>a.left-b.left);
}
// Every recipe a session may belong to: the state's recipes and the Family cards.
import {FAMILY_RECIPES} from './family-recipes.js';
export const knownRecipeIds=state=>[...(state.recipes||[]).map(r=>r.id),...FAMILY_RECIPES.map(r=>r.id)];
export const cleanSessions=state=>dropBadSessions(state,knownRecipeIds(state));
