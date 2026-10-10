import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {seed,add,save,load,CATEGORIES} from '../model.js';
import {addRecipeIngredients} from '../recipe-model.js';
import {CATEGORY_UI,categoryBadge,setupTabs,updateTabs} from '../ui.js';

const memory=()=>{const values=new Map();return {getItem:k=>values.get(k)??null,setItem:(k,v)=>values.set(k,v)};};
const blank=()=>{const s=seed();s.lists={Costco:[],Sprouts:[]};return s;};
const recipe={name:'Test dinner',ingredients:'Carrots | 2 | lb\nWater | 1 | cup\nBlack pepper | 1 | tsp'};
let id=0;const makeId=()=>`ui-test-${id++}`;

test('explicit recipe targets preserve store selection, separate quantities and store category memory',()=>{
 const s=blank();s.store='Costco';s.categoryMemory['Sprouts:carrots']='Frozen';
 add(s,{name:'Carrots',amount:7,unit:'each',checked:true,notes:'Keep this'},makeId());const costco=structuredClone(s.lists.Costco);
 const first=addRecipeIngredients(s,recipe,2,makeId,'Sprouts');
 assert.equal(s.store,'Costco');assert.deepEqual(s.lists.Costco,costco);assert.equal(first.added,2);
 const carrot=s.lists.Sprouts.find(i=>i.name==='Carrots');assert.equal(carrot.amount,4);assert.equal(carrot.category,'Frozen');
 assert.ok(s.catalog.some(c=>c.store==='Sprouts'&&c.name==='Carrots'));assert.ok(!s.lists.Sprouts.some(i=>i.name==='Water'));
 carrot.checked=true;assert.equal(addRecipeIngredients(s,recipe,3,makeId,'Sprouts').existing,2);assert.equal(carrot.amount,6);assert.equal(carrot.checked,false);
 addRecipeIngredients(s,recipe,1,makeId,'Costco');assert.equal(s.lists.Costco[0].amount,7);assert.equal(s.lists.Costco[0].notes,'Keep this');assert.equal(s.lists.Costco[0].checked,false);
 const storage=memory();save(storage,s);assert.deepEqual(load(storage),s);
});
test('invalid store fails without mutation and pantry Have skips ingredients for either explicit destination',()=>{
 const s=blank(),before=structuredClone(s);assert.throws(()=>addRecipeIngredients(s,recipe,1,makeId,'Unknown'));assert.deepEqual(s,before);
 s.pantry.push({name:'Carrots',stock:'have'});for(const store of ['Costco','Sprouts'])assert.equal(addRecipeIngredients(s,recipe,1,makeId,store).skipped,1);
 assert.ok(![...s.lists.Costco,...s.lists.Sprouts].some(i=>i.name==='Carrots'));
});

// Native DOM contract fixture for controls; it does not claim browser layout verification.
class Element {
 constructor(tag,doc){this.tagName=tag.toUpperCase();this.ownerDocument=doc;this.children=[];this.attrs={};this.dataset={};this.listeners={};this._text='';this.value='';this.open=false;this.checked=false;this.hidden=false;this.className='';this.classList={toggle:(name,on)=>{const c=new Set(this.className.split(' ').filter(Boolean));if(on)c.add(name);else c.delete(name);this.className=[...c].join(' ');}};}
 set textContent(v){this._text=String(v);this.children=[];}get textContent(){return this._text+this.children.map(c=>c.textContent).join('');}
 append(...nodes){for(const n of nodes){if(this.tagName==='SELECT'&&!this.children.length)this.value=n.value||n.textContent;this.children.push(n);n.parent=this;}}
 prepend(...nodes){this.children.unshift(...nodes);for(const n of nodes)n.parent=this;}
 replaceChildren(...nodes){this.children=[];this._text='';this.append(...nodes);}
 setAttribute(k,v){this.attrs[k]=String(v);if(k==='id')this.id=v;if(k==='class')this.className=v;if(k.startsWith('data-'))this.dataset[k.slice(5).replace(/-([a-z])/g,(_,c)=>c.toUpperCase())]=v;if(k==='value')this.value=v;if(k==='hidden')this.hidden=true;}
 removeAttribute(k){delete this.attrs[k];}
 addEventListener(type,fn){(this.listeners[type]||=[]).push(fn);}
 dispatch(type,event={}){for(const fn of this.listeners[type]||[])fn({target:this,preventDefault(){},...event});}
 click(){if(!this.disabled)this.dispatch('click');}focus(){this.ownerDocument.activeElement=this;}
 querySelectorAll(selector){const found=[];for(const c of this.children){if(c.matches(selector))found.push(c);found.push(...c.querySelectorAll(selector));}return found;}
 querySelector(selector){return this.querySelectorAll(selector)[0]||null;}
 matches(selector){if(selector[0]==='.')return selector.slice(1).split('.').every(c=>this.className.split(' ').includes(c));const m=selector.match(/^\[([^=\]]+)(?:="([^"]*)")?\]$/);if(m)return m[2]===undefined?Object.hasOwn(this.attrs,m[1]):this.attrs[m[1]]===m[2];if(selector==='input[type="number"]')return this.tagName==='INPUT'&&this.type==='number';if(selector==='details[open]')return this.tagName==='DETAILS'&&this.open;return this.tagName===selector.toUpperCase();}
}
function documentFixture(html){
 const doc={createElement:tag=>new Element(tag,doc),createElementNS:(_,tag)=>new Element(tag,doc)};
 const root=new Element('document',doc),stack=[root],voids=new Set(['meta','link','input','img','br','hr']);
 for(const token of html.match(/<[^>]+>|[^<]+/g)||[]){
  if(token.startsWith('</')){if(stack.length>1)stack.pop();continue;}if(token.startsWith('<!'))continue;
  if(token.startsWith('<')){const tag=token.match(/^<([\w-]+)/)?.[1];if(!tag)continue;const node=doc.createElement(tag);for(const m of token.matchAll(/([\w-]+)(?:="([^"]*)")?/g)){if(m.index<=tag.length+1)continue;node.setAttribute(m[1],m[2]||'');}stack.at(-1).append(node);if(!voids.has(tag))stack.push(node);}else stack.at(-1)._text+=token;
 }
 doc.querySelectorAll=s=>root.querySelectorAll(s);doc.querySelector=s=>root.querySelector(s);doc.getElementById=id=>root.querySelector(`[id="${id}"]`);doc.body=doc.querySelector('body');for(const select of doc.querySelectorAll('select')){const option=select.children.find(o=>Object.hasOwn(o.attrs,'selected'))||select.children[0];select.value=option?(option.attrs.value??option.textContent):'';}return doc;
}

test('tabs support click, keyboard wrap, Home/End, one selected tab and one visible panel',()=>{
 const doc=documentFixture(['list','catalog','pantry','meals','family'].map(name=>`<button data-tab="${name}"></button><section id="pane-${name}"></section>`).join(''));
 setupTabs(doc,name=>updateTabs(doc,name));updateTabs(doc,'list');const tabs=doc.querySelectorAll('[data-tab]');
 tabs[0].dispatch('keydown',{key:'ArrowLeft'});assert.equal(doc.activeElement,tabs[4]);assert.equal(tabs[4].attrs['aria-selected'],'true');
 tabs[4].dispatch('keydown',{key:'ArrowRight'});assert.equal(doc.activeElement,tabs[0]);tabs[0].dispatch('keydown',{key:'End'});assert.equal(doc.activeElement,tabs[4]);tabs[4].dispatch('keydown',{key:'Home'});assert.equal(doc.activeElement,tabs[0]);
 tabs[3].click();assert.equal(tabs.filter(b=>b.tabIndex===0).length,1);assert.equal(doc.getElementById('pane-meals').hidden,false);assert.equal(doc.getElementById('pane-list').hidden,true);
});
test('all categories have an icon and explicit readable text, not color-only labels',()=>{
 const doc=documentFixture('');assert.deepEqual(Object.keys(CATEGORY_UI),CATEGORIES);
 for(const category of CATEGORIES){const badge=categoryBadge(category,doc);assert.equal(badge.textContent,category);assert.equal(badge.children[0].attrs['aria-hidden'],'true');assert.ok(badge.children[0].children.length>0);}
});
test('category and action text colors meet 4.5:1 contrast; offline assets include the UI module',async()=>{
 const css=await readFile('styles.css','utf8'),colors=Object.fromEntries([...css.matchAll(/--([\w-]+):\s*(#[\da-f]{3}(?:[\da-f]{3})?)(?=;)/g)].map(m=>[m[1],m[2]]));
 const luminance=hex=>{const full=hex.length===4?'#'+[...hex.slice(1)].map(c=>c+c).join(''):hex;return [0.2126,0.7152,0.0722].reduce((sum,weight,index)=>{const x=parseInt(full.slice(1+index*2,3+index*2),16)/255;return sum+weight*(x<=0.04045?x/12.92:((x+0.055)/1.055)**2.4);},0);};
 const ratio=(a,b)=>{const [lo,hi]=[luminance(colors[a]),luminance(colors[b])].sort((a,b)=>a-b);return (hi+.05)/(lo+.05);};
 for(const [name]of Object.values(CATEGORY_UI))assert.ok(ratio(name,name+'-soft')>=4.5,name);
 for(const [a,b]of [['white','accent'],['white','costco'],['ink','paper'],['muted','paper']])assert.ok(ratio(a,b)>=4.5,a+' on '+b);
 assert.match(await readFile('sw.js','utf8'),/'\.\/ui.js'/);assert.match(await readFile('build.mjs','utf8'),/'ui.js'/);
});

test('actual app store buttons, meal calendar, reload and Family isolation work through DOM controls',async()=>{
 const html=await readFile('index.html','utf8'),storage=memory(),s=blank();s.meals=[{id:'meal',date:'2026-10-10',recipeId:s.recipes[0].id}];save(storage,s);
 const globals={document:globalThis.document,window:globalThis.window,navigator:Object.getOwnPropertyDescriptor(globalThis,'navigator'),localStorage:globalThis.localStorage};
 const boot=async suffix=>{globalThis.document=documentFixture(html);globalThis.window={addEventListener(){}};Object.defineProperty(globalThis,'navigator',{value:{},configurable:true});globalThis.localStorage=storage;await import('../app.js?test='+suffix);return globalThis.document;};
 try{
  let doc=await boot('one'),cards=doc.getElementById('recipes').children;assert.equal(cards.length,32);
  const batch=cards[0].querySelector('input[type="number"]');batch.value='8';batch.dispatch('input');const buttons=cards[0].querySelectorAll('button'),sprouts=buttons.find(b=>b.attrs['aria-label']?.endsWith('to Sprouts'));assert.ok(sprouts);sprouts.click();
  let after=load(storage);assert.equal(after.store,'Costco');assert.equal(after.lists.Costco.length,0);assert.ok(after.lists.Sprouts.length>0);const sproutsCount=after.lists.Sprouts.length;
  assert.match(doc.getElementById('status').textContent,/Sprouts:/);assert.equal(doc.getElementById('recipes').children[0].querySelector('input[type="number"]').value,8);assert.equal(doc.activeElement.attrs['aria-label'].endsWith('to Sprouts'),true);doc.getElementById('recipes').children[0].querySelectorAll('button').find(b=>b.attrs['aria-label']?.endsWith('to Sprouts')).click();assert.equal(load(storage).lists.Sprouts.length,sproutsCount);
  doc.getElementById('recipes').children[0].querySelectorAll('button').find(b=>b.attrs['aria-label']?.endsWith('to Costco')).click();assert.equal(load(storage).lists.Costco[0].amount,load(storage).lists.Sprouts[0].amount);doc.getElementById('meal-list-costco').click();after=load(storage);assert.ok(after.lists.Costco.length>0);assert.equal(after.lists.Sprouts.length,sproutsCount);
  const collection=doc.getElementById('recipe-collection');collection.value='AIP Meals';collection.dispatch('input');
  let aipCards=doc.getElementById('recipes').children;assert.equal(aipCards.length,10);assert.ok(aipCards.every(c=>c.textContent.includes('Core AIP Elimination')));
  for(const c of aipCards){assert.ok(c.querySelector('pre').textContent);assert.match(c.querySelector('.recipe-instructions').textContent,/^1\. /);}
  const protein=doc.getElementById('recipe-protein');protein.value='Pork';protein.dispatch('input');assert.equal(doc.getElementById('recipes').children.length,1);assert.match(doc.getElementById('recipes').textContent,/Carnitas/);
  protein.value='all';protein.dispatch('input');aipCards=doc.getElementById('recipes').children;
  const original=aipCards[0].querySelector('pre').textContent,servings=aipCards[0].querySelector('input[type="number"]');servings.value='8';servings.dispatch('input');
  assert.match(aipCards[0].querySelector('.recipe-ingredients').textContent,/4 lb/);assert.equal(aipCards[0].querySelector('pre').textContent,original);
  for(const card of [aipCards[0],aipCards[2]]){const select=card.querySelector('input');select.checked=true;select.dispatch('change');}
  assert.match(doc.getElementById('selection-count').textContent,/2/);assert.match(doc.getElementById('selection-preview').textContent,/4 sprig \+ 2 tbsp/);
  const beforeAipCostco=structuredClone(load(storage).lists.Costco);doc.getElementById('selected-sprouts').click();assert.deepEqual(load(storage).lists.Costco,beforeAipCostco);
  const afterAipSprouts=structuredClone(load(storage).lists.Sprouts);doc.getElementById('selected-sprouts').click();assert.deepEqual(load(storage).lists.Sprouts,afterAipSprouts);
  doc.getElementById('selected-costco').click();assert.deepEqual(load(storage).lists.Sprouts,afterAipSprouts);
  collection.value='Healthy Meals';collection.dispatch('input');assert.equal(doc.getElementById('recipes').children.length,10);
  after=load(storage);
  const familyBefore=structuredClone(after.lists);doc.getElementById('tab-family').click();assert.equal(doc.getElementById('pane-family').hidden,false);assert.equal(doc.getElementById('family-recipes').querySelectorAll('button').length,0);
  const tick=doc.getElementById('family-recipes').querySelector('input');tick.checked=true;tick.dispatch('change');assert.deepEqual(load(storage).lists,familyBefore);
  const saved=load(storage);doc=await boot('reload');assert.deepEqual(load(storage),saved);assert.equal(doc.getElementById('family-recipes').querySelector('input').checked,true);
  for(const tab of doc.querySelectorAll('[data-tab]')){assert.equal(tab.attrs.role,'tab');assert.equal(doc.getElementById('pane-'+tab.dataset.tab).attrs.role,'tabpanel');}
 }finally{globalThis.document=globals.document;globalThis.window=globals.window;globalThis.localStorage=globals.localStorage;if(globals.navigator)Object.defineProperty(globalThis,'navigator',globals.navigator);else delete globalThis.navigator;}
});
