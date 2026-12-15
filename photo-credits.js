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
export const HERO_PHOTOS={};
export const TECHNIQUE_PHOTOS={};
// Which technique photo goes with a step ('recipe-id/step-id') or a cooking term (glossary id).
export const STEP_PHOTOS={};
export const TERM_PHOTOS={};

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
