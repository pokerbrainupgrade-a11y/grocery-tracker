// Hand-written guides for the Healthy collection. See guides/aip.js for the format.
export const HEALTHY_GUIDES={
 'healthy-20261212-siete-enchiladas':{
  source:'46ieixtpy1',
  description:'Beef, peppers and spinach rolled in almond flour tortillas, baked under Siete red sauce and Monterey Jack.',
  equipment:[
   {id:'e-oven',name:'Oven',basis:'stated'},
   {id:'e-skillet',name:'Large skillet',basis:'stated'},
   {id:'e-dish',name:'9x13 baking dish',basis:'stated'},
   {id:'e-skillet-dry',name:'Second skillet for the tortillas',basis:'implied',tip:'The tortillas warm in a dry skillet. You can use the first one once the filling is out of it and it is wiped clean.'},
   {id:'e-thermometer',name:'Instant-read thermometer',basis:'implied',tip:'The recipe cooks the beef to an inside temperature; a thermometer is the way to check it.'},
   {id:'e-board',name:'Cutting board and knife',basis:'implied'},
   {id:'e-spoon',name:'Wooden spoon or spatula',basis:'implied',tip:'For breaking up the beef as it browns.'}
  ],
  steps:[
   {id:'preheat',title:'Heat the oven',text:'Heat the oven to 375°F. It warms up while you make the filling.',uses:[],temp:{f:375,for:'oven'},original:[1]},
   {id:'chop',title:'Chop the vegetables',text:'Chop the yellow onion ({0}) and the red bell pepper ({1}). Finely chop {2} garlic and keep it separate; it goes in with the beef.',uses:[{row:4,share:1},{row:5,share:1},{row:7,share:1}],original:[2,3]},
   {id:'soften',title:'Soften the onion and pepper',text:'Heat {0} avocado oil in the large skillet over medium heat. Add the onion and bell pepper and cook 4–5 minutes, stirring now and then, until soft.',uses:[{row:3,share:1},{row:4,words:'All, chopped'},{row:5,words:'All, chopped'}],timers:[{id:'t0',label:'4–5 minutes',min:240,max:300}],original:[2]},
   {id:'brown',title:'Brown the beef',text:'Add {0} Ancestral Blend beef and the garlic. Cook, breaking the meat up as it browns, until it reaches 160°F inside.',uses:[{row:0,share:1},{row:7,words:'All, chopped'}],temp:{f:160,for:'inside'},original:[3]},
   {id:'season',title:'Season the filling',text:'Stir in {0} cumin, then season with sea salt and black pepper to taste.',uses:[{row:8,share:1},{row:13,words:'To taste'},{row:14,words:'To taste'}],original:[3]},
   {id:'spinach',title:'Add spinach and sauce',text:'Stir in {0} baby spinach until it wilts. Then stir in {1} of the enchilada sauce.',uses:[{row:6,share:1},{row:1,amount:0.5,unit:'cup'}],original:[4]},
   {id:'dish',title:'Sauce the baking dish',text:'Spread {0} enchilada sauce over the bottom of the 9x13 baking dish.',uses:[{row:1,amount:0.5,unit:'cup'}],original:[5]},
   {id:'warm',title:'Warm the tortillas',text:'Warm {0} almond flour tortillas one at a time in a dry skillet, 10–15 seconds per side, so they roll without cracking.',uses:[{row:2,share:1}],tip:'Stack the warm tortillas under a clean towel so they stay soft while you fill them.',original:[5]},
   {id:'roll',title:'Fill and roll',text:'Spoon about 1/2 cup of filling onto each tortilla. Roll it up and set it seam-side down in the dish.',uses:[{row:2,words:'All, warmed'}],original:[6]},
   {id:'top',title:'Add sauce and cheese',text:'Pour the rest of the enchilada sauce over the rolled tortillas. Sprinkle {0} Monterey Jack on top.',uses:[{row:9,share:1},{row:1,words:'The rest'}],original:[7]},
   {id:'bake',title:'Bake until bubbling',text:'Bake 18–20 minutes, until the sauce is bubbling.',uses:[],temp:{f:375,for:'oven'},timers:[{id:'t0',label:'18–20 minutes',min:1080,max:1200}],original:[7]},
   {id:'finish',title:'Add the toppings',text:'Slice the avocado ({0}) and chop {1} cilantro. Top the enchiladas with the avocado, cilantro and {2} Greek yogurt.',uses:[{row:10,share:1},{row:11,share:1},{row:12,share:1}],original:[8]}
  ]
 }
};
