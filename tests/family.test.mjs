import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFile} from 'node:fs/promises';
import {UPLOADED_FAMILY_TRANSCRIPTION,FAMILY_TRANSCRIPTION,FAMILY_RECIPES} from '../family-recipes.js';
import {familyRecipe,setFamilyChecked,validateFamilyChecklists} from '../family-model.js';
import {KEY,seed,load,save,migrate,validate} from '../model.js';
import {addRecipeIngredients} from '../recipe-model.js';
import {renderFamilyCards} from '../family-view.js';
const memory=()=>{const m=new Map();return {getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v)};};

test('uploaded source is byte-identical; app applies only the owner-approved photo transcription correction',()=>{
 assert.equal(createHash('sha256').update(UPLOADED_FAMILY_TRANSCRIPTION).digest('hex'),'cb8cc1990300f244829be4a3926a0934d80333c2be2c79ecd10a93168798fd3c');
 assert.equal(FAMILY_TRANSCRIPTION,UPLOADED_FAMILY_TRANSCRIPTION.replace('- 3/4 C + 3 T Crisco (4 T)','- 3/4 C + 2 T Crisco (14 T)'));
 assert.deepEqual(FAMILY_RECIPES.map(r=>r.name),['Pie Crust','Quincy Choco Chip Cookies','Peach Cobbler','Dutch Apple Pie','Best White Bread','Toffee Squares']);
 assert.ok(Object.isFrozen(FAMILY_RECIPES));for(const r of FAMILY_RECIPES){assert.ok(Object.isFrozen(r));assert.ok(Object.isFrozen(r.groceries));}
});
test('family checklists preserve original ambiguous measures, water and substitution notes',()=>{
 assert.equal(FAMILY_RECIPES[0].groceries[0],'3/4 C + 2 T Crisco (14 T)');
 assert.ok(FAMILY_RECIPES[0].groceries.includes('1/4 C. Hot Water'));
 assert.ok(FAMILY_RECIPES[2].groceries.includes('6 T. (heaping) Crisco [handwritten side note: 12 T]'));
 assert.deepEqual(FAMILY_RECIPES[5].alternatives,['I use Heath Toffee Chips.','I use milk choco chips (8 oz) instead of bars.']);
});
test('family checkbox changes only its own checklist, not grocery rotation or another recipe',()=>{
 const s=seed(),before=structuredClone(s);setFamilyChecked(s,FAMILY_RECIPES[0].id,0,true);
 const {familyChecklists,...afterRegular}=s,{familyChecklists:unused,...beforeRegular}=before;
 assert.deepEqual(afterRegular,beforeRegular);assert.deepEqual(familyChecklists,{[FAMILY_RECIPES[0].id]:[0]});
 setFamilyChecked(s,FAMILY_RECIPES[1].id,0,true);assert.deepEqual(s.familyChecklists[FAMILY_RECIPES[0].id],[0]);
 setFamilyChecked(s,FAMILY_RECIPES[0].id,0,false);assert.deepEqual(s.familyChecklists[FAMILY_RECIPES[0].id],[]);
 assert.deepEqual(s.familyChecklists[FAMILY_RECIPES[1].id],[0]);
});
test('family ticks survive save/reload and backup restore; repeated ticking is idempotent',()=>{
 const storage=memory(),s=seed(),id=FAMILY_RECIPES[5].id;setFamilyChecked(s,id,8,true);setFamilyChecked(s,id,8,true);save(storage,s);
 const restored=load(storage);assert.deepEqual(restored.familyChecklists[id],[8]);assert.deepEqual(migrate(JSON.parse(storage.getItem(KEY))),s);
});
test('existing v2 backups without family state retain all regular data',()=>{
 const storage=memory(),s=seed();delete s.familyChecklists;save(storage,s);assert.deepEqual(load(storage),s);
 setFamilyChecked(s,FAMILY_RECIPES[0].id,1,true);assert.deepEqual(s.familyChecklists[FAMILY_RECIPES[0].id],[1]);assert.equal(s.recipes.length,116);
 assert.ok(s.recipes.every(r=>!r.id.startsWith('family-')));assert.equal(s.meals.length,0);
});
test('invalid family checklist input is rejected before mutation and backup import',()=>{
 const s=seed(),before=structuredClone(s),id=FAMILY_RECIPES[0].id;
 for(const [key,index,checked]of [['unknown',0,true],[id,-1,true],[id,99,true],[id,0,'yes']])assert.throws(()=>setFamilyChecked(s,key,index,checked));
 assert.deepEqual(s,before);assert.throws(()=>validateFamilyChecklists({[id]:[0,0]}));assert.throws(()=>validate({...s,familyChecklists:{[id]:[999]}}));assert.throws(()=>validate({...s,familyChecklists:{unknown:[]}}));
});
test('original family cards cannot be passed through normal recipe ingredient additions',()=>{
 const s=seed(),before=structuredClone(s);assert.throws(()=>addRecipeIngredients(s,familyRecipe(FAMILY_RECIPES[0].id),1,()=> 'bad'));
 assert.deepEqual(s,before);
});

// Minimal DOM fixture exercises actual card controls and error rollback without a browser dependency.
class Node {
 constructor(tag,doc){this.tag=tag;this.ownerDocument=doc;this.children=[];this.dataset={};this.attrs={};this.listeners={};this.textContent='';this.open=false;this.checked=false;this.classes=new Set();this.classList={toggle:(c,on)=>on?this.classes.add(c):this.classes.delete(c)};}
 append(...nodes){this.children.push(...nodes);}
 replaceChildren(...nodes){this.children=[...nodes];}
 setAttribute(key,value){this.attrs[key]=value;}
 addEventListener(type,fn){this.listeners[type]=fn;}
 querySelectorAll(selector){const descendants=this.children.flatMap(c=>[c,...c.querySelectorAll(selector)]);return descendants.filter(c=>selector==='details[open]'&&c.tag==='details'&&c.open);}
}
const descendants=node=>node.children.flatMap(c=>[c,...descendants(c)]);
test('rendered recipe controls save ticks, keep disclosures open, and roll back failed saves',()=>{
 const doc={createElement:tag=>new Node(tag,doc)},root=new Node('div',doc),s=seed();let fail=false;
 renderFamilyCards(root,[FAMILY_RECIPES[0]],s,(id,index,value)=>{if(fail)return null;setFamilyChecked(s,id,index,value);return s;});
 assert.equal(root.children[0].dataset.familyRecipeId,FAMILY_RECIPES[0].id);
 assert.ok(!descendants(root).some(n=>n.tag==='button'||n.tag==='select'));
 const grocery=descendants(root).find(n=>n.dataset.familyDetail?.endsWith('-groceries'));grocery.open=true;
 const checkbox=descendants(root).find(n=>n.tag==='input');checkbox.checked=true;checkbox.listeners.change();
 assert.deepEqual(s.familyChecklists[FAMILY_RECIPES[0].id],[0]);assert.ok(descendants(root).some(n=>n.textContent==='1 of 6 checked · saved for this recipe only'));assert.equal(grocery.open,true);
 fail=true;checkbox.checked=false;checkbox.listeners.change();assert.equal(checkbox.checked,true);
 renderFamilyCards(root,[FAMILY_RECIPES[0]],s,()=>null);assert.equal(descendants(root).find(n=>n.dataset.familyDetail?.endsWith('-groceries')).open,true);
 assert.equal(descendants(root).find(n=>n.tag==='input').checked,true);
});
test('offline build includes family content, constraints and card renderer',async()=>{
 const sw=await readFile('sw.js','utf8'),build=await readFile('build.mjs','utf8'),app=await readFile('app.js','utf8');
 for(const file of ['family-recipes.js','family-model.js','family-view.js']){assert.ok(sw.includes(file));assert.ok(build.includes(file));}
 assert.match(await readFile('ui.js','utf8'),/data-tab/);assert.match(await readFile('index.html','utf8'),/data-tab="family"/);assert.ok(!app.includes('innerHTML'));
});

test('each family card has its matching original photos, with byte-exact files and offline coverage',async()=>{
 assert.deepEqual(FAMILY_RECIPES.map(r=>r.photos.length),[1,1,2,1,2,1]);
 const hashes={"family-photos/dutch-apple-pie-1.jpg": "b5c31073c7b1f0c82afd351e6876fdfc52017eaf836b4f4077e92c200a5052a5", "family-photos/peach-cobbler-1.jpg": "876fbb0a8b058fe58b0810be2e75cccc1ac2c6daf12fb9b72387894146742cef", "family-photos/peach-cobbler-2.jpg": "ea53a2d06982f955b9c7268da3c1de13e9926337e70d2dcf32245612293e2e4f", "family-photos/pie-crust-1.jpg": "1654b66296ea8e321baddeae2cd68c5b66d27a95a09407896a8119e35de1534e", "family-photos/quincy-cookies-1.jpg": "9aa6fcbd956d446a7a79cb4da576b1b28003415d4f910bed5f845a55c973c5ea", "family-photos/toffee-squares-1.jpg": "37ef99b905a00e226ffa5314e7de8d402afbe13741e4dd919cae2e061956246f", "family-photos/white-bread-1.jpg": "7aa87bc773b4e87e22caa760700c4624c5368459fa9abd7dbb42c74072b6b71c", "family-photos/white-bread-2.jpg": "16b9a9507cf4377c697c54f90c33579f08eb7a7417d20d155bb53347c58d996d"};
 const sw=await readFile('sw.js','utf8');
 for(const recipe of FAMILY_RECIPES)for(const photo of recipe.photos){
  assert.equal(createHash('sha256').update(await readFile(photo.src)).digest('hex'),hashes[photo.src]);
  assert.ok(sw.includes(photo.src));
 }
 assert.ok(FAMILY_RECIPES[2].photos.every(p=>p.src.includes('peach-cobbler')));
 assert.ok(FAMILY_RECIPES[4].photos.every(p=>p.src.includes('white-bread')));
});
