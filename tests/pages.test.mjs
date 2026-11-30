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
