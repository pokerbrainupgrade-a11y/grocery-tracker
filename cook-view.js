// The guided cooking card (brief §5 Stage 3): one component for every recipe, in its own <dialog>.
// Overview → options → ingredients → equipment → one step at a time with timers → completion.
// It reads guides from guide-model.js and saves progress through the save() it is given (state.cookSessions only).
import {guideFor,checklist,resolveStep,applyChoices,overviewFacts,chosenTime,recipeText,defaultChoices,isFamily,sourceLines,cookAmount,ingredientRows} from './guide-model.js';
import {linkTerms,renderTerm,renderTermList,safetyNotes} from './glossary.js';
import {newSession,reconcile,toggle,startTimer,pauseTimer,resumeTimer,resetTimer,extendTimer,tick,secondsLeft,finishedAgo,timerKey,clock,runningTimers,BATCHES} from './cook-session.js';
import {icon} from './ui.js';

// A source sentence that states an amount ("1/2 cup sauce"), which a serving change does not rewrite.
const AMOUNT_IN_TEXT=/\b\d+(?:\s+\d+\/\d+|\/\d+|\.\d+)?\s*(?:cups?|c\.?|tbsp|tablespoons?|t\.?|tsp|teaspoons?|oz|ounces?|lbs?|pounds?|cloves?|jars?|cans?|pinch(?:es)?|g|grams?|ml|slices?|eggs?|pieces?)\b/i;
export function cookLabel(recipe,sessions){
 const s=sessions?.[recipe.id];if(!s)return 'Start cooking';
 if(s.completed)return 'Cook again';
 if(s.view==='step'&&s.step){const steps=applyChoices(guideFor(recipe),s.choices).steps,n=steps.findIndex(x=>x.id===s.step);if(n>=0)return 'Resume · step '+(n+1)+' of '+steps.length;}
 return 'Resume cooking';
}
export const inProgress=(recipe,sessions)=>!!sessions?.[recipe.id]&&!sessions[recipe.id].completed;

export function mountCook({doc=document,getState,save,findRecipe,media,copyText,photoFor=()=>null,now=()=>Date.now()}){
 const win=doc.defaultView||globalThis,$=id=>doc.getElementById(id),dialog=$('cook-dialog'),body=$('cook-body'),foot=$('cook-foot'),banner=$('cook-banner'),live=$('cook-live'),strip=$('cook-strip'),sheet=$('cook-sheet'),sheetBody=$('cook-sheet-body');
 const el=(tag,text,cls)=>{const e=doc.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e;};
 const btn=(text,fn,cls='secondary')=>{const b=el('button',text,cls);b.type='button';b.addEventListener('click',fn);return b;};
 let recipe=null,guide=null,session=null,warned=false,unsaved=false,audio=null,wake=null,lastView=null,ticker=null;

 // ---------- Derived values ----------
 const facts=()=>{const f=overviewFacts(recipe,guide),t=chosenTime(guide,session?.choices);return t?{...f,timeText:t}:f;};
 // Import placeholders ("Servings not stated; set to 4 as a placeholder.") are already said in the overview facts.
 const PLACEHOLDER=/^(Servings|Time) not stated\b/i;
 const sourceBox=(label,nums,cls='cook-source-box')=>{const lines=sourceLines(recipe),shown=nums.map(n=>lines[n-1].trim()).filter(l=>l&&!PLACEHOLDER.test(l));if(!shown.length)return '';const box=el('div',undefined,cls);box.append(el('p',label,'cook-label'));for(const l of shown)box.append(el('p',l));return box;};
 const scalable=()=>checklist(recipe,guide,1).some(r=>r.amount!==null);
 const usesBatch=()=>isFamily(recipe)||!facts().servingsStated;
 const multiplier=()=>usesBatch()?(session.batch??1):(session.servings??facts().baseServings)/facts().baseServings;
 const steps=()=>applyChoices(guide,session.choices).steps;
 const rows=()=>checklist(recipe,guide,multiplier(),session.choices);
 const stepIndex=()=>steps().findIndex(s=>s.id===session.step);
 const hasOptions=()=>scalable()||(guide.variations||[]).length>0;

 // ---------- Saving ----------
 function persist(){
  session.updated=now();const id=recipe.id,copy=structuredClone(session);
  const ok=save(s=>{s.cookSessions={...(s.cookSessions||{}),[id]:copy};});
  if(!ok&&!unsaved){unsaved=true;draw();}
  refreshStrip();return ok;
 }
 function persistOther(recipeId,next){save(s=>{s.cookSessions={...(s.cookSessions||{}),[recipeId]:next};});}

 // ---------- Opening and closing ----------
 function open(r,{step}={}){
  recipe=r;guide=guideFor(r);warned=false;unsaved=false;
  const saved=getState().cookSessions?.[r.id];
  const ids=checklist(r,guide).map(x=>x.id),tools=guide.equipment.map(e=>e.id);
  session=saved?reconcile(saved,guide,ids,tools):newSession(guide,{servings:overviewFacts(r,guide).servingsStated?r.baseServings:null,batch:isFamily(r)||!overviewFacts(r,guide).servingsStated?1:null,choices:defaultChoices(guide)},now());
  if(step&&steps().some(s=>s.id===step)){session.view='step';session.step=step;}
  else if(!saved)session.view='overview';
  lastView=null;$('cook-name').textContent=r.name;
  if(!dialog.open)dialog.showModal();
  tick(session,now());draw();keepAwake();startTicker();preload();refreshStrip();
 }
 function close(){if(dialog.open)dialog.close();}
 dialog.addEventListener('close',()=>{releaseWake();if(sheet.open)sheet.close();recipe=null;session=null;refreshStrip();});
 $('cook-close').addEventListener('click',close);
 $('cook-close').prepend(icon('close',doc));
 $('cook-sheet-close').addEventListener('click',()=>sheet.close());

 // ---------- Drawing ----------
 function go(view,stepId){session.view=view;if(stepId!==undefined)session.step=stepId;persist();draw();}
 function draw(){
  if(!recipe)return;
  const changed=lastView!==session.view+'|'+session.step;lastView=session.view+'|'+session.step;
  body.replaceChildren();foot.replaceChildren();
  if(unsaved)body.append(el('p','Saving is unavailable on this device, so this cooking progress will not be saved. The card still works for this visit.','cook-warning'));
  ({overview,options,ingredients,equipment,step:stepView,done}[session.view]||overview)();
  updateClocks();
  if(changed){body.scrollTop=0;dialog.scrollTop=0;const h=body.querySelector('h2,h3');if(h){h.tabIndex=-1;h.focus({preventScroll:true});}}
 }
 function heading(text,level='h2'){const h=el(level,text,'cook-heading');if(level==='h2')h.id='cook-title';return h;}
 function photo(kind){
  const p=photoFor(recipe,kind);
  if(p){const fig=el('figure',undefined,'cook-photo'),img=el('img');img.src=p.src;img.alt=p.alt;img.decoding='async';fig.append(img);if(p.credit)fig.append(el('figcaption',p.credit,'cook-credit'));return fig;}
  if(isFamily(recipe)){const fig=el('figure',undefined,'cook-photo cook-photo-card'),img=el('img');img.src=recipe.photos[0].src;img.alt=recipe.name+' — original handwritten card';fig.append(img,el('figcaption','Original handwritten card','cook-credit'));return fig;}
  const m=media(recipe,'recipe-media cook-media');if(m.classList.contains('recipe-media-fallback'))return '';const fig=el('figure',undefined,'cook-photo');fig.append(m,el('figcaption','AI-generated illustration','cook-credit'));return fig;
 }
 function primary(text,fn,label){const b=btn(text,fn,'cook-primary');if(label)b.setAttribute('aria-label',label);return b;}
 function navBack(text,fn){return btn(text,fn,'secondary cook-back');}

 function overview(){
  const f=facts();body.append(photo('hero'),el('p',isFamily(recipe)?'ORIGINAL FAMILY RECIPE':(recipe.collection||'YOUR RECIPE BOX').toUpperCase(),'eyebrow'),heading(recipe.name));
  if(guide.description)body.append(el('p',guide.description,'cook-description'));
  const list=el('ul',undefined,'cook-facts');
  const add=(name,text)=>{const li=el('li');li.append(icon(name,doc),el('span',text));list.append(li);};
  add('people',isFamily(recipe)?'Batch size: '+cookAmount(session.batch??1)+'×':f.servingsStated?(session.servings??f.baseServings)+' servings':'Servings not stated');
  add('clock',f.timeText);
  if(f.ovenF)add('oven',f.ovenF+'°F oven');
  body.append(list);
  if(f.incompleteVideo){const note=el('p',"This video didn't state every amount.",'cook-note');if(f.url){const a=el('a','Watch the video');a.href=f.url;a.target='_blank';a.rel='noopener noreferrer';note.append(' ',a);}body.append(note);}
  if(guide.editedNotice)body.append(el('p',guide.editedNotice+'. These steps come straight from your recipe text.','cook-note'));
  else if(guide.kind==='parsed')body.append(el('p','These steps come straight from the recipe text.','caption'));
  if(isFamily(recipe))body.append(el('p','The handwritten card stays in the Family tab exactly as written.','caption'));
  if(guide.before?.length)body.append(sourceBox('Before you start',guide.before));
  if(guide.conflicts?.length){const box=el('div',undefined,'cook-kitchen-note');box.append(el('p','Kitchen note','cook-label'));for(const c of guide.conflicts)box.append(el('p',c.text));body.append(box);}
  const s=getState().cookSessions?.[recipe.id];
  foot.append(primary(cookLabel(recipe,getState().cookSessions).replace('Cook again','Start cooking'),()=>{
   if(session.completed){restart(false);return;}
   if(session.view==='overview'&&session.step&&s)go('step');else go(hasOptions()?'options':'ingredients');
  }));
  if(s&&!s.completed)foot.append(btn('Start over',()=>restart(true),'text-button cook-reset'));
  if(guide.emptyMethod)body.append(el('p','No instructions saved. Add them in Edit recipe.','cook-note'));
 }
 function options(){
  body.append(el('p','OPTIONS','eyebrow'),heading('Choose how much to make'));
  if(scalable()){
   if(usesBatch()){
    const group=el('fieldset',undefined,'cook-choice');group.append(el('legend','Batch size'));
    for(const b of BATCHES){const label=el('label',undefined,'cook-radio'),input=el('input');input.type='radio';input.name='cook-batch';input.checked=(session.batch??1)===b;input.addEventListener('change',()=>{session.batch=b;persist();draw();});label.append(input,el('span',b===.5?'½×':b+'×'));group.append(label);}
    body.append(group);
   }else{
    const f=facts(),wrap=el('div',undefined,'cook-servings'),value=el('output',String(session.servings??f.baseServings),'cook-servings-value');value.setAttribute('aria-live','polite');
    const set=n=>{session.servings=Math.max(1,Math.min(100,n));persist();draw();};
    const less=btn('−',()=>set((session.servings??f.baseServings)-1)),more=btn('+',()=>set((session.servings??f.baseServings)+1));
    less.setAttribute('aria-label','Fewer servings');more.setAttribute('aria-label','More servings');
    wrap.append(el('span','Servings','cook-label'),less,value,more);body.append(wrap);
   }
   if(multiplier()!==1&&!usesBatch())body.append(el('p','Times and pan sizes are written for '+facts().baseServings+' servings. Go by the doneness cues.','cook-note'));
  }
  for(const v of guide.variations||[]){
   const group=el('fieldset',undefined,'cook-choice');group.append(el('legend',v.label));
   for(const o of v.options){const label=el('label',undefined,'cook-radio'),input=el('input');input.type='radio';input.name='cook-'+v.id;input.checked=(session.choices[v.id]||v.options[0].id)===o.id;input.addEventListener('change',()=>{session.choices={...session.choices,[v.id]:o.id};persist();draw();});label.append(input,el('span',o.label));group.append(label);}
   body.append(group);
  }
  foot.append(navBack('Back',()=>go('overview')),primary('Next: ingredients',()=>go('ingredients')));
 }
 function checkRow(item,list,onChange){
  const label=el('label',undefined,'cook-check'+(list.includes(item.id)?' checked':'')),box=el('input'),text=el('span',undefined,'cook-check-text');
  box.type='checkbox';box.checked=list.includes(item.id);
  text.append(el('strong',item.amountText,'cook-amount'),el('span',' '+item.name));
  if(item.original&&item.family)text.append(el('span','Card: '+item.original,'cook-original-line'));
  if(item.optional)text.append(el('span','Optional','cook-tag'));
  if(item.implied){text.append(el('span','Kitchen note','cook-tag cook-tag-note'));if(item.tip)text.append(el('span',item.tip,'cook-original-line'));}
  box.addEventListener('change',()=>{onChange(box.checked);label.classList.toggle('checked',box.checked);});
  label.append(box,text);return label;
 }
 function counter(done,total,noun){const wrap=el('div',undefined,'cook-count'),p=el('p',done+' of '+total+' '+noun,'cook-count-text'),bar=el('progress');bar.max=total||1;bar.value=done;bar.setAttribute('aria-label',done+' of '+total+' '+noun);wrap.append(p,bar);return wrap;}
 function ingredientList(container){
  const items=rows(),required=items.filter(r=>!r.optional);
  const count=()=>required.filter(r=>session.gathered.includes(r.id)).length;
  let meter=counter(count(),required.length,'gathered');container.append(meter);
  if(multiplier()!==1&&!usesBatch())container.append(el('p','Amounts are for '+(session.servings)+' servings.','caption'));
  const list=el('div',undefined,'cook-checklist');
  for(const r of items)list.append(checkRow({...r,amountText:r.family&&r.amount===null?'':r.text},session.gathered,on=>{session.gathered=toggle(session.gathered,r.id,on);persist();const next=counter(count(),required.length,'gathered');meter.replaceWith(next);meter=next;}));
  container.append(list);
 }
 function ingredients(){
  body.append(el('p','GATHER','eyebrow'),heading('Ingredients'));ingredientList(body);
  const hidden=applyChoices(guide,session.choices).hiddenRows,unplaced=(guide.unplaced||[]).filter(u=>!hidden.has(u.row));
  if(unplaced.length){const box=el('div',undefined,'cook-kitchen-note');box.append(el('p','Not used in a step','cook-label'));const names=ingredientRows(recipe);for(const u of unplaced)box.append(el('p',names[u.row].name+': '+u.reason));body.append(box);}
  foot.append(navBack('Back',()=>go(hasOptions()?'options':'overview')),primary(guide.equipment.length?'Next: equipment':'Start the steps',()=>guide.equipment.length?go('equipment'):startSteps()));
 }
 function equipment(){
  body.append(el('p','GATHER','eyebrow'),heading('Equipment'));
  const items=guide.equipment,count=()=>items.filter(e=>session.equipment.includes(e.id)).length;
  let meter=counter(count(),items.length,'ready');body.append(meter);
  const list=el('div',undefined,'cook-checklist');
  for(const e of items)list.append(checkRow({id:e.id,name:e.name,amountText:'',implied:e.basis==='implied',tip:e.tip},session.equipment,on=>{session.equipment=toggle(session.equipment,e.id,on);persist();const next=counter(count(),items.length,'ready');meter.replaceWith(next);meter=next;}));
  body.append(list);
  foot.append(navBack('Back',()=>go('ingredients')),primary('Start the steps',startSteps));
 }
 function startSteps(){
  const missing=rows().filter(r=>!r.optional&&!session.gathered.includes(r.id)).length;
  if(missing&&!warned){
   warned=true;const box=el('div',undefined,'cook-warning');box.setAttribute('role','alert');
   box.append(el('p',missing+(missing===1?' ingredient is':' ingredients are')+' not checked yet. You can start anyway.'));
   box.append(btn('Start anyway',()=>startSteps()));body.prepend(box);box.querySelector('button').focus();return;
  }
  if(guide.emptyMethod||!steps().length){go('ingredients');return;}
  const first=steps().find(s=>!session.done.includes(s.id))||steps()[0];go('step',first.id);
 }
 function segments(list,current){
  const bar=el('ol',undefined,'cook-segments');bar.setAttribute('aria-hidden','true');
  for(const s of list){const li=el('li');li.dataset.state=session.done.includes(s.id)?'done':s.id===current?'current':'todo';bar.append(li);}
  return bar;
 }
 function stepView(){
  const list=steps(),n=stepIndex();if(n<0){session.step=list[0]?.id;return stepView();}
  const s=list[n],view=resolveStep(recipe,s,multiplier());
  body.append(segments(list,s.id),el('p','Step '+(n+1)+' of '+list.length+(session.done.includes(s.id)?' · done':''),'cook-step-count'));
  {const p=photoFor(recipe,'technique',s.photo,s.id);if(p){const fig=el('figure',undefined,'cook-photo cook-step-photo'),img=el('img');img.src=p.src;img.alt=p.alt;img.decoding='async';fig.append(img);if(p.credit)fig.append(el('figcaption',p.credit,'cook-credit'));body.append(fig);}}
  const tools=el('div',undefined,'cook-step-tools');tools.append(btn('All ingredients',()=>openSheet('ingredients'),'secondary cook-tool'),btn('Cooking terms',()=>openSheet('terms'),'secondary cook-tool'));body.append(tools);
  body.append(heading(s.title,'h3'));
  const text=el('p',undefined,'cook-step-text');
  const seen=new Set(),exclude=ingredientRows(recipe).map(r=>r.name.replace(/\([^)]*\)|\[[^\]]*\]/g,'').replace(/^organic\s+/i,'').trim());
  for(const part of view.parts){if(part.type==='amount')text.append(el('strong',part.text,'cook-amount'));else text.append(...linkTerms(part.text,doc,{seen,exclude,onTerm:id=>openSheet('term',id)}));}
  body.append(text);
  if(s.parsed&&multiplier()!==1&&AMOUNT_IN_TEXT.test(s.text))body.append(el('p','Amounts in this sentence are for '+(usesBatch()?'the original batch':facts().baseServings+' servings')+'; use the amounts listed below.','cook-note'));
  if(multiplier()!==1&&!usesBatch())body.append(el('p','Times and pan sizes are written for '+facts().baseServings+' servings. Go by the doneness cues.','caption'));
  if(view.items.length){const box=el('div',undefined,'cook-step-items');box.append(el('p','For this step','cook-label'));const ul=el('ul');for(const i of view.items){const li=el('li');li.append(el('strong',i.text,'cook-amount'),' '+i.name+(i.optional?' (optional)':''));ul.append(li);}box.append(ul);body.append(box);}
  if(s.temp)body.append(el('p',(s.temp.for==='oven'?'Oven: ':s.temp.for==='inside'?'Inside temperature: ':'Oil: ')+s.temp.f+'°F','cook-temp'));
  for(const t of s.timers||[])body.append(timerBlock(s,t));
  if(s.tip){const box=el('div',undefined,'cook-kitchen-note');box.append(el('p','Kitchen note','cook-label'),el('p',s.tip));body.append(box);}
  const names=ingredientRows(recipe).map(r=>r.name),safety=safetyNotes(recipe,list.map(x=>({...x,plain:resolveStep(recipe,x,1).plain})),names).get(s.id)||[];
  for(const note of safety){const box=el('div',undefined,'cook-kitchen-note cook-safety');box.append(el('p','Kitchen note · Food safety','cook-label'),el('p',note));body.append(box);}
  if(n===list.length-1&&guide.notes?.length)body.append(sourceBox('From the recipe',guide.notes));
  const original=el('details',undefined,'cook-original'),lines=sourceLines(recipe);
  original.append(el('summary','Original wording'));for(const line of s.original)original.append(el('p',lines[line-1]));body.append(original);
  live.textContent='Step '+(n+1)+' of '+list.length+': '+s.title;
  foot.append(navBack('Back',()=>{if(n===0)go(guide.equipment.length?'equipment':'ingredients');else go('step',list[n-1].id);}),primary(n===list.length-1?'Complete step · finish':'Complete step',()=>completeStep(s.id)));
 }
 function completeStep(id){
  session.done=toggle(session.done,id,true);const list=steps(),n=list.findIndex(s=>s.id===id);
  if(n===list.length-1){session.completed=now();go('done');return;}
  go('step',list[n+1].id);
 }
 function done(){
  const list=steps();
  body.append(photo('hero'),el('p','DONE','eyebrow'),heading('Mission accomplished!'),el('p','You finished '+recipe.name+'.','cook-description'),el('p',list.filter(s=>session.done.includes(s.id)).length+' of '+list.length+' steps completed','cook-count-text'));
  live.textContent='Mission accomplished! '+recipe.name+' is done.';
  const status=el('p','','caption cook-copy-status');status.setAttribute('role','status');body.append(status);
  const copy=btn('Copy complete recipe',()=>Promise.resolve(copyText(recipeText(recipe,guide,{multiplier:multiplier(),servingsLabel:usesBatch()?'Batch size: '+cookAmount(multiplier())+'×':(session.servings??facts().baseServings)+' servings',choices:session.choices}))).then(ok=>{status.textContent=ok?'Complete recipe copied.':'Select the text in the box to copy it.';}));
  foot.append(btn('Make another batch',()=>restart(true)),copy,primary('Close',close));
 }
 function restart(ask){
  if(ask&&!win.confirm('Start '+recipe.name+' again? This clears its checkmarks, steps and timers. Other recipes are not affected.'))return;
  session={...newSession(guide,{servings:session.servings,batch:session.batch,choices:session.choices},now()),view:hasOptions()?'options':'ingredients'};warned=false;persist();draw();
 }

 // ---------- Timers ----------
 function timerBlock(step,t){
  const key=timerKey(step.id,t.id),box=el('div',undefined,'cook-timer');box.dataset.key=key;
  box.append(el('p',t.label,'cook-timer-label'),el('p','','cook-timer-clock'),el('p','','cook-timer-state'));
  const actions=el('div',undefined,'cook-timer-actions');box.append(actions,el('p','Keep this screen open to hear the alarm.','caption'));
  drawTimer(box,step,t);return box;
 }
 function drawTimer(box,step,t){
  const key=box.dataset.key,saved=session.timers[key],actions=box.querySelector('.cook-timer-actions'),at=now();
  actions.replaceChildren();
  const act=(text,fn,label)=>{const b=btn(text,()=>{unlockSound();fn(now());persist();drawTimer(box,step,t);updateClocks();},'secondary');b.setAttribute('aria-label',label+' — '+t.label);actions.append(b);};
  if(!saved){act('Start',n=>startTimer(session,key,{min:t.min,max:t.max,label:t.label,stepId:step.id},n),'Start timer');}
  else if(saved.status==='running'){act('Pause',n=>pauseTimer(session,key,n),'Pause timer');act('Reset',n=>resetTimer(session,key,n),'Reset timer');}
  else if(saved.status==='paused'){act('Resume',n=>resumeTimer(session,key,n),'Resume timer');act('Reset',n=>resetTimer(session,key,n),'Reset timer');}
  else{if(!saved.extended&&saved.max>saved.min)act('Add '+clock(saved.max-saved.min).replace(/:00$/,'')+' min',n=>extendTimer(session,key,n),'Add the rest of the time');act('Reset',n=>resetTimer(session,key,n),'Reset timer');}
  box.dataset.status=saved?.status||'ready';
 }
 function updateClocks(){
  if(!session)return;const at=now();
  for(const box of body.querySelectorAll('.cook-timer')){
   const t=session.timers[box.dataset.key],clockEl=box.querySelector('.cook-timer-clock'),state=box.querySelector('.cook-timer-state');
   const stepTimer=steps().flatMap(s=>(s.timers||[]).map(x=>[timerKey(s.id,x.id),x])).find(([k])=>k===box.dataset.key)?.[1];
   if(!t){clockEl.textContent=clock(stepTimer?.min||0);state.textContent=stepTimer&&stepTimer.max>stepTimer.min?'Starts at the low end: '+clock(stepTimer.min)+'.':'Ready.';continue;}
   clockEl.textContent=clock(secondsLeft(t,at));
   state.textContent=t.status==='running'?'Running':t.status==='paused'?'Paused':(!t.extended&&t.max>t.min?'Check it now. ':'Time is up. ')+finishedAgo(t,at)+'.';
   if((box.dataset.status||'')!==t.status){const step=steps().find(s=>s.id===t.stepId);if(step&&stepTimer)drawTimer(box,step,stepTimer);}
  }
 }
 function onTick(){
  const at=now(),sessions=getState().cookSessions||{};
  if(session){const finished=tick(session,at);if(finished.length){persist();for(const k of finished)alarm(recipe,session.timers[k]);}}
  for(const [id,s]of Object.entries(sessions)){if(recipe&&id===recipe.id)continue;const copy=structuredClone(s),finished=tick(copy,at);if(finished.length){persistOther(id,copy);const r=findRecipe(id);for(const k of finished)alarm(r,copy.timers[k],id);}}
  updateClocks();refreshStrip();
  if(!session&&!runningTimers(getState().cookSessions,at).some(x=>x.timer.status==='running'))stopTicker();
 }
 function startTicker(){if(!ticker)ticker=win.setInterval(onTick,250);}
 function stopTicker(){if(ticker){win.clearInterval(ticker);ticker=null;}}
 for(const type of ['visibilitychange','pageshow','focus'])win.addEventListener?.(type,()=>{if(doc.visibilityState!=='hidden'){onTick();if(dialog.open)keepAwake();}});
 function alarm(r,t,id=r?.id){
  if(!t)return;banner.replaceChildren();banner.hidden=false;
  const text=el('p',undefined,'cook-banner-text');text.append(el('strong','Timer done: '),(r?.name?r.name+' — ':'')+t.label+(t.max>t.min&&!t.extended?'. Check it now.':'.'));
  banner.append(text);
  if(!dialog.open||recipe?.id!==id||session?.step!==t.stepId)banner.append(btn('Go to step',()=>{banner.hidden=true;open(findRecipe(id),{step:t.stepId});}));
  banner.append(btn('Dismiss',()=>{banner.hidden=true;},'text-button'));
  if(!dialog.open){strip.classList.add('cook-strip-alert');}
  beep();win.navigator.vibrate?.([400,200,400,200,400]);
 }
 function unlockSound(){try{const A=win.AudioContext||win.webkitAudioContext;if(!A)return;audio||=new A();if(audio.state==='suspended')audio.resume();}catch{audio=null;}}
 function beep(){
  if(!audio)return;try{const start=audio.currentTime;for(let i=0;i<3;i++){const o=audio.createOscillator(),g=audio.createGain();o.frequency.value=880;g.gain.setValueAtTime(.0001,start+i*.6);g.gain.exponentialRampToValueAtTime(.4,start+i*.6+.02);g.gain.exponentialRampToValueAtTime(.0001,start+i*.6+.45);o.connect(g).connect(audio.destination);o.start(start+i*.6);o.stop(start+i*.6+.5);}}catch{}
 }
 // Timer strip on the main screen while the card is closed.
 function refreshStrip(){
  const items=runningTimers(getState().cookSessions,now()).filter(x=>!(dialog.open&&recipe?.id===x.recipeId));
  strip.hidden=!items.length;if(!items.length){strip.classList.remove('cook-strip-alert');return;}
  const first=items[0],r=findRecipe(first.recipeId);
  const text=(r?.name||'Recipe')+' · '+(first.timer.status==='done'?finishedAgo(first.timer,now()):clock(first.left)+(first.timer.status==='paused'?' paused':' left'))+(items.length>1?' · +'+(items.length-1)+' more':'');
  if(strip.dataset.text!==text){strip.dataset.text=text;strip.replaceChildren(icon('clock',doc),el('span',text));}
  strip.dataset.recipeId=first.recipeId;strip.dataset.step=first.timer.stepId;
 }
 strip.addEventListener('click',()=>{const r=findRecipe(strip.dataset.recipeId);if(r){banner.hidden=true;strip.classList.remove('cook-strip-alert');open(r,{step:strip.dataset.step});}});
 // Keep the screen awake while the card is open, where the browser supports it.
 async function keepAwake(){try{if(!wake&&win.navigator.wakeLock&&doc.visibilityState==='visible'){wake=await win.navigator.wakeLock.request('screen');wake.addEventListener('release',()=>{wake=null;});}}catch{wake=null;}}
 function releaseWake(){try{wake?.release();}catch{}wake=null;}
 // Bottom sheet for "All ingredients" (and Cooking terms in Stage 4). Closing returns to the same place.
 function openSheet(kind,id){
  sheetBody.replaceChildren();
  let focus=null;
  if(kind==='ingredients'){focus=el('h2','All ingredients','cook-heading');focus.tabIndex=-1;sheetBody.append(focus);ingredientList(sheetBody);}
  if(kind==='terms')focus=renderTermList(sheetBody,doc,{onPick:id=>openSheet('term',id)});
  if(kind==='term')focus=renderTerm(sheetBody,id,doc,{onList:()=>openSheet('terms'),photo:photoFor(recipe,'term',id)});
  if(!sheet.open)sheet.showModal();sheet.scrollTop=0;focus?.focus({preventScroll:true});
 }
 sheet.addEventListener('close',()=>{if(session&&session.view==='ingredients')draw();});
 function preload(){for(const kind of ['hero']){const p=photoFor(recipe,kind);if(p){const img=new win.Image();img.src=p.src;}}for(const s of guide.steps){const p=photoFor(recipe,'technique',s.photo,s.id);if(p){const img=new win.Image();img.src=p.src;}}}

 // Resume any timers left running from an earlier visit.
 if(runningTimers(getState().cookSessions,now()).length){onTick();startTicker();}
 return {open,close,isOpen:()=>dialog.open,refreshStrip,current:()=>recipe?.id||null,tick:onTick};
}
