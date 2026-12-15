import {mkdir,copyFile,cp,rm} from 'node:fs/promises';
await rm('dist',{recursive:true,force:true});
await mkdir('dist',{recursive:true});
for(const file of ['index.html','styles.css','app.js','recipe-art.js','recipe-view.js','ui.js','model.js','recipe-model.js','starter-recipes.js','healthy-recipes.js','aip-recipes.js','facebook-recipes.js','recipe-requirements.js','recipe-metadata.js','family-recipes.js','family-model.js','family-view.js','receipt-catalog.js','units.js','match-rules.js','inventory-model.js','inventory-view.js','planner-schema.js','planner-engine.js','planner-integration.js','planner-view.js','local-storage.js','guide-model.js','cook-session.js','cook-view.js','glossary.js','photo-credits.js','sw.js','manifest.webmanifest','icon.svg','icon-192.png','icon-512.png']) await copyFile(file,`dist/${file}`);
console.log('Static build ready in dist/');

await cp('family-photos','dist/family-photos',{recursive:true});

await cp('recipe-photos','dist/recipe-photos',{recursive:true});

await cp('guides','dist/guides',{recursive:true});
