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
