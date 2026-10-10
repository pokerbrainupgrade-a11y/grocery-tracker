import {mkdir,copyFile} from 'node:fs/promises';
await mkdir('dist',{recursive:true});
for(const file of ['index.html','styles.css','app.js','model.js','recipe-model.js','starter-recipes.js','receipt-catalog.js','sw.js','manifest.webmanifest','icon.svg','icon-192.png','icon-512.png']) await copyFile(file,`dist/${file}`);
console.log('Static build ready in dist/');
