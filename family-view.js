export function renderFamilyCards(root,recipes,state,onCheck,cook=null){
 const doc=root.ownerDocument;
 const make=(tag,text,cls)=>{const node=doc.createElement(tag);if(text!==undefined)node.textContent=text;if(cls)node.className=cls;return node;};
 const open=new Set([...root.querySelectorAll('details[open]')].map(d=>d.dataset.familyDetail));
 root.replaceChildren();
 for(const recipe of recipes){
  const card=make('article',undefined,'family-card');card.dataset.familyRecipeId=recipe.id;
  card.append(make('p','ORIGINAL FAMILY RECIPE','eyebrow'),make('h3',recipe.name));
  if(cook){const start=make('button',cook.label(recipe),'cook-start');start.type='button';start.setAttribute('aria-label',cook.label(recipe)+' — '+recipe.name);start.addEventListener('click',()=>cook.open(recipe));card.append(start);}
  const original=make('details');original.dataset.familyDetail=recipe.id+'-original';original.open=open.has(original.dataset.familyDetail);original.append(make('summary','Original recipe · '+recipe.name));
  const body=make('div',undefined,'family-original');
  for(const block of recipe.original.split('\n\n')){
   if(!block.trim())continue;
   if(block.startsWith('### ')){body.append(make('h4',block.slice(4)));continue;}
   if(block.split('\n').every(line=>line.startsWith('- '))){
    const list=make('ul');for(const line of block.split('\n'))list.append(make('li',line.slice(2)));body.append(list);
   }else body.append(make('p',block));
  }
  original.append(body);
  const groceries=make('details');groceries.dataset.familyDetail=recipe.id+'-groceries';groceries.open=open.has(groceries.dataset.familyDetail);groceries.append(make('summary','Recipe groceries · '+recipe.name));
  const progress=make('p','','caption');progress.setAttribute('role','status');
  const updateProgress=()=>{progress.textContent=(state.familyChecklists?.[recipe.id]?.length||0)+' of '+recipe.groceries.length+' checked · saved for this recipe only';};
  updateProgress();groceries.append(progress,make('p','Original measures and notes are retained. Optional ingredients and alternatives remain your choice.','caption'));
  for(const [index,line] of recipe.groceries.entries()){
   if(index===recipe.ingredients.length)groceries.append(make('h4','Author’s substitution notes'),make('p','These are the original notes, not extra ingredients to buy automatically.','caption'));
   const label=make('label',undefined,'family-check'),checkbox=make('input'),text=make('span',line);
   checkbox.type='checkbox';checkbox.checked=(state.familyChecklists?.[recipe.id]||[]).includes(index);checkbox.setAttribute('aria-label',recipe.name+' grocery: '+line);
   label.classList.toggle('checked',checkbox.checked);label.append(checkbox,text);groceries.append(label);
   checkbox.addEventListener('change',()=>{
    const next=onCheck(recipe.id,index,checkbox.checked);
    if(next){state=next;label.classList.toggle('checked',checkbox.checked);updateProgress();}
    else checkbox.checked=(state.familyChecklists?.[recipe.id]||[]).includes(index);
   });
  }
  const memory=make('details');memory.className='family-memory';memory.dataset.familyDetail=recipe.id+'-memory';memory.open=open.has(memory.dataset.familyDetail);memory.append(make('summary','From the family recipe box · '+recipe.name));
  for(const photo of recipe.photos){
   const figure=make('figure'),frame=make('div',undefined,'family-photo-frame'),image=make('img'),link=make('a','Open original photo');
   image.src=photo.src;image.alt=recipe.name+' — '+photo.caption;image.loading='lazy';image.decoding='async';frame.append(image);
   link.href=photo.src;link.target='_blank';link.rel='noopener noreferrer';
   figure.append(frame,make('figcaption',photo.caption),link);memory.append(figure);
  }
  memory.append(make('p','Original photos are preserved. They are turned for reading in this view.','caption'));
  card.append(memory,original,groceries);root.append(card);
 }
 if(!recipes.length)root.append(make('p','No family recipes match your search.','empty'));
}
