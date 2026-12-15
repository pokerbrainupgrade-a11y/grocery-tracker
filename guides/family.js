// Hand-written guides for the Family collection. `source` hashes the card's original text; `original` lists
// lines of that text. Ingredient lines stay on the card exactly as written and show beside each checklist row.
export const FAMILY_GUIDES={
 'family-20261009-1':{
  source:'26auuy4zc7s',
  description:'Chocolate chip cookies with butter, Crisco, vanilla pudding and cinnamon, from the handwritten family card.',
  equipment:[
   {id:'e-oven',name:'Oven',basis:'implied',tip:'The card says 350°.'},
   {id:'e-bowl',name:'Large mixing bowl',basis:'implied'},
   {id:'e-mixer',name:'Mixer or sturdy spoon',basis:'implied',tip:'For creaming the butter, Crisco and sugars.'},
   {id:'e-measure',name:'Measuring cups and spoons',basis:'implied'},
   {id:'e-sheet',name:'Baking sheet',basis:'implied'}
  ],
  conflicts:[{text:'The card says "Bake 10-12 min." before "Roll into balls." This guide rolls the dough first, then bakes.'}],
  steps:[
   {id:'preheat',title:'Heat the oven',text:'Heat the oven to 350°F.',uses:[],temp:{f:350,for:'oven'},original:[2]},
   {id:'cream',title:'Cream butter and sugars',text:'Beat {0} butter, {1} Crisco, {2} brown sugar and {3} sugar together until smooth and creamy.',uses:[{row:0,share:1},{row:1,share:1},{row:2,share:1},{row:3,share:1}],original:[9]},
   {id:'wet',title:'Add pudding, eggs, vanilla',text:'Add {0} vanilla pudding, {1} eggs and {2} vanilla. Mix well.',uses:[{row:4,share:1},{row:5,share:1},{row:6,share:1}],original:[11]},
   {id:'dry',title:'Mix in the dry ingredients',text:'Add {0} flour, {1} soda, {2} salt and {3} cinnamon. Mix until no dry flour shows.',uses:[{row:7,share:1},{row:8,share:1},{row:9,share:1},{row:10,share:1}],tip:'"Soda" on the card means baking soda.',original:[11]},
   {id:'chips',title:'Stir in the chips',text:'Stir in the chocolate chips: {0} packages, 12 oz each.',uses:[{row:11,share:1}],original:[11]},
   {id:'roll',title:'Roll into balls',text:'Roll the dough into balls and set them on the baking sheet.',uses:[],tip:'The card does not give a size. Keep the balls the same size so they bake evenly.',original:[24]},
   {id:'bake',title:'Bake',text:'Bake 10–12 minutes.',uses:[],temp:{f:350,for:'oven'},timers:[{id:'t0',label:'10–12 minutes',min:600,max:720}],original:[22]}
  ]
 }
};
