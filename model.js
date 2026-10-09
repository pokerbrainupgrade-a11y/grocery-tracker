export const KEY='grocery-tracker:v1';
export const CATEGORIES=['Produce','Meat & seafood','Dairy & eggs','Pantry','Frozen','Beverages','Household','Other'];
export const seed=()=>({version:1,store:'Costco',lists:{Costco:[['Kinder seasoning','Pantry'],['Black pepper','Pantry'],['Coconut water','Beverages'],['Chicken tenders','Meat & seafood'],['Frozen blueberries','Frozen'],['Mixed frozen fruit','Frozen'],['Dawn dish soap','Household']].map(([name,category],i)=>({id:`seed-${i}`,name,category,quantity:'1',checked:false})),Sprouts:[]},templates:[]});
export function validate(s){
 const item=i=>i&&typeof i.id==='string'&&typeof i.name==='string'&&i.name.trim().length>0&&i.name.length<=120&&CATEGORIES.includes(i.category)&&typeof i.quantity==='string'&&i.quantity.length<=40&&typeof i.checked==='boolean';
 if(!s||s.version!==1||!['Costco','Sprouts'].includes(s.store)||!s.lists||!['Costco','Sprouts'].every(k=>Array.isArray(s.lists[k])&&s.lists[k].every(item))||!Array.isArray(s.templates)||!s.templates.every(t=>t&&typeof t.id==='string'&&typeof t.name==='string'&&['Costco','Sprouts'].includes(t.store)&&Array.isArray(t.items)&&t.items.every(item))) throw Error('Invalid grocery data');
 return s;
}
export function load(storage){const raw=storage.getItem(KEY);return raw?validate(JSON.parse(raw)):seed();}
export function save(storage,state){storage.setItem(KEY,JSON.stringify(validate(state)));}
export function add(state,{name,quantity,category},id){name=name.trim();quantity=quantity.trim()||'1';if(!name||name.length>120||quantity.length>40||!CATEGORIES.includes(category))throw Error('Enter an item name and valid category.');state.lists[state.store].push({id,name,quantity,category,checked:false});}
export function saveTemplate(state,name,id){name=name.trim();if(!name)throw Error('Name your reusable list.');state.templates.push({id,name:name.slice(0,80),store:state.store,items:structuredClone(state.lists[state.store]).map(i=>({...i,checked:false}))});}
export function reuse(state,id,makeId){const t=state.templates.find(t=>t.id===id);if(!t)throw Error('Saved list not found.');const list=state.lists[t.store];for(const item of t.items){const existing=list.find(i=>i.name.toLowerCase()===item.name.toLowerCase()&&i.category===item.category);if(existing)existing.checked=false;else list.push({...item,id:makeId(),checked:false});}state.store=t.store;}
