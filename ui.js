// Small, local SVG icons. Text labels always carry the meaning.
const paths={
 cart:['M3 3h2l3 12h10l3-8H6','M9 20h.01M18 20h.01'],
 repeat:['M20 7h-7l3-3','M4 17h7l-3 3','M20 7a8 8 0 0 0-14-3M4 17a8 8 0 0 0 14 3'],
 pantry:['M5 4h14v16H5z','M5 10h14M5 15h14M9 7h6M9 12h6M9 17h6'],
 meals:['M4 3v6a3 3 0 0 0 6 0V3M7 3v18','M19 3c-4 3-4 8 0 8v10M19 3v8'],
 family:['M5 3h14v18H5z','M9 7h6M9 17h6','M12 13s-4-2-2-4c1-1 2 0 2 0s1-1 2 0c2 2-2 4-2 4z'],
 leaf:['M20 4C8 2 2 9 7 15s13 2 13-11z','M5 20 16 9'],
 fish:['M17 8c-7-7-13 0-13 4s6 11 13 4l4 3V5z','M8 11h.01M13 8c2 2 2 6 0 8'],
 egg:['M18 14c0 8-12 8-12 0 0-4 4-11 6-11s6 7 6 11z'],
 bread:['M5 10c-5-5 0-8 7-8s12 3 7 8v10H5z','M9 7l-1 4M14 7l-1 4'],
 jar:['M7 3h10v4H7z','M7 7c-2 2-2 3-2 5v8h14v-8c0-2 0-3-2-5','M5 12h14M9 16h6'],
 snow:['M12 2v20M3 7l18 10M3 17 21 7','M9 4l3 3 3-3M9 20l3-3 3 3'],
 cup:['M5 7h14l-2 14H7z','M12 7V3l5-1'],
 home:['M3 11 12 3l9 8','M5 10v11h14V10M9 21v-7h6v7'],
 care:['M9 5h6v4h3v12H6V9h3z','M12 5V2h6'],
 paw:['M8 14c-4 5 0 8 4 5 4 3 8 0 4-5-2-3-6-3-8 0z','M6 8v.01M10 5v.01M15 5v.01M19 8v.01'],
 shirt:['M8 3l4 2 4-2 6 4-3 4-2-1v11H7V10l-2 1-3-4z'],
 box:['M3 7l9-4 9 4v13H3z','M3 7l9 4 9-4M12 11v9'],
 plus:['M12 5v14M5 12h14'],
 'arrow-up-right':['M6 18 18 6M6 6h12v12'],
 close:['M6 6l12 12M18 6 6 18'],
 'chevron-left':['M15 5 8 12l7 7'],
 'chevron-right':['M9 5l7 7-7 7'],
 clock:['M12 8v5l3 2','M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0'],
 oven:['M4 3h16v18H4z','M4 8h16','M8 5.5h.01M12 5.5h.01M16 5.5h.01','M8 12h8v5H8z'],
 check:['M5 12l5 5L20 7'],
 people:['M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8','M2 21v-3c0-6 14-6 14 0v3M17 4c5 0 5 7 0 7M19 14c3 1 3 4 3 7']
};
export const CATEGORY_UI={
 'Produce':['produce','leaf'],'Meat & seafood':['protein','fish'],'Dairy & eggs':['dairy','egg'],
 'Bakery':['bakery','bread'],'Pantry':['pantry','jar'],'Frozen':['frozen','snow'],
 'Beverages':['beverages','cup'],'Household':['household','home'],'Personal care':['care','care'],
 'Pets':['pets','paw'],'Clothing':['clothing','shirt'],'Other':['other','box']
};
export const RECIPE_UI={Breakfast:'dairy',Dinner:'protein',Side:'produce',Dessert:'bakery',Drink:'beverages',Other:'other'};
export function icon(name,doc=document){
 const svg=doc.createElementNS('http://www.w3.org/2000/svg','svg');
 for(const [key,value]of Object.entries({viewBox:'0 0 24 24',fill:'none',stroke:'currentColor','stroke-width':'2','stroke-linecap':'round','stroke-linejoin':'round','aria-hidden':'true',focusable:'false',class:'icon'}))svg.setAttribute(key,value);
 for(const d of paths[name]||paths.box){const p=doc.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d',d);svg.append(p);}
 return svg;
}
export function categoryBadge(category,doc=document){
 const [food,name]=CATEGORY_UI[category]||CATEGORY_UI.Other;
 const badge=doc.createElement('span');badge.className='category-badge';badge.dataset.food=food;
 const text=doc.createElement('span');text.textContent=category;badge.append(icon(name,doc),text);return badge;
}
export function updateTabs(doc,selected){
 for(const button of doc.querySelectorAll('[data-tab]')){
  const active=button.dataset.tab===selected;button.setAttribute('aria-selected',String(active));button.tabIndex=active?0:-1;
  doc.getElementById('pane-'+button.dataset.tab).hidden=!active;
 }
}
export function setupTabs(doc,onSelect){
 const buttons=[...doc.querySelectorAll('[data-tab]')];
 for(const [index,button]of buttons.entries()){
  button.prepend(icon({list:'cart',catalog:'repeat',pantry:'pantry',meals:'meals',planner:'meals',family:'family'}[button.dataset.tab],doc));
  button.addEventListener('click',()=>onSelect(button.dataset.tab));
  button.addEventListener('keydown',event=>{
   const next={ArrowRight:(index+1)%buttons.length,ArrowLeft:(index+buttons.length-1)%buttons.length,Home:0,End:buttons.length-1}[event.key];
   if(next===undefined)return;event.preventDefault();buttons[next].focus();buttons[next].click();
  });
 }
}
