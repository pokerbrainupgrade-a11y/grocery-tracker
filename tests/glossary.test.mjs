import test from 'node:test';
import assert from 'node:assert/strict';
import {STARTER_RECIPES} from '../starter-recipes.js';
import {HEALTHY_RECIPES} from '../healthy-recipes.js';
import {AIP_RECIPES} from '../aip-recipes.js';
import {FACEBOOK_RECIPES} from '../facebook-recipes.js';
import {FAMILY_RECIPES} from '../family-recipes.js';
import {TERMS,findTerms,searchTerms,termById,safetyNotes} from '../glossary.js';
import {guideFor,resolveStep,ingredientRows} from '../guide-model.js';

const ALL=[...STARTER_RECIPES,...HEALTHY_RECIPES,...AIP_RECIPES,...FACEBOOK_RECIPES,...FAMILY_RECIPES];
const linked=text=>findTerms(text).filter(p=>p.term).map(p=>p.term);
// The coverage list from the brief (§5 Stage 4), as words a step would use.
const BRIEF=['internal temperature','bake','slice','simmer','brown','season','toss','roast','chop','preheat','whisk','sear','blend','fold','boil','layer','whip','sauté','fry','dice','cube','crisp','soften','dredge','coat','separate','yolk','shake','wilt','grill','shred','drizzle','press','rise','proof','rest','grease','cream together','beat','mince','halve','roll out','muddle','seam-side down','skin-side down','braise','knead','scald','zest','quarter','purée','cut in','glaze','pinch','broil','steam','deep-fry','punch down','florets','marinate','reduce','baste','caramelize','across the grain','fork-tender','coats a spoon','temper','peaks','roux','score','infuse','render','lukewarm','heaping','to taste','tsp','tbsp','cup','skillet','saucepan','Dutch oven','sheet pan','pastry blender','meat thermometer'];

// Failure caught: a term from the brief's list with no definition behind it.
test('every term on the brief’s list links to an entry with all four parts',()=>{
 for(const word of BRIEF){const ids=linked('Now '+word+' it.');assert.equal(ids.length,1,word+' → '+JSON.stringify(ids));const t=termById(ids[0]);assert.ok(t.means&&t.looks&&t.mistake&&t.how.length>=2&&t.how.length<=4,word);}
 for(const t of TERMS){assert.ok(t.means.split(/[.!?](\s|$)/).filter(Boolean).length<=2,t.id+' means is one sentence');assert.ok(t.how.length>=2&&t.how.length<=4,t.id);}
 assert.equal(new Set(TERMS.map(t=>t.id)).size,TERMS.length);
});

// Failure caught: an entry nobody can reach (not in any recipe and not findable in the Cooking terms list).
test('every entry is used in a recipe step or found by searching its name',()=>{
 const used=new Set();
 for(const r of ALL){const g=guideFor(r);for(const s of g.steps)for(const id of linked(resolveStep(r,s,1).plain))used.add(id);}
 for(const t of TERMS)assert.ok(used.has(t.id)||searchTerms(t.term).some(x=>x.id===t.id),t.id);
 assert.ok(used.size>=60,'terms used across the 124 recipes: '+used.size);
 assert.equal(searchTerms('').length,TERMS.length);assert.ok(searchTerms('simm').some(t=>t.id==='simmer'));assert.deepEqual(searchTerms('Dutch').map(t=>t.id),['dutch-oven']);
});

// Failure caught: an ingredient name shown as a cooking method ("brown sugar" linked to Brown).
test('no false matches on ingredient names; longest phrase wins; inflections match; one link per term per step',()=>{
 for(const phrase of ['brown sugar','cream cheese','baking powder','whipping cream','roasted red peppers','ground beef','seasoning packet','sour cream','heavy cream','grilled cheese','Ancestral Blend','baking soda'])assert.deepEqual(linked('Add the '+phrase+'.'),[],phrase);
 assert.deepEqual(linked('Add brown sugar, then cook until it browns.'),['brown']);
 assert.deepEqual(linked('Deep-fry the fish.'),['deep-fry']);assert.deepEqual(linked('Use a pastry blender.'),['pastry-blender']);
 assert.deepEqual(linked('Keep simmering; simmer again.'),['simmer']);assert.deepEqual(linked('Reduce heat and simmer.'),['simmer']);assert.deepEqual(linked('Save the rest of the sauce.'),[]);
 assert.deepEqual(linked('Set seam-side down in the dish.'),['seam-side']);
 // A recipe's own ingredient names are masked too.
 assert.deepEqual(findTerms('Top with roasted garlic and whipped butter.',{exclude:['roasted garlic','whipped butter']}).filter(p=>p.term),[]);
});

// Failure caught: a wrong or missing USDA temperature on a meat, poultry, fish or egg step.
test('food safety: USDA notes where the recipe states no inside temperature, side by side where it differs, none where it matches',()=>{
 const step=(id,text,temp)=>({id,text,plain:text,uses:[],...(temp?{temp:{f:temp,for:'inside'}}:{})});
 const notes=safetyNotes({},[step('a','Bake the chicken 25 minutes.'),step('b','Sear the salmon until it reaches 125°F.',125),step('c','Brown the ground beef until it reaches 160°F.',160),step('d','Grill the steaks 4 minutes per side.'),step('e','Cook the shrimp until pink.')],[]);
 assert.match(notes.get('a')[0],/poultry is 165°F.*USDA/);assert.match(notes.get('b')[0],/This recipe says 125°F\. USDA’s safe minimum for fish is 145°F/);
 assert.equal(notes.get('c'),undefined);assert.match(notes.get('d')[0],/145°F, then rest 3 minutes/);assert.match(notes.get('e')[0],/pearly or white, and opaque/);
 // A real recipe: the lettuce wraps state 165°F for chicken thighs, so no note is added.
 const wraps=ALL.find(r=>r.id==='starter-20261009-lettuce-wraps'),g=guideFor(wraps);
 assert.equal(safetyNotes(wraps,g.steps.map(s=>({...s,plain:resolveStep(wraps,s,1).plain})),ingredientRows(wraps).map(r=>r.name)).size,0);
});
