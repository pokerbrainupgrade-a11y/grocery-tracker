// Written rules for matching a recipe ingredient to a pantry product. No fuzzy matching:
// every match comes from one of these lists or from a link Q approved in the Pantry screen.
// Order of rules (inventory-model.js matchPantry): 1 exact name · 2 alias or "counts as" link ·
// 3 core name (this file) · 4 a "don't match" pair blocks rule 3.

// Marketing and quality words that do not change what the food is. Stripped before comparing.
export const STRIP_WORDS=['organic','grass-fed','grass fed','grass-finished','grass finished','pasture-raised','pasture raised','free-range','free range','cage-free','cage free','wild-caught','wild caught','farm-raised','farm raised','natural','all-natural','all natural','non-gmo','non gmo','hormone-free','hormone free','antibiotic-free','antibiotic free','no antibiotics','humanely raised','humanely-raised','regenerative','local','premium','lean','extra-lean','extra lean'];
// Fat ratios such as 80/20, 85/15, 90/10, 93/7, 96/4 and "93% lean" are stripped too.
export const FAT_RATIO=/\b\d{2}\/\d{1,2}\b|\b\d{1,3}\s*%\s*lean\b/g;
// Words that change the food. Never stripped; listed so a reader can check the rule and a test can enforce it.
export const KEEP_WORDS=['salted','unsalted','low-sodium','reduced-fat','fat-free','skim','whole','2%','sweetened','unsweetened','boneless','skinless','bone-in','ground','cooked','raw','canned','dried','frozen','fresh','smoked','breast','thigh','wing','loin','chuck','sirloin','drumstick','shoulder','rib','brisket','flank','tenderloin','fillet'];
// Words that end in s but are singular.
export const PLURAL_EXCEPTIONS=['hummus','asparagus','molasses','couscous','swiss','grits'];

// Plural rule, applied to the last word only: exceptions and words ending in "ss" stay; -ies → -y;
// -ches/-shes/-xes/-sses/-oes/-zes drop "es"; otherwise a trailing "s" is dropped.
export function singular(word){
 if(!word||PLURAL_EXCEPTIONS.includes(word)||word.length<=3||word.endsWith('ss'))return word;
 if(word.endsWith('ies'))return word.slice(0,-3)+'y';
 if(/(ches|shes|xes|sses|oes|zes)$/.test(word))return word.slice(0,-2);
 return word.endsWith('s')?word.slice(0,-1):word;
}
const phrases=[...STRIP_WORDS].map(w=>w.toLowerCase().replace(/-/g,' ')).sort((a,b)=>b.length-a.length);
// The core name: lower-case, hyphens as spaces, fat ratios and strip words removed, last word singular.
// A name made only of strip words keeps its own words so it never matches everything.
export function coreName(name){
 const base=String(name||'').toLowerCase().replace(/-/g,' ').replace(/[,()]/g,' ').replace(FAT_RATIO,' ').replace(/\s+/g,' ').trim();
 let core=base;for(const phrase of phrases)core=core.replace(new RegExp('(^|\\s)'+phrase.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?=\\s|$)','g'),' ');
 core=core.replace(/\s+/g,' ').trim()||base;
 const words=core.split(' ');words[words.length-1]=singular(words[words.length-1]);return words.join(' ');
}
