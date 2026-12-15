import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile,readdir,stat} from 'node:fs/promises';
import {HERO_PHOTOS,TECHNIQUE_PHOTOS,STEP_PHOTOS,TERM_PHOTOS,PHOTO_LICENSES,creditLine,photoFor} from '../photo-credits.js';
import {STARTER_RECIPES} from '../starter-recipes.js';
import {HEALTHY_RECIPES} from '../healthy-recipes.js';
import {AIP_RECIPES} from '../aip-recipes.js';
import {FACEBOOK_RECIPES} from '../facebook-recipes.js';
import {FAMILY_RECIPES} from '../family-recipes.js';
import {GUIDES} from '../guides/index.js';
import {termById} from '../glossary.js';

const ALL=[...STARTER_RECIPES,...HEALTHY_RECIPES,...AIP_RECIPES,...FACEBOOK_RECIPES,...FAMILY_RECIPES];
const root=new URL('../',import.meta.url);
const SITES={Pexels:/^https:\/\/www\.pexels\.com\/photo\//,Unsplash:/^https:\/\/unsplash\.com\/photos\//,Pixabay:/^https:\/\/pixabay\.com\//,'Wikimedia Commons':/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/,Gemini:/^https:\/\/gemini\.google\.com\//,ChatGPT:/^https:\/\/chatgpt\.com\//};
const COMMONS_OK=/^(Public domain|CC0|CC BY \d\.\d)$/;

// JPEG width and height from the frame header, so the size rule is checked on the real file.
export function jpegSize(buf){
 if(buf[0]!==0xFF||buf[1]!==0xD8)return null;
 for(let i=2;i<buf.length;){
  if(buf[i]!==0xFF){i++;continue;}const marker=buf[i+1],len=buf.readUInt16BE(i+2);
  if(marker>=0xC0&&marker<=0xCF&&![0xC4,0xC8,0xCC].includes(marker))return {height:buf.readUInt16BE(i+5),width:buf.readUInt16BE(i+7)};
  i+=2+len;
 }
 return null;
}
export function entryProblems(e,{width,height,maxBytes},buf){
 const p=[];
 for(const k of ['file','shows','source','site','license','date','kind'])if(typeof e[k]!=='string'||!e[k].trim())p.push('missing '+k);
 if(!['stock','generated'].includes(e.kind))p.push('kind must be stock or generated');
 if(!SITES[e.site])p.push('site not allowed: '+e.site);else if(!SITES[e.site].test(e.source||''))p.push('source is not a '+e.site+' photo page');
 if(e.kind==='stock'&&!PHOTO_LICENSES[e.site])p.push('stock photo from a site with no recorded license');
 if(e.kind==='stock'&&!e.photographer)p.push('missing photographer');
 if(e.kind==='generated'&&!['Gemini','ChatGPT'].includes(e.site))p.push('generated photo must name Gemini or ChatGPT');
 if(e.kind==='stock'&&['Gemini','ChatGPT'].includes(e.site))p.push('Gemini/ChatGPT images are generated, not stock');
 if(e.site==='Wikimedia Commons'&&!COMMONS_OK.test(e.license))p.push('Commons license must be public domain, CC0 or CC BY');
 if(!/^\d{4}-\d{2}-\d{2}$/.test(e.date||''))p.push('date is not YYYY-MM-DD');
 if((e.shows||'').length<12)p.push('alt text too short');
 if(buf){const size=jpegSize(buf);if(!size)p.push('not a JPEG');else if(size.width!==width||size.height!==height)p.push('is '+size.width+'×'+size.height+', expected '+width+'×'+height);if(buf.length>maxBytes)p.push('is '+Math.round(buf.length/1024)+' KB, over '+maxBytes/1024+' KB');}
 return p;
}
const HERO={width:1200,height:900,maxBytes:140*1024},TECH={width:900,height:675,maxBytes:90*1024};
async function check(entries,rules,folder){
 const problems=[];
 for(const [key,e]of Object.entries(entries)){
  if(!e.file?.startsWith('recipe-photos/'+folder+'/'))problems.push(key+': file must be under recipe-photos/'+folder+'/');
  let buf=null;try{buf=await readFile(new URL(e.file,root));}catch{problems.push(key+': file missing '+e.file);}
  for(const p of entryProblems(e,rules,buf))problems.push(key+': '+p);
 }
 const files=(await readdir(new URL('recipe-photos/'+folder+'/',root))).filter(f=>!f.startsWith('.'));
 const listed=new Set(Object.values(entries).map(e=>e.file.split('/').pop()));
 for(const f of files)if(!listed.has(f))problems.push(folder+'/'+f+' has no credit entry');
 return problems;
}

// Failure caught: a photo shipped without its source, license or photographer, at the wrong size, or too heavy.
test('every hero photo is a credited 1200×900 JPEG of at most 140 KB for a real recipe',async()=>{
 const problems=await check(HERO_PHOTOS,HERO,'hero');
 for(const id of Object.keys(HERO_PHOTOS))if(!ALL.some(r=>r.id===id))problems.push(id+': no such recipe');
 for(const [id,e]of Object.entries(HERO_PHOTOS))if(e.file!=='recipe-photos/hero/'+id+'.jpg')problems.push(id+': file should be recipe-photos/hero/'+id+'.jpg');
 assert.deepEqual(problems,[]);
});
test('every technique photo is a credited 900×675 JPEG of at most 90 KB, and every link to one is real',async()=>{
 const problems=await check(TECHNIQUE_PHOTOS,TECH,'technique');
 for(const [key,slug]of Object.entries(STEP_PHOTOS)){
  const [id,step]=key.split('/');if(!TECHNIQUE_PHOTOS[slug])problems.push(key+': no technique photo '+slug);
  if(!GUIDES[id]?.steps.some(s=>s.id===step))problems.push(key+': no such hand-written step');
 }
 for(const [term,slug]of Object.entries(TERM_PHOTOS)){if(!termById(term))problems.push(term+': no such cooking term');if(!TECHNIQUE_PHOTOS[slug])problems.push(term+': no technique photo '+slug);}
 assert.deepEqual(problems,[]);
});
// Failure caught: one stock photo standing in for two different recipes.
test('no photo file is used for two recipes or two techniques',async()=>{
 const {createHash}=await import('node:crypto'),seen=new Map(),dupes=[];
 for(const e of [...Object.values(HERO_PHOTOS),...Object.values(TECHNIQUE_PHOTOS)]){const h=createHash('sha256').update(await readFile(new URL(e.file,root))).digest('hex');if(seen.has(h))dupes.push(seen.get(h)+' = '+e.file);else seen.set(h,e.file);}
 const sources=new Map();for(const e of Object.values(HERO_PHOTOS).filter(e=>e.kind==="stock")){if(sources.has(e.source))dupes.push(sources.get(e.source)+' and '+e.file+' share '+e.source);sources.set(e.source,e.file);}
 assert.deepEqual(dupes,[]);
});
// Failure caught: the photo library outgrowing the budget, or a photo in the install list (one failed download breaks the install).
test('photos stay within 25 MB and are cached on first view, not at install',async()=>{
 let total=0;for(const folder of ['hero','technique'])for(const f of await readdir(new URL('recipe-photos/'+folder+'/',root)))total+=(await stat(new URL('recipe-photos/'+folder+'/'+f,root))).size;
 assert.ok(total<=25*1024*1024,'photos total '+Math.round(total/1048576)+' MB');
 const sw=await readFile(new URL('sw.js',root),'utf8');assert.ok(!/recipe-photos\/(hero|technique)\//.test(sw),'no hero or technique photo in ASSETS');
 assert.match(sw,/'\.\/photo-credits\.js'/);
});
// Failure caught: an old blanket caption that calls every picture AI-generated, or a stock credit that says AI.
test('captions describe each picture truthfully',async()=>{
 const html=await readFile(new URL('index.html',root),'utf8');assert.ok(!/Food images are AI-generated/.test(html));
 assert.equal(creditLine({kind:'stock',photographer:'Ana Lee',site:'Pexels'}),'Photo: Ana Lee / Pexels');
 assert.equal(creditLine({kind:'stock',photographer:'J. Doe',site:'Wikimedia Commons',license:'CC BY 4.0'}),'Photo: J. Doe / Wikimedia Commons (CC BY 4.0)');
 assert.equal(creditLine({kind:'generated',site:'Gemini'}),'AI-generated image (Gemini)');
 assert.equal(photoFor({id:'no-such-recipe'},'hero'),null);
});
// Failure caught: the entry checks passing a bad entry.
test('the photo entry check reports each kind of bad entry',()=>{
 const good={file:'recipe-photos/hero/x.jpg',shows:'A plate of beef enchiladas',source:'https://www.pexels.com/photo/123/',photographer:'A',site:'Pexels',license:'Pexels License',date:'2026-12-14',kind:'stock'};
 assert.deepEqual(entryProblems(good,HERO,null),[]);
 assert.match(entryProblems({...good,source:'https://www.someblog.com/x.jpg'},HERO,null).join(),/not a Pexels photo page/);
 assert.match(entryProblems({...good,site:'Google Images'},HERO,null).join(),/site not allowed/);
 assert.match(entryProblems({...good,site:'Wikimedia Commons',source:'https://commons.wikimedia.org/wiki/File:X.jpg',license:'CC BY-SA 4.0'},HERO,null).join(),/public domain, CC0 or CC BY/);
 assert.match(entryProblems({...good,kind:'generated'},HERO,null).join(),/must name Gemini or ChatGPT/);
 const jpeg=Buffer.from([0xFF,0xD8,0xFF,0xC0,0,17,8,3,132,4,176,3,1,0x22,0,2,0x11,1,3,0x11,1,0xFF,0xD9]);
 assert.deepEqual(jpegSize(jpeg),{width:1200,height:900});assert.deepEqual(entryProblems(good,HERO,jpeg),[]);
 assert.match(entryProblems(good,TECH,jpeg).join(),/expected 900×675/);
});
