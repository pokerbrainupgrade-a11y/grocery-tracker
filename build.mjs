import {mkdir,copyFile,cp} from 'node:fs/promises';
await mkdir('dist',{recursive:true});
for(const file of ['index.html','styles.css','app.js','ui.js','model.js','recipe-model.js','starter-recipes.js','healthy-recipes.js','aip-recipes.js','recipe-requirements.js','recipe-metadata.js','family-recipes.js','family-model.js','family-view.js','receipt-catalog.js','sw.js','manifest.webmanifest','icon.svg','icon-192.png','icon-512.png']) await copyFile(file,`dist/${file}`);
console.log('Static build ready in dist/');

await cp('family-photos','dist/family-photos',{recursive:true});
