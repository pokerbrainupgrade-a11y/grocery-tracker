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
 },
 'healthy-20261009-chicken-bowls':{
  source:'1dp3rg4rt15',
  description:'Lemon-garlic chicken over quinoa with cucumber, tomatoes, red onion, feta and a dill yogurt sauce.',
  equipment:[
   {id:'e-pot',name:'Saucepan with a lid',basis:'implied',tip:'For cooking the quinoa.'},
   {id:'e-grill',name:'Grill',basis:'stated',tip:'The recipe says to grill or pan-sear the chicken.'},
   {id:'e-skillet',name:'Skillet',basis:'stated',tip:'Only needed if you pan-sear instead of grilling.'},
   {id:'e-thermometer',name:'Instant-read thermometer',basis:'implied',tip:'The recipe cooks the chicken to an inside temperature; a thermometer is the way to check it.'},
   {id:'e-bowls',name:'Mixing bowl and small bowl',basis:'implied',tip:'One for the marinade, one for the yogurt sauce.'},
   {id:'e-board',name:'Cutting board and knife',basis:'implied'}
  ],
  variations:[{id:'method',label:'Cooking method',options:[
   {id:'grill',label:'Grill'},
   {id:'pan',label:'Pan-sear',overrides:{steps:{cook:{title:'Pan-sear the chicken',text:'Pan-sear the chicken in a hot skillet until it reaches 165°F inside. Check the thickest part with the thermometer.'}}}}
  ]}],
  steps:[
   {id:'quinoa',title:'Cook the quinoa',text:'Cook {0} dry quinoa according to the package directions.',uses:[{row:1,share:1}],tip:'The quinoa can cook while the chicken marinates and cooks.',original:[1]},
   {id:'prep',title:'Juice the lemon, chop garlic',text:'Halve the lemon ({0}) and squeeze out the juice. Finely chop {1} garlic.',uses:[{row:7,share:1},{row:8,share:1}],tip:'Half the juice goes in the marinade and the rest in the yogurt sauce.',original:[2]},
   {id:'marinate',title:'Marinate the chicken',text:'In a mixing bowl, stir together {0} olive oil, half of the lemon juice, the garlic, {1} dried oregano, and salt and pepper. Add {2} chicken breast, turn it to coat, and let it sit 15 minutes.',uses:[{row:6,amount:2,unit:'tbsp'},{row:9,share:1},{row:0,share:1},{row:7,words:'Half the juice'},{row:8,words:'All, chopped'},{row:10,words:'To taste'},{row:11,words:'To taste'}],timers:[{id:'t0',label:'15 minutes',min:900,max:900}],original:[2]},
   {id:'cook',title:'Grill the chicken',text:'Grill the chicken until it reaches 165°F inside. Check the thickest part with the thermometer.',uses:[{row:0,words:'All, marinated'}],temp:{f:165,for:'inside'},original:[3]},
   {id:'sauce',title:'Make the yogurt sauce',text:'In a small bowl, mix {0} Greek yogurt, {1} fresh dill, the rest of the lemon juice and the rest of the olive oil.',uses:[{row:12,share:1},{row:13,share:1},{row:7,words:'The rest of the juice'},{row:6,words:'The rest'}],original:[4]},
   {id:'slice',title:'Slice the vegetables',text:'Slice the cucumber ({0}) and {1} red onion.',uses:[{row:2,share:1},{row:4,share:1}],original:[5]},
   {id:'assemble',title:'Assemble the bowls',text:'Slice the chicken. Divide the quinoa among the bowls and top with the chicken, cucumber, {0} cherry tomatoes, the onion and {1} crumbled feta. Spoon the yogurt sauce over.',uses:[{row:3,share:1},{row:5,share:1},{row:1,words:'All, cooked'},{row:0,words:'All, cooked'},{row:2,words:'All, sliced'},{row:4,words:'All, sliced'}],original:[5]}
  ]
 },
 'healthy-20261009-power-skillet':{
  source:'1osd21dffpn',
  description:'Ground beef browned with onion, bell pepper, spices and spinach, folded with roasted sweet potatoes and topped with avocado.',
  equipment:[
   {id:'e-oven',name:'Oven',basis:'stated'},
   {id:'e-sheet',name:'Baking sheet',basis:'implied',tip:'For roasting the sweet potatoes.'},
   {id:'e-skillet',name:'Large skillet',basis:'stated'},
   {id:'e-board',name:'Cutting board and knife',basis:'implied'},
   {id:'e-spoon',name:'Wooden spoon or spatula',basis:'implied',tip:'For breaking up the beef as it browns.'}
  ],
  unplaced:[{row:6,reason:'The recipe lists 2 tbsp olive oil but only says where 1 tbsp goes (roasting the sweet potatoes). It does not say where the rest is used.'}],
  steps:[
   {id:'preheat',title:'Heat the oven',text:'Heat the oven to 425°F.',uses:[],temp:{f:425,for:'oven'},original:[1]},
   {id:'cut',title:'Cut the sweet potatoes',text:'Cut the sweet potatoes ({0}) into bite-size pieces.',uses:[{row:1,share:1}],tip:'Keep the pieces about the same size so they roast evenly.',original:[1]},
   {id:'roast',title:'Roast the sweet potatoes',text:'Toss the sweet potatoes with {0} olive oil on the baking sheet. Roast 20–25 minutes.',uses:[{row:6,amount:1,unit:'tbsp'},{row:1,words:'All, cut'}],temp:{f:425,for:'oven'},timers:[{id:'t0',label:'20–25 minutes',min:1200,max:1500}],tip:'Spread them in one layer so they roast instead of steam.',original:[1]},
   {id:'chop',title:'Chop the onion and pepper',text:'While the sweet potatoes roast, chop {0} yellow onion and the red bell pepper ({1}).',uses:[{row:3,share:1},{row:2,share:1}],original:[3]},
   {id:'brown',title:'Brown the beef',text:'Cook {0} ground beef in the large skillet, breaking it up as it cooks, until browned.',uses:[{row:0,share:1}],original:[2]},
   {id:'season',title:'Add vegetables and spices',text:'Add the onion and bell pepper, {0} smoked paprika, {1} garlic powder, {2} cumin, and salt and pepper. Cook 5–7 minutes, stirring now and then.',uses:[{row:7,share:1},{row:8,share:1},{row:9,share:1},{row:3,words:'All, chopped'},{row:2,words:'All, chopped'},{row:10,words:'To taste'},{row:11,words:'To taste'}],timers:[{id:'t0',label:'5–7 minutes',min:300,max:420}],original:[3]},
   {id:'spinach',title:'Wilt the spinach',text:'Stir in {0} baby spinach until it wilts.',uses:[{row:4,share:1}],original:[4]},
   {id:'serve',title:'Fold in and serve',text:'Gently fold the roasted sweet potatoes into the skillet. Slice the avocado ({0}) and serve the skillet topped with it.',uses:[{row:5,share:1},{row:1,words:'All, roasted'}],original:[5]}
  ]
 },
 'healthy-20261009-salmon-vegetables':{
  source:'n17wvi470p',
  description:'Salmon, asparagus and baby potatoes roasted on one sheet pan, with a garlic, lemon, dill and Dijon brush.',
  equipment:[
   {id:'e-oven',name:'Oven',basis:'stated'},
   {id:'e-sheet',name:'Sheet pan',basis:'stated'},
   {id:'e-bowl',name:'Small bowl',basis:'implied',tip:'For mixing the garlic-dill sauce.'},
   {id:'e-brush',name:'Pastry brush or spoon',basis:'implied',tip:'For brushing the sauce onto the salmon.'},
   {id:'e-board',name:'Cutting board and knife',basis:'implied'}
  ],
  steps:[
   {id:'preheat',title:'Heat the oven',text:'Heat the oven to 425°F.',uses:[],temp:{f:425,for:'oven'},original:[1]},
   {id:'halve',title:'Halve the potatoes',text:'Cut {0} baby potatoes in half.',uses:[{row:2,share:1}],original:[2]},
   {id:'potatoes',title:'Roast the potatoes',text:'Toss the potatoes with {0} olive oil on the sheet pan. Roast 15 minutes.',uses:[{row:3,amount:1,unit:'tbsp'},{row:2,words:'All, halved'}],temp:{f:425,for:'oven'},timers:[{id:'t0',label:'15 minutes',min:900,max:900}],original:[2]},
   {id:'add',title:'Add asparagus and salmon',text:'Take the pan out of the oven. Move the potatoes over and add {0} asparagus and the salmon: {1}. Season with salt and pepper.',uses:[{row:1,share:1},{row:0,share:1},{row:8},{row:9}],tip:'Snap off the tough ends of the asparagus first. The recipe lists salt and pepper without saying when to add them; this is a good moment.',original:[3]},
   {id:'mix',title:'Mix the garlic-dill sauce',text:'Finely chop {0} garlic and squeeze the juice from the lemon ({1}). In a small bowl, mix the rest of the olive oil, the garlic, the lemon juice, {2} fresh dill and {3} Dijon mustard.',uses:[{row:4,share:1},{row:5,share:1},{row:6,share:1},{row:7,share:1},{row:3,words:'The rest'}],original:[4]},
   {id:'brush',title:'Brush the salmon',text:'Brush the salmon with the garlic-dill mixture.',uses:[],original:[5]},
   {id:'roast',title:'Roast until cooked through',text:'Roast another 12–15 minutes, until the salmon is cooked through.',uses:[],temp:{f:425,for:'oven'},timers:[{id:'t0',label:'12–15 minutes',min:720,max:900}],tip:'Cooked salmon turns opaque and flakes easily with a fork.',original:[5]}
  ]
 },
 'healthy-20261009-turkey-meatballs':{
  source:'fyyf40cb5r',
  description:'Baked turkey meatballs with oregano and cumin, served over brown rice with homemade cucumber-dill tzatziki.',
  equipment:[
   {id:'e-pot',name:'Saucepan with a lid',basis:'implied',tip:'For cooking the rice.'},
   {id:'e-oven',name:'Oven',basis:'stated'},
   {id:'e-sheet',name:'Baking sheet',basis:'implied',tip:'For baking the meatballs.'},
   {id:'e-thermometer',name:'Instant-read thermometer',basis:'implied',tip:'The recipe bakes the meatballs to an inside temperature; a thermometer is the way to check it.'},
   {id:'e-bowls',name:'Mixing bowl and small bowl',basis:'implied',tip:'One for the meatball mix, one for the tzatziki.'},
   {id:'e-grater',name:'Box grater',basis:'implied',tip:'The recipe calls for grated cucumber.'},
   {id:'e-board',name:'Cutting board and knife',basis:'implied'}
  ],
  unplaced:[{row:11,reason:'The ingredient list includes olive oil, but the method never says where it goes.'}],
  steps:[
   {id:'rice',title:'Cook the rice',text:'Cook {0} dry brown rice.',uses:[{row:6,share:1}],tip:'The recipe gives no rice directions; follow the package. Brown rice takes a while, so it cooks while you make the meatballs.',original:[1]},
   {id:'preheat',title:'Heat the oven',text:'Heat the oven to 400°F.',uses:[],temp:{f:400,for:'oven'},original:[4]},
   {id:'garlic',title:'Chop the garlic',text:'Finely chop {0} garlic. Half goes in the meatballs and the rest in the tzatziki.',uses:[{row:3,share:1}],original:[2]},
   {id:'mix',title:'Mix the meatballs',text:'In a mixing bowl, mix {0} ground turkey, the egg ({1}), {2} almond flour, half of the garlic, {3} oregano, {4} cumin, and salt and pepper.',uses:[{row:0,share:1},{row:1,share:1},{row:2,share:1},{row:4,share:1},{row:5,share:1},{row:3,words:'Half, chopped'},{row:12,words:'To taste'},{row:13,words:'To taste'}],tip:'Mix with your hands just until combined. Overmixing makes meatballs tough.',original:[2]},
   {id:'shape',title:'Shape the meatballs',text:'Shape the mixture into meatballs of the same size and set them on the baking sheet. The recipe makes 16 for 4 servings.',uses:[],original:[3]},
   {id:'bake',title:'Bake the meatballs',text:'Bake 18–22 minutes, until the meatballs reach 165°F inside.',uses:[],temp:{f:400,for:'oven'},timers:[{id:'t0',label:'18–22 minutes',min:1080,max:1320}],original:[4]},
   {id:'tzatziki',title:'Make the tzatziki',text:'Grate {0} cucumber and squeeze the juice from the lemon ({1}). In a small bowl, combine {2} Greek yogurt, the cucumber, {3} fresh dill, the lemon juice and the rest of the garlic.',uses:[{row:8,share:1},{row:10,share:1},{row:7,share:1},{row:9,share:1},{row:3,words:'The rest'}],tip:'Press the grated cucumber in a towel to squeeze out extra water so the sauce stays thick.',original:[5]},
   {id:'serve',title:'Serve over rice',text:'Serve the meatballs over the rice with the tzatziki.',uses:[],original:[6]}
  ]
 },
 'healthy-20261009-steak-bites':{
  source:'9yqu0vao86',
  description:'Seared sirloin bites tossed in garlic-rosemary butter, served with roasted crispy Brussels sprouts.',
  equipment:[
   {id:'e-oven',name:'Oven',basis:'stated'},
   {id:'e-sheet',name:'Baking sheet',basis:'implied',tip:'For roasting the Brussels sprouts.'},
   {id:'e-castiron',name:'Cast-iron skillet',basis:'stated'},
   {id:'e-plate',name:'Plate',basis:'implied',tip:'To hold each seared batch of steak.'},
   {id:'e-board',name:'Cutting board and knife',basis:'implied'}
  ],
  steps:[
   {id:'preheat',title:'Heat the oven',text:'Heat the oven to 425°F.',uses:[],temp:{f:425,for:'oven'},original:[2]},
   {id:'halve',title:'Halve the Brussels sprouts',text:'Cut {0} Brussels sprouts in half.',uses:[{row:1,share:1}],tip:'Trim off the dry stem end of each sprout first.',original:[1]},
   {id:'toss',title:'Season the sprouts',text:'On the baking sheet, toss the sprouts with {0} olive oil, salt and pepper.',uses:[{row:3,share:1},{row:1,words:'All, halved'},{row:7,words:'To taste'},{row:8,words:'To taste'}],original:[1]},
   {id:'roast',title:'Roast the sprouts',text:'Roast 20–25 minutes, until crispy.',uses:[],temp:{f:425,for:'oven'},timers:[{id:'t0',label:'20–25 minutes',min:1200,max:1500}],tip:'Turn the sprouts cut side down for the crispiest edges.',original:[2]},
   {id:'cube',title:'Cube the steak',text:'While the sprouts roast, cut {0} sirloin steak into bite-size cubes.',uses:[{row:0,share:1}],original:[3]},
   {id:'season',title:'Season the steak',text:'Season the steak with {0} smoked paprika, salt and pepper.',uses:[{row:6,share:1},{row:7,words:'To taste'},{row:8,words:'To taste'},{row:0,words:'All, cubed'}],tip:'The recipe just says "season". Smoked paprika is the only spice it lists besides salt and pepper.',original:[3]},
   {id:'prep',title:'Chop garlic and rosemary',text:'Finely chop {0} garlic and {1} fresh rosemary.',uses:[{row:4,share:1},{row:5,share:1}],original:[5]},
   {id:'sear',title:'Sear the steak in batches',text:'Heat the cast-iron skillet until hot. Sear the steak in batches, moving each batch to a plate when it is browned.',uses:[{row:0,words:'All, seasoned'}],tip:'Leave space between the pieces. A crowded pan steams the meat instead of browning it.',original:[4]},
   {id:'butter',title:'Make the garlic butter',text:'Reduce the heat. Add {0} butter, the garlic and the rosemary to the skillet.',uses:[{row:2,share:1},{row:4,words:'All, chopped'},{row:5,words:'All, chopped'}],tip:'Stir the garlic so it does not burn.',original:[5]},
   {id:'toss-steak',title:'Toss and serve',text:'Return the steak to the skillet and toss it in the garlic butter. Serve alongside the Brussels sprouts.',uses:[],original:[6]}
  ]
 },
 'healthy-20261009-shrimp-chickpeas':{
  source:'286slimd2wc',
  description:'Shrimp, chickpeas, cherry tomatoes and spinach cooked in one skillet with garlic and paprika, finished with lemon and parsley.',
  equipment:[
   {id:'e-skillet',name:'Large skillet',basis:'stated'},
   {id:'e-colander',name:'Colander',basis:'implied',tip:'For draining the chickpeas.'},
   {id:'e-board',name:'Cutting board and knife',basis:'implied'}
  ],
  steps:[
   {id:'prep',title:'Prep the ingredients',text:'Finely chop {0} garlic. Drain and rinse {1} chickpeas. Chop {2} fresh parsley.',uses:[{row:4,share:1},{row:1,share:1},{row:9,share:1}],original:[2]},
   {id:'heat',title:'Heat the oil',text:'Heat {0} olive oil in the large skillet over medium heat.',uses:[{row:5,share:1}],original:[1]},
   {id:'saute',title:'Sauté garlic and tomatoes',text:'Add the garlic and {0} cherry tomatoes. Sauté 4–5 minutes.',uses:[{row:2,share:1},{row:4,words:'All, chopped'}],timers:[{id:'t0',label:'4–5 minutes',min:240,max:300}],original:[2]},
   {id:'season',title:'Add chickpeas and spices',text:'Add the chickpeas, {0} smoked paprika, {1} oregano, and salt and pepper.',uses:[{row:7,share:1},{row:8,share:1},{row:1,words:'All, drained'},{row:10,words:'To taste'},{row:11,words:'To taste'}],original:[3]},
   {id:'shrimp',title:'Cook the shrimp',text:'Add {0} shrimp and cook until pink and opaque, about 3–5 minutes.',uses:[{row:0,share:1}],timers:[{id:'t0',label:'3–5 minutes',min:180,max:300}],tip:'Pull them as soon as they turn pink. Overcooked shrimp get rubbery.',original:[4]},
   {id:'spinach',title:'Wilt the spinach',text:'Stir in {0} baby spinach until it wilts.',uses:[{row:3,share:1}],original:[5]},
   {id:'finish',title:'Finish with lemon and parsley',text:'Squeeze the juice of the lemon ({0}) over the skillet and scatter the parsley on top.',uses:[{row:6,share:1},{row:9,words:'All, chopped'}],original:[6]}
  ]
 },
 'healthy-20261009-coconut-curry':{
  source:'w8scwz4ars',
  description:'Chicken thighs simmered with broccoli, carrots and bell pepper in a coconut milk curry, served over brown rice.',
  equipment:[
   {id:'e-pot',name:'Saucepan with a lid',basis:'implied',tip:'For cooking the rice.'},
   {id:'e-skillet',name:'Deep skillet',basis:'stated'},
   {id:'e-thermometer',name:'Instant-read thermometer',basis:'implied',tip:'The recipe cooks the chicken to an inside temperature; a thermometer is the way to check it.'},
   {id:'e-board',name:'Cutting board and knife',basis:'implied'}
  ],
  steps:[
   {id:'rice',title:'Cook the rice',text:'Cook {0} dry brown rice.',uses:[{row:11,share:1}],tip:'The recipe gives no rice directions; follow the package. It cooks while you make the curry.',original:[1]},
   {id:'cut',title:'Cut up the chicken',text:'Cut {0} chicken thighs into bite-size pieces.',uses:[{row:0,share:1}],original:[2]},
   {id:'chop',title:'Chop the vegetables',text:'Chop {0} onion and finely chop {1} garlic. Slice the carrots ({2}) and chop the red bell pepper ({3}).',uses:[{row:5,share:1},{row:6,share:1},{row:3,share:1},{row:4,share:1}],original:[4,5]},
   {id:'brown',title:'Brown the chicken',text:'Heat {0} olive oil in the deep skillet. Add the chicken and brown it.',uses:[{row:10,share:1},{row:0,words:'All, cut'}],original:[3]},
   {id:'spices',title:'Add aromatics and spices',text:'Add the onion, garlic, {0} grated ginger, {1} curry powder and {2} turmeric. Stir to coat the chicken.',uses:[{row:7,share:1},{row:8,share:1},{row:9,share:1},{row:5,words:'All, chopped'},{row:6,words:'All, chopped'}],original:[4]},
   {id:'veg',title:'Add vegetables and coconut milk',text:'Add {0} broccoli florets, the carrots, the bell pepper and {1} coconut milk.',uses:[{row:2,share:1},{row:1,share:1},{row:3,words:'All, sliced'},{row:4,words:'All, chopped'}],original:[5]},
   {id:'simmer',title:'Simmer the curry',text:'Simmer 15–20 minutes, until the chicken reaches 165°F inside and the vegetables are tender.',uses:[],temp:{f:165,for:'inside'},timers:[{id:'t0',label:'15–20 minutes',min:900,max:1200}],original:[6]},
   {id:'serve',title:'Serve over rice',text:'Taste the curry and add sea salt if it needs it. Serve over the brown rice.',uses:[{row:12},{row:11,words:'All, cooked'}],tip:'The recipe lists sea salt but does not say when to add it.',original:[7]}
  ]
 },
 'healthy-20261009-stuffed-peppers':{
  source:'1xrk6tolkev',
  description:'Bell pepper halves stuffed with beef, quinoa and tomatoes, baked and finished with feta.',
  equipment:[
   {id:'e-pot',name:'Saucepan with a lid',basis:'implied',tip:'For cooking the quinoa.'},
   {id:'e-oven',name:'Oven',basis:'stated'},
   {id:'e-skillet',name:'Skillet',basis:'implied',tip:'For browning the beef.'},
   {id:'e-dish',name:'Baking dish with a lid or foil',basis:'implied',tip:'The peppers bake covered first, then uncovered.'},
   {id:'e-board',name:'Cutting board and knife',basis:'implied'}
  ],
  steps:[
   {id:'quinoa',title:'Cook the quinoa',text:'Cook {0} dry quinoa according to the package directions.',uses:[{row:2,share:1}],original:[1]},
   {id:'preheat',title:'Heat the oven',text:'Heat the oven to 375°F.',uses:[],temp:{f:375,for:'oven'},original:[6]},
   {id:'peppers',title:'Halve the peppers',text:'Cut the bell peppers ({0}) in half lengthwise and remove the seeds.',uses:[{row:1,share:1}],original:[2]},
   {id:'chop',title:'Chop onion and garlic',text:'Chop {0} onion and finely chop {1} garlic.',uses:[{row:4,share:1},{row:5,share:1}],original:[3]},
   {id:'brown',title:'Brown the beef',text:'Heat {0} olive oil in the skillet. Add {1} ground beef, the onion and the garlic. Cook, breaking up the beef, until browned.',uses:[{row:6,share:1},{row:0,share:1},{row:4,words:'All, chopped'},{row:5,words:'All, chopped'}],original:[3]},
   {id:'mix',title:'Mix the filling',text:'Stir in the cooked quinoa, {0} diced tomatoes, {1} oregano and {2} smoked paprika. Season with salt and pepper.',uses:[{row:3,share:1},{row:7,share:1},{row:8,share:1},{row:2,words:'All, cooked'},{row:10},{row:11}],tip:'The recipe lists salt and pepper without saying when to add them; the filling is a good place.',original:[4]},
   {id:'stuff',title:'Stuff the peppers',text:'Set the pepper halves cut side up in the baking dish and fill them with the beef mixture.',uses:[],original:[5]},
   {id:'bake',title:'Bake covered',text:'Cover the dish and bake 25 minutes.',uses:[],temp:{f:375,for:'oven'},timers:[{id:'t0',label:'25 minutes',min:1500,max:1500}],original:[6]},
   {id:'feta',title:'Uncover and add feta',text:'Uncover the dish and sprinkle {0} crumbled feta over the peppers.',uses:[{row:9,share:1}],original:[7]},
   {id:'finish',title:'Bake until tender',text:'Bake another 5–10 minutes, until the peppers are tender.',uses:[],temp:{f:375,for:'oven'},timers:[{id:'t0',label:'5–10 minutes',min:300,max:600}],original:[7]}
  ]
 },
 'healthy-20261009-chicken-bean-soup':{
  source:'21gtdw5f3v',
  description:'Chicken and white bean soup with carrots, celery, kale and herbs in bone broth, finished with lemon.',
  equipment:[
   {id:'e-pot',name:'Large soup pot',basis:'stated'},
   {id:'e-thermometer',name:'Instant-read thermometer',basis:'implied',tip:'The recipe cooks the chicken to an inside temperature; a thermometer is the way to check it.'},
   {id:'e-forks',name:'Two forks',basis:'implied',tip:'For shredding the cooked chicken.'},
   {id:'e-colander',name:'Colander',basis:'implied',tip:'For draining the beans.'},
   {id:'e-board',name:'Cutting board and knife',basis:'implied'}
  ],
  steps:[
   {id:'chop',title:'Chop the vegetables',text:'Chop the onion ({0}), the carrots ({1}) and the celery ({2}). Finely chop {3} garlic.',uses:[{row:4,share:1},{row:2,share:1},{row:3,share:1},{row:5,share:1}],original:[2]},
   {id:'heat',title:'Heat the oil',text:'Heat {0} olive oil in the large soup pot.',uses:[{row:8,share:1}],original:[1]},
   {id:'saute',title:'Sauté the vegetables',text:'Add the onion, carrots, celery and garlic. Sauté 5–7 minutes.',uses:[{row:4,words:'All, chopped'},{row:2,words:'All, chopped'},{row:3,words:'All, chopped'},{row:5,words:'All, chopped'}],timers:[{id:'t0',label:'5–7 minutes',min:300,max:420}],original:[2]},
   {id:'add',title:'Add chicken and broth',text:'Add {0} chicken breast, {1} bone broth, {2} dried thyme and {3} dried oregano.',uses:[{row:0,share:1},{row:7,share:1},{row:10,share:1},{row:11,share:1}],original:[3]},
   {id:'simmer',title:'Simmer the soup',text:'Simmer 20–25 minutes, until the chicken reaches 165°F inside.',uses:[],temp:{f:165,for:'inside'},timers:[{id:'t0',label:'20–25 minutes',min:1200,max:1500}],original:[4]},
   {id:'shred',title:'Shred the chicken',text:'Lift the chicken out of the pot, shred it with two forks, and return it to the pot.',uses:[{row:0,words:'All, cooked'}],original:[5]},
   {id:'beans',title:'Add beans and kale',text:'Drain and rinse {0} cannellini beans and chop {1} kale. Add both to the pot and simmer another 5–10 minutes.',uses:[{row:1,share:1},{row:6,share:1}],timers:[{id:'t0',label:'5–10 minutes',min:300,max:600}],tip:'Strip the kale leaves off the tough center stems before chopping.',original:[6]},
   {id:'finish',title:'Finish with lemon',text:'Squeeze in the juice of the lemon ({0}). Season with salt and pepper.',uses:[{row:9,share:1},{row:12,words:'To taste'},{row:13,words:'To taste'}],original:[7]}
  ]
 },
 'healthy-20261009-steak-salad':{
  source:'2bbd28vtzlv',
  description:'Sliced flank steak over arugula with avocado, cucumber, tomatoes, olives and feta, dressed with lemon-Dijon vinaigrette.',
  equipment:[
   {id:'e-grill',name:'Grill',basis:'stated',tip:'The recipe says to grill or pan-sear the steak.'},
   {id:'e-skillet',name:'Skillet',basis:'stated',tip:'Only needed if you pan-sear instead of grilling.'},
   {id:'e-thermometer',name:'Instant-read thermometer',basis:'implied',tip:'The recipe gives an inside temperature for the steak; a thermometer is the way to check it.'},
   {id:'e-bowl',name:'Large bowl or platter',basis:'implied',tip:'For combining the salad.'},
   {id:'e-whisk',name:'Whisk and small bowl',basis:'stated',tip:'For the dressing.'},
   {id:'e-board',name:'Cutting board and knife',basis:'implied'}
  ],
  variations:[{id:'method',label:'Cooking method',options:[
   {id:'grill',label:'Grill'},
   {id:'pan',label:'Pan-sear',overrides:{steps:{cook:{title:'Pan-sear the steak',text:'Pan-sear the steak in a hot skillet to the doneness you like. For food safety, cook whole-cut steak to 145°F inside.'}}}}
  ]}],
  steps:[
   {id:'season',title:'Season the steak',text:'Season {0} flank steak with salt and pepper.',uses:[{row:0,share:1},{row:12,words:'To taste'},{row:13,words:'To taste'}],original:[1]},
   {id:'cook',title:'Grill the steak',text:'Grill the steak to the doneness you like. For food safety, cook whole-cut steak to 145°F inside.',uses:[{row:0,words:'All, seasoned'}],temp:{f:145,for:'inside'},original:[2]},
   {id:'rest',title:'Rest the steak',text:'Move the steak to a cutting board and let it rest 3 minutes.',uses:[],timers:[{id:'t0',label:'3 minutes',min:180,max:180}],original:[2,3]},
   {id:'slice-steak',title:'Slice the steak',text:'Slice the steak thinly against the grain.',uses:[],tip:'The grain is the lines running along the meat. Cut across those lines, not along them, so each slice is tender.',original:[3]},
   {id:'prep',title:'Slice the vegetables',text:'Slice the cucumber ({0}) and {1} red onion. Halve, pit and slice the avocados ({2}).',uses:[{row:3,share:1},{row:5,share:1},{row:2,share:1}],original:[4]},
   {id:'combine',title:'Combine the salad',text:'In a large bowl or platter, combine {0} arugula, the cucumber, {1} cherry tomatoes, the onion, {2} Kalamata olives, {3} crumbled feta and the avocado.',uses:[{row:1,share:1},{row:4,share:1},{row:6,share:1},{row:7,share:1},{row:3,words:'All, sliced'},{row:5,words:'All, sliced'},{row:2,words:'All, sliced'}],original:[4]},
   {id:'dressing',title:'Whisk the dressing',text:'Finely chop {0} garlic and squeeze the juice from the lemon ({1}). Whisk together {2} olive oil, the lemon juice, {3} Dijon mustard and the garlic.',uses:[{row:11,share:1},{row:9,share:1},{row:8,share:1},{row:10,share:1}],original:[5]},
   {id:'serve',title:'Top and dress the salad',text:'Arrange the sliced steak over the salad and drizzle with the dressing.',uses:[],original:[6]}
  ]
 },
 'healthy-20261212-scratch-enchiladas':{
  source:'tseisuyb9c',
  description:'Bison, poblano, zucchini and black bean enchiladas in corn tortillas, baked under a from-scratch red chile sauce and Monterey Jack.',
  equipment:[
   {id:'e-saucepan',name:'Saucepan',basis:'stated'},
   {id:'e-whisk',name:'Whisk',basis:'implied',tip:'The recipe whisks the tomato paste and broth into the sauce.'},
   {id:'e-oven',name:'Oven',basis:'stated'},
   {id:'e-skillet',name:'Large skillet',basis:'stated'},
   {id:'e-dish',name:'9x13 baking dish',basis:'stated'},
   {id:'e-skillet-dry',name:'Second skillet for the tortillas',basis:'implied',tip:'The tortillas warm in a dry skillet. You can use the first one once the filling is out of it and it is wiped clean.'},
   {id:'e-thermometer',name:'Instant-read thermometer',basis:'implied',tip:'The recipe cooks the bison to an inside temperature; a thermometer is the way to check it.'},
   {id:'e-board',name:'Cutting board and knife',basis:'implied'}
  ],
  steps:[
   {id:'chop',title:'Chop the vegetables',text:'Chop the onion ({0}), the poblano ({1}) and the zucchini ({2}). Finely chop {3} garlic; some goes in the sauce and the rest in the filling.',uses:[{row:2,share:1},{row:3,share:1},{row:4,share:1},{row:5,share:1}],tip:'Cut out the poblano stem and seeds before chopping.',original:[1,4]},
   {id:'bloom',title:'Toast the sauce spices',text:'Warm {0} avocado oil in the saucepan over medium heat. Add garlic ({1}), {2} chili powder, {3} cumin, {4} dried oregano and {5} smoked paprika. Stir 30 seconds, until fragrant.',uses:[{row:1,amount:1,unit:'tbsp'},{row:5,amount:3,unit:'clove'},{row:9,amount:3,unit:'tbsp'},{row:10,amount:1,unit:'tsp'},{row:11,share:1},{row:12,share:1}],timers:[{id:'t0',label:'30 seconds',min:30,max:30}],tip:'Keep stirring. Spices burn quickly in hot oil.',original:[1]},
   {id:'simmer',title:'Simmer the sauce',text:'Whisk in {0} tomato paste, then {1} bone broth. Simmer 12–15 minutes, until the sauce coats a spoon.',uses:[{row:7,share:1},{row:8,share:1}],timers:[{id:'t0',label:'12–15 minutes',min:720,max:900}],original:[2]},
   {id:'vinegar',title:'Finish the sauce',text:'Stir in {0} apple cider vinegar and season with salt. Set the sauce aside.',uses:[{row:13,share:1},{row:19,words:'To taste'}],original:[2]},
   {id:'preheat',title:'Heat the oven',text:'Heat the oven to 375°F.',uses:[],temp:{f:375,for:'oven'},original:[3]},
   {id:'veg',title:'Cook the vegetables',text:'Heat the rest of the avocado oil in the large skillet over medium heat. Cook the onion, poblano and zucchini 5 minutes.',uses:[{row:1,words:'The rest'},{row:2,words:'All, chopped'},{row:3,words:'All, chopped'},{row:4,words:'All, chopped'}],timers:[{id:'t0',label:'5 minutes',min:300,max:300}],original:[4]},
   {id:'brown',title:'Brown the bison',text:'Add {0} Ancestral Blend bison and the rest of the garlic. Brown it, breaking it up, until it reaches 160°F inside. Bison is lean, so stop cooking as soon as it gets there.',uses:[{row:0,share:1},{row:5,words:'The rest'}],temp:{f:160,for:'inside'},original:[5]},
   {id:'season',title:'Season the filling',text:'Season with the rest of the chili powder and cumin, plus salt and pepper.',uses:[{row:9,words:'The rest'},{row:10,words:'The rest'},{row:19,words:'To taste'},{row:20,words:'To taste'}],original:[5]},
   {id:'beans',title:'Stir in beans and sauce',text:'Drain {0} black beans and stir them in, along with 1/2 cup of the sauce for every 6 servings.',uses:[{row:6,share:1}],original:[6]},
   {id:'dish',title:'Sauce the baking dish',text:'Spread 1/2 cup of the sauce over the bottom of the 9x13 baking dish.',uses:[],tip:'The recipe fits one 9x13 dish. If you scaled it up, use a second dish and sauce its bottom the same way.',original:[7]},
   {id:'warm',title:'Warm the tortillas',text:'Warm {0} corn tortillas one at a time in a dry skillet so they roll without cracking.',uses:[{row:14,share:1}],tip:'Stack the warm tortillas under a clean towel so they stay soft while you fill them.',original:[7]},
   {id:'roll',title:'Fill and roll',text:'Spoon about 1/3 cup of filling onto each tortilla. Roll it up and set it seam-side down in the dish.',uses:[{row:14,words:'All, warmed'}],original:[7]},
   {id:'top',title:'Add sauce and cheese',text:'Pour the rest of the sauce over the rolled tortillas. Top with {0} Monterey Jack.',uses:[{row:15,share:1}],original:[8]},
   {id:'bake',title:'Bake until bubbling',text:'Bake 20 minutes, until bubbling.',uses:[],temp:{f:375,for:'oven'},timers:[{id:'t0',label:'20 minutes',min:1200,max:1200}],original:[8]},
   {id:'finish',title:'Add the toppings',text:'Slice the avocado ({0}), chop {1} cilantro and cut the lime ({2}) into wedges. Top the enchiladas with the avocado and cilantro and serve with the lime wedges.',uses:[{row:16,share:1},{row:17,share:1},{row:18,share:1}],original:[9]}
  ]
 }
};
