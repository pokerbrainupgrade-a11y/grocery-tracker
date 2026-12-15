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
 },
 'family-20261009-0':{
  source:'2bgviq9c30t',
  description:'Pie crust made by whipping Crisco with hot water and milk, then working in flour and rolling it out, from the family card.',
  equipment:[
   {id:'e-bowl-big',name:'Large mixing bowl',basis:'implied',tip:'For whipping the Crisco.'},
   {id:'e-bowl-small',name:'Second bowl',basis:'implied',tip:'For the flour mixture.'},
   {id:'e-mixer',name:'Mixer or whisk',basis:'implied',tip:'The card says to whip the Crisco until very fluffy.'},
   {id:'e-pastry',name:'Pastry blender',basis:'stated'},
   {id:'e-pin',name:'Rolling pin',basis:'implied',tip:'For rolling out the dough.'},
   {id:'e-measure',name:'Measuring cups and spoons',basis:'implied'}
  ],
  steps:[
   {id:'dry',title:'Mix the flour mixture',text:'In the second bowl, stir together {0} flour, {1} salt and, if you like, {2} sugar. This is the flour mixture.',uses:[{row:3,share:1},{row:4,share:1},{row:5,share:1}],tip:'The sugar is marked "(opt)" on the card, so leave it out if you prefer.',original:[11]},
   {id:'whip',title:'Whip the Crisco',text:'Put the Crisco in the large bowl. Pour {0} hot water over it and add {1} milk. Whip until very fluffy.',uses:[{row:1,share:1},{row:2,share:1},{row:0,words:'As written on the card'}],tip:'The card lists the Crisco as 3/4 C + 2 T, and notes that is 14 T. If you scaled the recipe, scale the Crisco too.',original:[9]},
   {id:'add',title:'Add the flour mixture',text:'Add the flour mixture to the whipped Crisco.',uses:[{row:3,words:'All, mixed'},{row:4,words:'All, mixed'},{row:5,words:'All, mixed'}],original:[11]},
   {id:'chop',title:'Chop together',text:'Chop the flour mixture and Crisco together with the pastry blender.',uses:[],tip:'Press the pastry blender straight down through the dough again and again, turning the bowl as you go.',original:[13]},
   {id:'ball',title:'Form a ball',text:'Gather the dough with your hands and form it into a ball.',uses:[],original:[13]},
   {id:'roll',title:'Roll out the crust',text:'Roll the dough out with a rolling pin.',uses:[],tip:'The card does not give a size. Roll it a little wider than your pie dish, and dust the counter and pin with flour if it sticks.',original:[13]}
  ]
 },
 'family-20261009-2':{
  source:'1dibh1w99eh',
  description:'Canned peaches with sugar, cinnamon and nutmeg under a Crisco crust, baked in a 9x13 dish, from the family card.',
  equipment:[
   {id:'e-oven',name:'Oven',basis:'stated'},
   {id:'e-dish',name:'9x13 Pyrex dish',basis:'stated'},
   {id:'e-pastry',name:'Pastry blender',basis:'stated'},
   {id:'e-pin',name:'Rolling pin',basis:'implied',tip:'For rolling the crust out on the floured board.'},
   {id:'e-board',name:'Floured board or counter',basis:'stated'},
   {id:'e-bowl',name:'Mixing bowl',basis:'implied',tip:'For the crust dough.'},
   {id:'e-opener',name:'Can opener',basis:'implied',tip:'For the canned peaches.'},
   {id:'e-measure',name:'Measuring cups and spoons',basis:'implied'}
  ],
  before:[2],
  conflicts:[{text:'The card lists "6 T. (heaping) Crisco" and has a handwritten side note "12 T" beside it. It does not say which to use. This guide shows the line as written.'}],
  steps:[
   {id:'preheat',title:'Heat the oven',text:'Heat the oven to 400°F.',uses:[],temp:{f:400,for:'oven'},original:[4]},
   {id:'dry',title:'Mix the dry ingredients',text:'In a bowl, mix {0} flour, {1} salt and {2} baking powder.',uses:[{row:0,share:1},{row:1,share:1},{row:2,share:1}],original:[18]},
   {id:'cut',title:'Cut in the Crisco',text:'Add the Crisco ({0}, heaping) and chop it in with the pastry blender until the pieces are the size of peas.',uses:[{row:3,share:1}],tip:'The card also has a side note, "12 T", next to the Crisco. See the Kitchen note on the overview.',original:[18]},
   {id:'water',title:'Add water, form a ball',text:'Add {0} water and work it in until the dough comes together. Form it into a ball.',uses:[{row:4,share:1}],tip:'The card writes "(2-4)" beside the water. Add a little more, a spoonful at a time, only if the dough is too dry to hold together.',original:[18]},
   {id:'roll',title:'Roll out the crust',text:'Roll the dough out on a floured board until it is big enough to cover the 9x13 Pyrex dish.',uses:[],tip:'Trim the crust to fit and keep the scraps. They go into the peaches next.',original:[18]},
   {id:'filling',title:'Mix the peach filling',text:'Put the peaches ({0} large cans), {1} sugar, {2} cornstarch, {3} cinnamon and {4} nutmeg in the 9x13 dish and stir together.',uses:[{row:5,share:1},{row:6,share:1},{row:7,share:1},{row:8,share:1},{row:9,share:1}],tip:'Pour the peaches in with their juice. The next step pushes crust scraps down into it.',original:[20]},
   {id:'scraps',title:'Push in the scraps',text:'Push any remaining crust scraps down into the juice.',uses:[],original:[20]},
   {id:'butter',title:'Top with butter',text:'Slice {0} butter and lay the slices over the peaches.',uses:[{row:10,share:1}],original:[20]},
   {id:'top',title:'Place the crust on top',text:'Lay the rolled crust over the peaches.',uses:[],original:[20]},
   {id:'bake',title:'Bake the cobbler',text:'Bake 40–45 minutes.',uses:[],temp:{f:400,for:'oven'},timers:[{id:'t0',label:'40–45 minutes',min:2400,max:2700}],original:[20,2]},
   {id:'serve',title:'Serve',text:'Serve warm or cold.',uses:[],original:[22]}
  ]
 },
 'family-20261009-3':{
  source:'16oe33fe0o4',
  description:'Apple pie with a cinnamon-nutmeg filling and a brown sugar streusel top, baked in a raw crust, from the family card.',
  equipment:[
   {id:'e-oven',name:'Oven',basis:'implied',tip:'The card says 375-400°.'},
   {id:'e-crust',name:'Pie dish lined with a raw pie crust',basis:'stated',tip:'The card says "Fill raw pie crust" but does not list the crust with its ingredients. Have it ready before you start.'},
   {id:'e-bowl-filling',name:'Large mixing bowl',basis:'implied',tip:'For the apple filling.'},
   {id:'e-bowl-topping',name:'Second bowl',basis:'implied',tip:'For the streusel topping.'},
   {id:'e-foil',name:'Aluminum foil',basis:'stated',tip:'For the rim around the crust edges, and to cover the top if it browns too fast.'},
   {id:'e-sheet',name:'Cookie sheet',basis:'stated',tip:'The pie bakes on it to catch drips.'},
   {id:'e-measure',name:'Measuring cups and spoons',basis:'implied'}
  ],
  before:[23],
  steps:[
   {id:'preheat',title:'Heat the oven',text:'Heat the oven to 375–400°F, as the card says.',uses:[],temp:{f:375,for:'oven'},tip:'The card gives a range, not one number. Pick a setting in it and keep it for the whole bake.',original:[2]},
   {id:'filling',title:'Combine the filling',text:'In the large bowl, combine {0} sugar, {1} flour, {2} nutmeg, {3} cinnamon, a pinch of salt and {4} sliced apples. Stir them together.',uses:[{row:0,share:1},{row:1,share:1},{row:2,share:1},{row:3,share:1},{row:5,share:1},{row:4,words:'A pinch'}],original:[4,13]},
   {id:'topping',title:'Make the streusel',text:'In the second bowl, pinch together {0} flour, {1} firm butter and {2} packed brown sugar with your hands.',uses:[{row:6,share:1},{row:7,share:1},{row:8,share:1}],tip:'This crumbly mix is the streusel the card puts on top of the pie.',original:[15,21]},
   {id:'fill',title:'Fill the crust',text:'Fill the raw pie crust with the apple mixture.',uses:[],original:[25]},
   {id:'streusel',title:'Top with streusel',text:'Spread the streusel over the apples.',uses:[],original:[25]},
   {id:'rim',title:'Cover the edges with foil',text:'Cover the edges of the crust with a foil rim.',uses:[],tip:'Fold a long strip of foil over the crust edge all the way around. It keeps the edge from burning.',original:[25]},
   {id:'bake',title:'Bake on a cookie sheet',text:'Set the pie on a cookie sheet, in case of dripping, and bake 50–60 minutes. If the top is getting too brown, cover it loosely with foil for the last 10 minutes.',uses:[],temp:{f:375,for:'oven'},timers:[{id:'t0',label:'50–60 minutes',min:3000,max:3600}],original:[25,27,23]}
  ]
 },
 'family-20261009-4':{
  source:'24jw3cjf6nv',
  description:'Two loaves of white bread made with scalded milk, butter and an egg, risen twice, from the handwritten family card.',
  equipment:[
   {id:'e-saucepan',name:'Small saucepan',basis:'implied',tip:'For scalding the milk.'},
   {id:'e-bowl',name:'Large bowl',basis:'stated'},
   {id:'e-bowl-greased',name:'Second bowl, greased',basis:'stated',tip:'The dough rises in it.'},
   {id:'e-pans',name:'Loaf pans (2), greased',basis:'stated'},
   {id:'e-thermometer',name:'Kitchen thermometer',basis:'implied',tip:'The card wants the water at 105-115°.'},
   {id:'e-towel',name:'Clean towel or plastic wrap',basis:'implied',tip:'For covering the dough while it rises and rests.'},
   {id:'e-oven',name:'Oven',basis:'implied',tip:'The card says 400°.'},
   {id:'e-rack',name:'Cooling rack',basis:'implied',tip:'For cooling the loaves out of the pans.'}
  ],
  before:[6],
  steps:[
   {id:'scald',title:'Scald the milk',text:'Scald {0} milk in the small saucepan.',uses:[{row:0,share:1}],original:[17]},
   {id:'stir',title:'Stir in salt, sugar, butter',text:'Take the pan off the heat. Stir in {0} salt, {1} sugar and {2} butter.',uses:[{row:2,share:1},{row:1,share:1},{row:3,share:1}],original:[17]},
   {id:'cool',title:'Cool to lukewarm',text:'Let the milk mixture cool to lukewarm.',uses:[],tip:'Hot milk kills yeast. Lukewarm feels barely warm on the inside of your wrist.',original:[17]},
   {id:'yeast',title:'Dissolve the yeast',text:'Measure {0} warm water (105–115°F) into the large bowl. Sprinkle in the yeast ({1}) and stir to dissolve.',uses:[{row:5,share:1},{row:6,share:1}],original:[19]},
   {id:'mix',title:'Beat in egg, milk, flour',text:'Add the egg ({0}), the lukewarm milk mixture and 3 C of the flour. Beat until smooth and elastic.',uses:[{row:4,share:1},{row:7,words:'3 C to start'}],tip:'The flour amounts in these steps are the card\'s, for one batch of 2 loaves. If you scaled the recipe, scale them too.',original:[19]},
   {id:'flour',title:'Add the rest of the flour',text:'Add enough more flour, about 2 1/2 C, to make a soft dough.',uses:[{row:7,words:'The rest (about 2 1/2 C)'}],original:[19]},
   {id:'knead',title:'Knead the dough',text:'Turn the dough out onto a floured surface and knead 8–10 minutes.',uses:[],timers:[{id:'t0',label:'8–10 minutes',min:480,max:600}],original:[19]},
   {id:'bowl',title:'Put it in a greased bowl',text:'Form the dough into a ball. Place it in the greased bowl, then turn it over so the top is greased too. Cover.',uses:[],original:[19]},
   {id:'rise',title:'Let it rise',text:'Let it rise in a warm place away from drafts until doubled in size.',uses:[],tip:'The card gives no time. Watch the dough, not the clock.',original:[19,21]},
   {id:'punch',title:'Punch down and knead',text:'Punch the dough down and knead it again.',uses:[],original:[21]},
   {id:'rest',title:'Let the dough rest',text:'Cover and let it rest 15–20 minutes.',uses:[],timers:[{id:'t0',label:'15–20 minutes',min:900,max:1200}],original:[21]},
   {id:'shape',title:'Divide and shape the loaves',text:'Divide the dough into 2 pieces and shape each into a loaf.',uses:[],tip:'The card makes 2 loaves. If you made a bigger batch, divide it into more pieces of the same size.',original:[21]},
   {id:'pans',title:'Put the loaves in the pans',text:'Place the loaves in the greased loaf pans, turning them so the tops are greased too.',uses:[],original:[21]},
   {id:'preheat',title:'Heat the oven',text:'Heat the oven to 400°F so it is hot when the loaves have risen.',uses:[],temp:{f:400,for:'oven'},original:[2]},
   {id:'rise2',title:'Let the loaves rise',text:'Cover and let the loaves rise until doubled.',uses:[],original:[21]},
   {id:'bake',title:'Bake the bread',text:'Bake 25–30 minutes.',uses:[],temp:{f:400,for:'oven'},timers:[{id:'t0',label:'25–30 minutes',min:1500,max:1800}],original:[21,4]},
   {id:'unmold',title:'Remove from the pans',text:'Take the loaves out of the pans.',uses:[],original:[21]},
   {id:'finish',title:'Butter the tops and cool',text:'Rub a little butter over the tops and let the loaves cool.',uses:[],tip:'The card does not list extra butter for the tops; keep a little aside.',original:[21]}
  ]
 },
 'family-20261009-5':{
  source:'u51dtrw7ji',
  description:'A buttery brown sugar crust topped with melted milk chocolate and toasted almonds or toffee chips, cut into squares.',
  equipment:[
   {id:'e-oven',name:'Oven',basis:'implied',tip:'The card says 350°.'},
   {id:'e-pan',name:'14 x 16 pan, ungreased',basis:'stated'},
   {id:'e-bowl',name:'Large mixing bowl',basis:'implied'},
   {id:'e-mixer',name:'Mixer',basis:'implied',tip:'For creaming the butter and brown sugar until light and fluffy.'},
   {id:'e-spatula',name:'Spatula or butter knife',basis:'implied',tip:'For spreading the dough and then the melted chocolate.'},
   {id:'e-measure',name:'Measuring cups and spoons',basis:'implied'}
  ],
  before:[18],
  variations:[
   {id:'chocolate',label:'Chocolate',options:[
    {id:'bars',label:'Milk chocolate bars',overrides:{}},
    {id:'chips',label:'Milk chocolate chips (8 oz)',overrides:{hideRows:[5],steps:{choc:{text:'Take the pan out of the oven. Sprinkle 8 oz milk chocolate chips evenly over the hot crust.',uses:[],original:[16,20]}}}}
   ]},
   {id:'topping',label:'Topping',options:[
    {id:'almonds',label:'Toasted almonds',overrides:{}},
    {id:'toffee',label:'Heath Toffee Chips',overrides:{hideRows:[6],steps:{nuts:{title:'Sprinkle the toffee chips',text:'Sprinkle Heath Toffee Chips over the chocolate.',uses:[],tip:'The card does not give an amount for the toffee chips. They take the place of the 1 C chopped toasted almonds.',original:[16,14]}}}}
   ]}
  ],
  steps:[
   {id:'preheat',title:'Heat the oven',text:'Heat the oven to 350°F.',uses:[],temp:{f:350,for:'oven'},original:[2]},
   {id:'cream',title:'Cream butter and sugar',text:'Cream {0} soft butter and {1} brown sugar until light and fluffy.',uses:[{row:0,share:1},{row:1,share:1}],original:[16]},
   {id:'yolk',title:'Add yolk and vanilla',text:'Add the egg yolk ({0}) and {1} vanilla and mix them in.',uses:[{row:2,share:1},{row:3,share:1}],tip:'Separate the egg and use only the yolk.',original:[16]},
   {id:'flour',title:'Beat in the flour',text:'Gradually add {0} flour. Beat until smooth.',uses:[{row:4,share:1}],original:[16]},
   {id:'spread',title:'Spread in the pan',text:'Spread the dough evenly in the ungreased 14 x 16 pan.',uses:[],original:[16]},
   {id:'bake',title:'Bake the crust',text:'Bake 15 minutes, until brown and puffy.',uses:[],temp:{f:350,for:'oven'},timers:[{id:'t0',label:'15 minutes',min:900,max:900}],original:[16,4]},
   {id:'choc',title:'Add the chocolate',text:'Take the pan out of the oven. Unwrap the chocolate bars ({0}) and arrange them evenly over the hot crust.',uses:[{row:5,share:1}],original:[16]},
   {id:'stand',title:'Let the chocolate soften',text:'Let stand 5 minutes.',uses:[],timers:[{id:'t0',label:'5 minutes',min:300,max:300}],tip:'The heat of the crust melts the chocolate.',original:[16]},
   {id:'spreadchoc',title:'Spread the chocolate',text:'Spread the softened chocolate evenly over the crust.',uses:[],original:[16]},
   {id:'nuts',title:'Sprinkle the nuts',text:'Sprinkle {0} chopped toasted almonds over the chocolate.',uses:[{row:6,share:1}],original:[16]},
   {id:'cut',title:'Cool and cut',text:'Let it cool, then cut into squares.',uses:[],original:[16]}
  ]
 }
};
