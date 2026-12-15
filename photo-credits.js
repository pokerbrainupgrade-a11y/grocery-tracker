// Every food photo the app shows, with where it came from (brief §5 Stage 6). Photos are cached the first time
// they are seen (sw.js), never at install. A recipe with no entry keeps its illustration.
// Entry: {file, shows (alt text: what the photo shows), source (the photo's own page), photographer, site,
//         license, date (downloaded, YYYY-MM-DD), kind: 'stock' | 'generated'}
export const PHOTO_LICENSES={
 Pexels:{license:'Pexels License',url:'https://www.pexels.com/license/',read:'2026-12-14'},
 Unsplash:{license:'Unsplash License',url:'https://unsplash.com/license',read:'2026-12-14'},
 Pixabay:{license:'Pixabay Content License',url:'https://pixabay.com/service/license-summary/',read:'2026-12-14'},
 'Wikimedia Commons':{license:'Public domain, CC0 or CC BY (named per photo)',url:'https://commons.wikimedia.org/wiki/Commons:Licensing',read:'2026-12-14'}
};
// Which technique photo goes with a step ('recipe-id/step-id') or a cooking term (glossary id).
// BEGIN PHOTO DATA
export const HERO_PHOTOS={
 "aip-20261009-carnitas":{file:"recipe-photos/hero/aip-20261009-carnitas.jpg",shows:"Crispy browned shredded pork piled in a black cast-iron skillet on a wooden board.",source:"https://unsplash.com/photos/a-pan-of-food-xKAzIHRbI4E",photographer:"ALLAN LAINEZ",site:"Unsplash",license:"Unsplash License",date:"2026-12-14",kind:"stock"},
 "family-20261009-1":{file:"recipe-photos/hero/family-20261009-1.jpg",shows:"Chocolate chip cookies on a parchment-lined baking tray, one broken open to show melted chocolate.",source:"https://www.pexels.com/photo/homemade-cookies-on-a-tray-20558711/",photographer:"Meryem Şahin",site:"Pexels",license:"Pexels License",date:"2026-12-14",kind:"stock"},
 "healthy-20261212-siete-enchiladas":{file:"recipe-photos/hero/healthy-20261212-siete-enchiladas.jpg",shows:"Rolled enchiladas baked under browned melted cheese in a white baking dish, scattered with chopped green herbs.",source:"https://www.pexels.com/photo/delicious-baked-enchiladas-with-cheese-topping-35081817/",photographer:"Zehra Yılmaz",site:"Pexels",license:"Pexels License",date:"2026-12-14",kind:"stock"}
};
export const TECHNIQUE_PHOTOS={
 "shredding-pork":{file:"recipe-photos/technique/shredding-pork.jpg",shows:"A cooked pork shoulder in a metal roasting pan being pulled into shreds with a fork.",source:"https://commons.wikimedia.org/wiki/File:Pulled_pork_007.jpg",photographer:"Christian Geischeder",site:"Wikimedia Commons",license:"CC BY 3.0",date:"2026-12-14",kind:"stock"}
};
export const STEP_PHOTOS={
 "aip-20261009-carnitas/shred":"shredding-pork"
};
export const TERM_PHOTOS={
 "shred":"shredding-pork"
};
// END PHOTO DATA

export function creditLine(e){
 if(e.kind==='generated')return 'AI-generated image ('+e.site+')';
 return 'Photo: '+e.photographer+' / '+e.site+(e.site==='Wikimedia Commons'?' ('+e.license+')':'');
}
const view=e=>e?{src:e.file,alt:e.shows,credit:creditLine(e)}:null;
export const heroPhoto=recipeId=>view(HERO_PHOTOS[recipeId]);
export const stepPhoto=(recipeId,stepId,slug)=>view(TECHNIQUE_PHOTOS[slug||STEP_PHOTOS[recipeId+'/'+stepId]]);
export const termPhoto=termId=>view(TECHNIQUE_PHOTOS[TERM_PHOTOS[termId]]);
// The photo for a recipe in any view: hero, a step's technique photo, or a cooking term's photo.
export function photoFor(recipe,kind,slug,stepId){
 if(kind==='hero')return heroPhoto(recipe.id);
 if(kind==='technique')return stepPhoto(recipe.id,stepId,slug);
 if(kind==='term')return termPhoto(slug);
 return null;
}
