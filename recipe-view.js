import {icon} from './ui.js';
import {recipeProtein} from './recipe-metadata.js';
import {PHOTO_ATLASES,RECIPE_ART} from './recipe-art.js';
import {heroPhoto} from './photo-credits.js';
const el=(tag,text,cls)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e;};
export function recipeMedia(recipe,cls='recipe-media'){
 const frame=el('div',undefined,cls),art=RECIPE_ART[recipe.id],photo=heroPhoto(recipe.id);
 if(photo){const img=el('img',undefined,'recipe-photo-img');img.src=photo.src;img.alt=photo.alt;img.loading='lazy';img.decoding='async';frame.classList.add('recipe-media-photo');frame.dataset.credit=photo.credit;frame.append(img);return frame;}
 if(!art){frame.classList.add('recipe-media-fallback');frame.append(icon('meals'),el('span','Your own creation'));return frame;}
 const atlas=PHOTO_ATLASES[art.atlas],w=atlas.width/4,h=atlas.height/4;
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
 svg.setAttribute('viewBox',`${art.column*w} ${art.row*h} ${w} ${h}`);svg.setAttribute('preserveAspectRatio','xMidYMid slice');svg.setAttribute('aria-hidden','true');svg.setAttribute('class','recipe-photograph');
 const picture=document.createElementNS('http://www.w3.org/2000/svg','image');picture.setAttribute('href',atlas.src);picture.setAttribute('width',atlas.width);picture.setAttribute('height',atlas.height);svg.append(picture);frame.append(svg);return frame;
}
export function renderRecipeTile(recipe,{servings,selected,valid=true,cooking=false,onOpen,onSelect,onAdd}){
 const card=el('article',undefined,'recipe-card recipe-tile');card.dataset.recipeId=recipe.id;
 const open=el('button',undefined,'recipe-image-button');open.type='button';open.setAttribute('aria-label','View recipe '+recipe.name);open.addEventListener('click',onOpen);
 const media=recipeMedia(recipe),pill=el('span',recipe.recipeCategory||recipeProtein(recipe),'photo-category');pill.dataset.protein=recipeProtein(recipe);media.append(pill);
 if(recipe.dietaryLabel)media.append(el('span',recipe.dietaryLabel,'photo-dietary'));
 if(cooking)media.append(el('span','In progress','photo-progress'));
 const cue=el('span',undefined,'photo-open-cue');cue.append(icon('arrow-up-right'));media.append(cue);open.append(media);
 const body=el('div',undefined,'recipe-tile-body'),title=el('h3'),titleButton=el('button',recipe.name,'recipe-title-button');titleButton.type='button';titleButton.setAttribute('aria-label','View recipe '+recipe.name);titleButton.addEventListener('click',onOpen);title.append(titleButton);body.append(title);
 const facts=el('p',undefined,'tile-facts'),time=el('span',recipe.minutes?recipe.minutes+' min':'Your pace'),servingText=el('span');time.prepend(icon('clock'));servingText.append(icon('people'),el('span',servings+' servings','tile-serving-count'));facts.append(time,servingText);body.append(facts);
 const label=el('label',undefined,'recipe-select'),check=el('input'),selectionText=el('span',selected?'Selected':'Combine');check.type='checkbox';check.checked=selected;check.setAttribute('aria-label','Select '+recipe.name+' to combine');check.addEventListener('change',()=>{selectionText.textContent=check.checked?'Selected':'Combine';onSelect(check.checked);});label.append(check,selectionText);body.append(label);
 const actions=el('div',undefined,'recipe-store-actions');
 for(const store of ['Costco','Sprouts']){const button=el('button',store,'store-add '+store.toLowerCase());button.type='button';button.disabled=!valid;button.setAttribute('aria-label','Add ingredients for '+recipe.name+' to '+store);button.prepend(icon('plus'));button.addEventListener('click',()=>onAdd(store));actions.append(button);}
 const feedback=el('p','','recipe-feedback caption');feedback.setAttribute('role','status');body.append(actions,feedback);card.append(open,body);return card;
}
