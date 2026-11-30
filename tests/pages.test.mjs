import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';

// GitHub Pages serves this app from /grocery-tracker/, not from the site root.

test('manifest id, start_url and scope stay relative so the installed app opens under /grocery-tracker/',async()=>{
  const m=JSON.parse(await readFile('manifest.webmanifest','utf8'));
  assert.equal(m.id,'./');
  assert.equal(m.start_url,'./');
  assert.equal(m.scope,'./');
  for(const icon of m.icons)assert.ok(!icon.src.startsWith('/'),`icon ${icon.src} is root-relative`);
});

test('page links and service-worker cache entries are relative, never root paths',async()=>{
  const html=await readFile('index.html','utf8'),sw=await readFile('sw.js','utf8');
  const links=[...html.matchAll(/\b(?:href|src)="([^"]*)"/g)].map(m=>m[1]);
  assert.ok(links.length>=5,'expected page links to scan');
  for(const link of links)assert.ok(!link.startsWith('/'),`index.html link ${link} is root-relative`);
  const assets=JSON.parse(sw.match(/const ASSETS=(\[[^\]]*\])/)[1].replaceAll("'",'"'));
  assert.ok(assets.length>=30,'expected service-worker assets to scan');
  for(const asset of assets)assert.ok(asset.startsWith('./'),`sw.js asset ${asset} is not relative`);
});

// Pages cannot send headers, so the policy vercel.json used to send lives in <meta> tags.
// frame-ancestors and X-Content-Type-Options cannot be set by <meta>; that is an accepted limit.
const CSP="default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' blob: data:; connect-src 'self'; object-src 'none'; base-uri 'self'";

test('index.html carries the content security policy and no-referrer policy before any resource loads',async()=>{
  const html=await readFile('index.html','utf8');
  const head=html.slice(0,html.indexOf('<link'));
  assert.ok(head.includes(`<meta http-equiv="Content-Security-Policy" content="${CSP}">`),'CSP meta missing or changed');
  assert.ok(head.includes('<meta name="referrer" content="no-referrer">'),'referrer meta missing');
  assert.ok(!html.includes('frame-ancestors'),'frame-ancestors is ignored in <meta> and logs a console error');
  assert.equal((html.match(/Content-Security-Policy/g)||[]).length,1);
});

test('secret and local-only files can never be committed to the public repo',async()=>{
  const {execFileSync}=await import('node:child_process');
  for(const path of ['.household-code.local','firestore.rules.local','.env','.env.production','.vercel/project.json']){
    const out=execFileSync('git',['check-ignore','--no-index','-v',path],{encoding:'utf8'}).trim();
    assert.ok(out.length>0,`${path} is not ignored`);
  }
});

test('Pages workflow deploys main only after tests and build pass',async()=>{
  const wf=await readFile('.github/workflows/deploy.yml','utf8');
  assert.match(wf,/on:\s*\n\s*push:\s*\n\s*branches: \[main\]/);
  const order=['npm test','npm run build','actions/upload-pages-artifact','actions/deploy-pages'].map(step=>{const at=wf.indexOf(step);assert.ok(at>=0,`workflow is missing ${step}`);return at;});
  assert.deepEqual([...order].sort((a,b)=>a-b),order,'tests and build must run before upload and deploy');
  assert.match(wf,/path: dist\b/);
  assert.match(wf,/needs: build/);
});
