// Hand-written guides for the Starter collection. See guides/aip.js for the format.
export const STARTER_GUIDES={
 'starter-20261009-lettuce-wraps':{
  source:'227a2np2i4',
  description:'Finely diced chicken thighs cooked with carrots, water chestnuts and a coconut aminos sauce, spooned into butter lettuce leaves.',
  equipment:[
   {id:'e-skillet',name:'Skillet',basis:'stated'},
   {id:'e-board',name:'Cutting board and knife',basis:'implied',tip:'For chopping the vegetables and dicing the chicken.'},
   {id:'e-bowl',name:'Small bowl',basis:'implied',tip:'For stirring the sauce together.'},
   {id:'e-thermometer',name:'Instant-read thermometer',basis:'implied',tip:'The recipe cooks the chicken to an inside temperature; a thermometer is the way to check it.'}
  ],
  before:[1],
  notes:[7],
  steps:[
   {id:'lettuce',title:'Wash the lettuce',text:'Separate the butter lettuce ({0}) into whole leaves. Wash them and pat them dry.',uses:[{row:10,share:1}],original:[2]},
   {id:'chop',title:'Chop the vegetables',text:'Finely chop the onion ({0}), {1} garlic, {2} fresh ginger, {3} carrots, {4} water chestnuts and the green onions ({5}). Keep the onion on its own, and keep the green onions apart for the end.',uses:[{row:2,share:1},{row:3,share:1},{row:4,share:1},{row:5,share:1},{row:6,share:1},{row:11,share:1}],tip:'Peel the onion, garlic and ginger before you chop them.',original:[2]},
   {id:'dice',title:'Dice the chicken',text:'Finely dice {0} chicken thighs into small, even pieces.',uses:[{row:0,share:1}],tip:'Wash the board, knife and your hands after handling raw chicken.',original:[1,4]},
   {id:'sauce',title:'Mix the sauce',text:'In a small bowl, stir together {0} coconut aminos, {1} toasted sesame oil and {2} rice vinegar.',uses:[{row:7,share:1},{row:8,share:1},{row:9,share:1}],original:[3]},
   {id:'onion',title:'Soften the onion',text:'Heat {0} avocado oil in the skillet. Add the onion and cook, stirring now and then, until soft.',uses:[{row:1,share:1},{row:2,words:'All, chopped'}],original:[4]},
   {id:'chicken',title:'Cook the chicken',text:'Add the diced chicken. Cook, stirring now and then, until the thickest pieces reach 165°F inside.',uses:[{row:0,words:'All, diced'}],temp:{f:165,for:'inside'},original:[4]},
   {id:'veg',title:'Add garlic and vegetables',text:'Stir in the garlic, ginger, carrots and water chestnuts. Cook 2–3 minutes.',uses:[{row:3,words:'All, chopped'},{row:4,words:'All, chopped'},{row:5,words:'All, chopped'},{row:6,words:'All, chopped'}],timers:[{id:'t0',label:'2–3 minutes',min:120,max:180}],original:[5]},
   {id:'simmer',title:'Simmer with the sauce',text:'Pour in the sauce and simmer 2 minutes.',uses:[{row:7,words:'All, in the sauce'},{row:8,words:'All, in the sauce'},{row:9,words:'All, in the sauce'}],timers:[{id:'t0',label:'2 minutes',min:120,max:120}],original:[5]},
   {id:'serve',title:'Fill the lettuce leaves',text:'Spoon the chicken mixture into the lettuce leaves and finish with the green onions.',uses:[{row:10,words:'All, washed'},{row:11,words:'All, chopped'}],original:[6]}
  ]
 },
 'starter-20261009-pumpkin-pies':{
  source:'7016hcrbqa',
  description:'Soft pumpkin oatmeal cookies sandwiched around a maple cream cheese filling, sweetened with maple syrup.',
  equipment:[
   {id:'e-oven',name:'Oven',basis:'stated'},
   {id:'e-sheet',name:'Baking sheet',basis:'implied',tip:'The cookies are scooped onto it and baked.'},
   {id:'e-bowls',name:'Two mixing bowls',basis:'implied',tip:'One for the dry ingredients, one for creaming the butter and maple.'},
   {id:'e-small-bowl',name:'Small bowl',basis:'implied',tip:'For catching the egg white when you separate the egg.'},
   {id:'e-mixer',name:'Mixer or sturdy spoon',basis:'implied',tip:'For creaming the butter and beating the filling.'},
   {id:'e-measure',name:'Measuring cups and spoons',basis:'implied'}
  ],
  before:[1],
  notes:[7],
  steps:[
   {id:'preheat',title:'Heat the oven',text:'Heat the oven to 350°F.',uses:[],temp:{f:350,for:'oven'},original:[3]},
   {id:'separate',title:'Separate the egg',text:'Separate the egg ({0}). The dough uses only the yolk. Save the white for another use.',uses:[{row:5,share:1}],tip:'Crack the egg over a small bowl and pass the yolk back and forth between the shell halves, letting the white fall into the bowl.',original:[2]},
   {id:'dry',title:'Mix the dry ingredients',text:'In one bowl, stir together {0} rolled oats, {1} oat flour, {2} cinnamon, {3} pumpkin pie spice, {4} baking soda and {5} sea salt.',uses:[{row:0,share:1},{row:1,share:1},{row:7,share:1},{row:8,share:1},{row:9,share:1},{row:10,share:1}],original:[2]},
   {id:'cream',title:'Cream butter and maple',text:'In the other bowl, beat {0} butter with {1} maple syrup until creamy.',uses:[{row:3,share:1},{row:4,share:1}],tip:'Soft butter creams more easily than butter straight from the fridge.',original:[2,3]},
   {id:'wet',title:'Mix in pumpkin and yolk',text:'Mix in {0} pumpkin puree, the egg yolk and {1} vanilla.',uses:[{row:2,share:1},{row:6,share:1},{row:5,words:'The yolk only'}],original:[2,3]},
   {id:'fold',title:'Fold in the dry mix',text:'Fold the dry ingredients into the pumpkin mixture until no dry flour shows.',uses:[],tip:'Fold gently with a spatula: scoop from the bottom and turn it over the top. Stop as soon as it is mixed.',original:[3]},
   {id:'rest',title:'Rest the dough',text:'Let the dough rest 10 minutes.',uses:[],timers:[{id:'t0',label:'10 minutes',min:600,max:600}],original:[3]},
   {id:'shape',title:'Shape the cookies',text:'Scoop the dough into rounds on the baking sheet, 2 for each sandwich pie. Flatten each round to about 2 1/2 inches across.',uses:[],tip:'At the recipe\'s original size this makes 16 cookies for 8 sandwich pies. Keep the rounds the same size so they bake evenly and pair up neatly.',original:[4]},
   {id:'bake',title:'Bake the cookies',text:'Bake 11–14 minutes.',uses:[],temp:{f:350,for:'oven'},timers:[{id:'t0',label:'11–14 minutes',min:660,max:840}],original:[4]},
   {id:'cool',title:'Cool completely',text:'Let the cookies cool completely before you fill them.',uses:[],tip:'Warm cookies melt the cream cheese filling.',original:[4]},
   {id:'filling',title:'Beat the filling',text:'Beat {0} cream cheese with {1} butter. Mix in {2} maple syrup and {3} vanilla. Add a pinch of cinnamon if you like; it is optional.',uses:[{row:11,share:1},{row:12,share:1},{row:13,share:1},{row:14,share:1}],original:[5]},
   {id:'fill',title:'Fill the cookie pairs',text:'Pair up the cookies. Spread filling on one cookie of each pair and press the other on top.',uses:[],original:[6]},
   {id:'chill',title:'Chill the pies',text:'Chill 20–30 minutes before serving. Keep them refrigerated up to 4 days.',uses:[],timers:[{id:'t0',label:'20–30 minutes',min:1200,max:1800}],original:[6]}
  ]
 },
 'starter-20261009-fajitas':{
  source:'8jkccykqrj',
  description:'Spiced flank steak seared and sliced thin, with browned peppers and onion, in warm Hero flour tortillas with avocado and lime.',
  equipment:[
   {id:'e-skillet',name:'Skillet',basis:'stated'},
   {id:'e-skillet-dry',name:'Second skillet for the wraps',basis:'implied',tip:'The wraps warm in a dry skillet. You can use the first one once it is empty and wiped clean.'},
   {id:'e-board',name:'Cutting board and knife',basis:'implied',tip:'For slicing the vegetables and the cooked steak.'},
   {id:'e-bowl',name:'Shallow dish or bowl',basis:'implied',tip:'For mixing the marinade and coating the steak.'},
   {id:'e-thermometer',name:'Instant-read thermometer',basis:'implied',tip:'The recipe cooks the steak to an inside temperature; a thermometer is the way to check it.'}
  ],
  variations:[{id:'wraps',label:'Wraps',options:[
   {id:'hero',label:'Hero flour tortillas'},
   {id:'homemade',label:'Homemade organic flour tortillas',overrides:{hideRows:[1],steps:{
    warm:{text:'Warm the homemade organic flour tortillas one at a time in a dry skillet.',uses:[],original:[3,5]},
    fill:{uses:[{row:12,share:1},{row:4,share:0.5},{row:0,words:'All, sliced'},{row:2,words:'All, cooked'},{row:3,words:'All, cooked'}],original:[4,5]}
   }}},
   {id:'lettuce',label:'Organic lettuce leaves',overrides:{hideRows:[1],skip:['warm'],steps:{
    fill:{title:'Fill the lettuce leaves',text:'Fill organic lettuce leaves with the sliced beef and the peppers and onion. Slice the avocado ({0}) and add it, then squeeze the remaining limes ({1}) over the top.',uses:[{row:12,share:1},{row:4,share:0.5},{row:0,words:'All, sliced'},{row:2,words:'All, cooked'},{row:3,words:'All, cooked'}],original:[4,5]}
   }}}
  ]}],
  notes:[5],
  steps:[
   {id:'slice',title:'Slice peppers and onion',text:'Slice the bell peppers ({0}) and the onion ({1}) into strips. Set them aside for later.',uses:[{row:2,share:1},{row:3,share:1}],tip:'Cut out the pepper stems and seeds, and peel the onion before slicing.',original:[1]},
   {id:'marinade',title:'Mix the marinade',text:'Squeeze the juice from half of the limes ({0}) into a shallow dish. Mince {1} garlic and add it with {2} avocado oil, {3} cumin, {4} smoked paprika, {5} chili powder, {6} sea salt and {7} black pepper. Stir together.',uses:[{row:4,share:0.5},{row:5,share:1},{row:6,share:0.5},{row:7,share:1},{row:8,share:1},{row:9,share:1},{row:10,share:1},{row:11,share:1}],original:[1]},
   {id:'coat',title:'Coat and rest the steak',text:'Turn {0} flank steak in the marinade until coated all over. Let it rest 10 minutes.',uses:[{row:0,share:1}],timers:[{id:'t0',label:'10 minutes',min:600,max:600}],original:[1]},
   {id:'sear',title:'Sear the steak',text:'Heat the skillet until hot. Sear the steak until it reaches at least 145°F inside.',uses:[{row:0,words:'All, marinated'}],tip:'Lay the steak in the pan and leave it alone until the underside is well browned before you turn it.',temp:{f:145,for:'inside'},original:[2]},
   {id:'rest',title:'Rest the steak',text:'Move the steak to a cutting board and let it rest at least 3 minutes.',uses:[],timers:[{id:'t0',label:'3 minutes',min:180,max:180}],tip:'Resting lets the juices settle so they stay in the meat when you slice it.',original:[2]},
   {id:'carve',title:'Slice across the grain',text:'Slice the steak thinly across the grain.',uses:[{row:0,words:'All, cooked'}],tip:'The grain is the long lines of muscle running along the steak. Cut across those lines, not along them, so each slice is tender.',original:[2]},
   {id:'veg',title:'Cook peppers and onion',text:'Heat the remaining avocado oil ({0}) in the skillet. Cook the peppers and onion, stirring now and then, until browned and tender.',uses:[{row:6,share:0.5},{row:2,words:'All, sliced'},{row:3,words:'All, sliced'}],original:[3]},
   {id:'warm',title:'Warm the wraps',text:'Warm {0}s one at a time in a dry skillet.',uses:[{row:1,share:1}],tip:'Stack the warm wraps under a clean towel so they stay soft while you finish.',original:[3]},
   {id:'fill',title:'Fill the wraps',text:'Fill the warm wraps with the sliced beef and the peppers and onion. Slice the avocado ({0}) and add it, then squeeze the remaining limes ({1}) over the top.',uses:[{row:12,share:1},{row:4,share:0.5},{row:0,words:'All, sliced'},{row:2,words:'All, cooked'},{row:3,words:'All, cooked'},{row:1,words:'All, warmed'}],original:[4]}
  ]
 },
 'starter-20261009-tomato-soup':{
  source:'q5lh703ngg',
  description:'Roasted tomato and onion soup blended with basil, served with buttery sourdough grilled cheese sandwiches.',
  equipment:[
   {id:'e-oven',name:'Oven',basis:'stated'},
   {id:'e-sheet',name:'Baking sheet',basis:'implied',tip:'The tomatoes, onion and garlic roast on it.'},
   {id:'e-pot',name:'Pot',basis:'stated'},
   {id:'e-blender',name:'Blender or immersion blender',basis:'implied',tip:'The recipe blends the soup until smooth.'},
   {id:'e-board',name:'Cutting board and knife',basis:'implied'},
   {id:'e-grater',name:'Box grater',basis:'implied',tip:'The recipe uses grated cheddar.'},
   {id:'e-skillet',name:'Skillet',basis:'implied',tip:'The sandwiches cook on the stove over medium-low heat.'}
  ],
  notes:[4],
  steps:[
   {id:'preheat',title:'Heat the oven',text:'Heat the oven to 425°F.',uses:[],temp:{f:425,for:'oven'},original:[1]},
   {id:'cut',title:'Quarter tomatoes and onion',text:'Quarter {0} tomatoes and the onion ({1}). Peel {2} garlic.',uses:[{row:0,share:1},{row:1,share:1},{row:2,share:1}],tip:'Peel the onion before you quarter it.',original:[1]},
   {id:'toss',title:'Season the vegetables',text:'On the baking sheet, toss the tomatoes, onion and garlic with {0} olive oil, {1} sea salt and {2} black pepper.',uses:[{row:3,share:1},{row:6,share:1},{row:7,share:1},{row:0,words:'All, quartered'},{row:1,words:'All, quartered'},{row:2,words:'All, peeled'}],original:[1]},
   {id:'roast',title:'Roast the vegetables',text:'Roast 25–30 minutes.',uses:[],temp:{f:425,for:'oven'},timers:[{id:'t0',label:'25–30 minutes',min:1500,max:1800}],original:[1]},
   {id:'simmer',title:'Simmer with the broth',text:'Move the roasted vegetables and their juices into a pot. Add {0} vegetable broth and simmer 10 minutes.',uses:[{row:4,share:1}],timers:[{id:'t0',label:'10 minutes',min:600,max:600}],original:[2]},
   {id:'blend',title:'Blend with the basil',text:'Add {0} fresh basil and blend until smooth. Stir in some water if you prefer a thinner soup.',uses:[{row:5,share:1}],tip:'Hot soup expands in a blender. Fill it no more than halfway, leave the lid vent open and hold a towel over it, or blend right in the pot with an immersion blender.',original:[2]},
   {id:'grate',title:'Grate the cheddar',text:'Grate {0} cheddar.',uses:[{row:9,share:1}],original:[3]},
   {id:'butter',title:'Butter the bread',text:'Spread {0} butter over one side of {1}s of sourdough.',uses:[{row:10,share:1},{row:8,share:1}],original:[3]},
   {id:'build',title:'Build the sandwiches',text:'Lay half the bread slices buttered side down. Divide the grated cheddar among them, then top each with another slice, buttered side up.',uses:[{row:8,words:'All, buttered'},{row:9,words:'All, grated'}],original:[3]},
   {id:'grill',title:'Cook the grilled cheese',text:'Cook the sandwiches in a skillet over medium-low heat, about 3–4 minutes per side, until crisp and the cheese melts.',uses:[],timers:[{id:'t0',label:'3–4 minutes',min:180,max:240}],tip:'Flip each sandwich with a wide spatula once the bottom is crisp, then start the timer again for the second side.',original:[3]}
  ]
 },
 'starter-20261009-chili':{
  source:'27364wmaivc',
  description:'A mild-to-medium grass-fed beef chili with kidney beans, bell peppers and crushed tomatoes, simmered uncovered.',
  equipment:[
   {id:'e-pot',name:'Large pot',basis:'implied',tip:'Everything cooks in one pot, from softening the onion to the long simmer.'},
   {id:'e-board',name:'Cutting board and knife',basis:'implied'},
   {id:'e-spoon',name:'Wooden spoon',basis:'implied',tip:'For breaking up the beef and stirring the simmering chili.'},
   {id:'e-thermometer',name:'Instant-read thermometer',basis:'implied',tip:'The recipe cooks the beef to an inside temperature; a thermometer is the way to check it.'}
  ],
  before:[1],
  notes:[5],
  steps:[
   {id:'chop',title:'Dice the vegetables',text:'Dice the onion ({0}) and the bell peppers ({1}). Mince {2} garlic and keep it separate.',uses:[{row:1,share:1},{row:2,share:1},{row:3,share:1}],original:[2]},
   {id:'soften',title:'Soften onion and peppers',text:'Heat {0} olive oil in a large pot. Add the onion and peppers and cook 5 minutes, stirring now and then, until soft.',uses:[{row:8,share:1},{row:1,words:'All, diced'},{row:2,words:'All, diced'}],timers:[{id:'t0',label:'5 minutes',min:300,max:300}],original:[2]},
   {id:'garlic',title:'Stir in the garlic',text:'Add the garlic and stir for 30 seconds.',uses:[{row:3,words:'All, minced'}],timers:[{id:'t0',label:'30 seconds',min:30,max:30}],original:[2]},
   {id:'beef',title:'Brown the beef',text:'Add {0} ground beef and break it up as it cooks. Cook until it reaches 160°F inside.',uses:[{row:0,share:1}],temp:{f:160,for:'inside'},original:[3]},
   {id:'spices',title:'Stir in paste and spices',text:'Stir in {0} tomato paste, {1} chili powder, {2} cumin, {3} smoked paprika, {4} dried oregano, {5} sea salt and {6} black pepper. Cook 1 minute, stirring.',uses:[{row:6,share:1},{row:9,share:1},{row:10,share:1},{row:11,share:1},{row:12,share:1},{row:13,share:1},{row:14,share:1}],timers:[{id:'t0',label:'1 minute',min:60,max:60}],original:[3]},
   {id:'simmer',title:'Simmer the chili',text:'Add {0} crushed tomatoes, {1} beef broth and {2} cooked kidney beans. Bring to a simmer, then cook uncovered 30–40 minutes, stirring occasionally.',uses:[{row:4,share:1},{row:7,share:1},{row:5,share:1}],timers:[{id:'t0',label:'30–40 minutes',min:1800,max:2400}],original:[4]},
   {id:'adjust',title:'Adjust salt and thickness',text:'Taste and add more salt if it needs it. If the chili is thicker than you like, stir in a little water.',uses:[],original:[4]}
  ]
 },
 'starter-20261009-carrots':{
  source:'1m5z5si5ja8',
  description:'Carrot sticks roasted with olive oil, garlic and thyme until tender with browned edges, finished with lemon juice.',
  equipment:[
   {id:'e-oven',name:'Oven',basis:'stated'},
   {id:'e-sheet',name:'Baking sheet',basis:'implied',tip:'The carrots roast on it in one layer.'},
   {id:'e-board',name:'Cutting board and knife',basis:'implied'}
  ],
  notes:[4],
  steps:[
   {id:'preheat',title:'Heat the oven',text:'Heat the oven to 425°F.',uses:[],temp:{f:425,for:'oven'},original:[1]},
   {id:'cut',title:'Cut the carrots',text:'Scrub {0} carrots and cut them into sticks of similar size.',uses:[{row:0,share:1}],tip:'Sticks of the same size roast in the same time.',original:[1]},
   {id:'mince',title:'Mince the garlic',text:'Mince {0} garlic.',uses:[{row:2,share:1}],original:[2]},
   {id:'toss',title:'Season the carrots',text:'On the baking sheet, toss the carrots with {0} olive oil, the garlic, {1} fresh thyme, {2} sea salt and {3} black pepper. Spread them in one layer.',uses:[{row:1,share:1},{row:3,share:1},{row:4,share:1},{row:5,share:1},{row:0,words:'All, cut'},{row:2,words:'All, minced'}],tip:'Give the carrots room. Piled up, they steam instead of browning.',original:[2]},
   {id:'roast',title:'Roast until browned',text:'Roast 25–30 minutes, turning the carrots halfway through, until tender with browned edges.',uses:[],temp:{f:425,for:'oven'},timers:[{id:'t0',label:'25–30 minutes',min:1500,max:1800}],original:[3]},
   {id:'lemon',title:'Finish with lemon',text:'Squeeze the juice of the lemon ({0}) over the carrots.',uses:[{row:6,share:1}],original:[3]}
  ]
 },
 'starter-20261009-purple-potatoes':{
  source:'7k0n9xqa3i',
  description:'Purple potatoes roasted skin-on with olive oil, garlic and rosemary until tender and crisp at the edges.',
  equipment:[
   {id:'e-oven',name:'Oven',basis:'stated'},
   {id:'e-sheet',name:'Sheet pan',basis:'stated'},
   {id:'e-board',name:'Cutting board and knife',basis:'implied'},
   {id:'e-bowl',name:'Large bowl',basis:'implied',tip:'For tossing the potatoes with the oil and seasonings.'}
  ],
  steps:[
   {id:'preheat',title:'Heat the oven',text:'Heat the oven to 425°F.',uses:[],temp:{f:425,for:'oven'},original:[1]},
   {id:'cut',title:'Cut the potatoes',text:'Scrub {0} purple potatoes. Cut them into evenly sized 1-inch pieces, leaving the skins on.',uses:[{row:0,share:1}],tip:'Pieces of the same size roast in the same time.',original:[1]},
   {id:'herbs',title:'Prep garlic and rosemary',text:'Mince {0} garlic and finely chop {1} fresh rosemary.',uses:[{row:2,share:1},{row:3,share:1}],original:[2]},
   {id:'toss',title:'Season the potatoes',text:'In a large bowl, toss the potatoes with {0} olive oil, the garlic, the rosemary, {1} sea salt and {2} black pepper.',uses:[{row:1,share:1},{row:4,share:1},{row:5,share:1},{row:0,words:'All, cut'},{row:2,words:'All, minced'},{row:3,words:'All, chopped'}],original:[2]},
   {id:'spread',title:'Spread on the sheet pan',text:'Spread the potatoes on a sheet pan, cut side down.',uses:[],tip:'Cut sides touching the pan are the ones that turn crisp.',original:[3]},
   {id:'roast',title:'Roast until crisp',text:'Roast 30–35 minutes, turning once, until tender and crisp at the edges.',uses:[],temp:{f:425,for:'oven'},timers:[{id:'t0',label:'30–35 minutes',min:1800,max:2100}],original:[3]}
  ]
 },
 'starter-20261009-smoothie':{
  source:'1rncnhs5tnh',
  description:'A blended smoothie of frozen blueberries, kale, banana, plain Greek yogurt and chia seeds.',
  equipment:[
   {id:'e-blender',name:'Blender',basis:'implied',tip:'Everything is blended until smooth.'},
   {id:'e-measure',name:'Measuring cups and spoons',basis:'implied'}
  ],
  notes:[3],
  steps:[
   {id:'kale',title:'Prep the kale',text:'Wash the kale and remove the tough stems. Loosely pack the leaves to measure {0}.',uses:[{row:1,share:1}],original:[1]},
   {id:'greens',title:'Blend water and kale',text:'Put {0} filtered water and the kale in the blender. Blend them first, before anything else goes in.',uses:[{row:5,share:1},{row:1,words:'All, stemmed'}],tip:'Blending the greens with the water first breaks them down, so no leafy bits are left.',original:[2]},
   {id:'blend',title:'Blend until smooth',text:'Peel the banana ({1}). Add it to the blender with {0} frozen blueberries, {2} Greek yogurt and {3} chia seeds. Blend until smooth, adding a little more water if it is too thick.',uses:[{row:0,share:1},{row:2,share:1},{row:3,share:1},{row:4,share:1}],original:[2]}
  ]
 },
 'starter-20261009-dolce-bowl':{
  source:'3uwduc3huh',
  description:'Warm oat bran with chia and blueberries, topped with hemp hearts, raisins, dried mulberries and almond butter.',
  equipment:[
   {id:'e-pan',name:'Small saucepan',basis:'implied',tip:'The oat bran simmers in water on the stove.'},
   {id:'e-bowls',name:'Serving bowls',basis:'stated'}
  ],
  before:[1],
  notes:[5],
  steps:[
   {id:'simmer',title:'Simmer the oat bran',text:'Cook {0} oat bran in {1} filtered water, following the package directions. It typically simmers 3–5 minutes.',uses:[{row:0,share:1},{row:7,share:1}],timers:[{id:'t0',label:'3–5 minutes',min:180,max:300}],original:[2]},
   {id:'chia',title:'Stir in chia and berries',text:'Stir in {0} chia seeds and {1} frozen blueberries. Let it stand 2 minutes.',uses:[{row:1,share:1},{row:5,share:1}],timers:[{id:'t0',label:'2 minutes',min:120,max:120}],original:[3]},
   {id:'divide',title:'Divide into bowls',text:'Divide the oat bran evenly among the bowls, one for each serving.',uses:[],original:[3]},
   {id:'top',title:'Add the toppings',text:'Top the bowls with {0} hemp hearts, {1} raisins, {2} dried mulberries and {3} almond butter.',uses:[{row:2,share:1},{row:3,share:1},{row:4,share:1},{row:6,share:1}],original:[4]}
  ]
 },
 'starter-20261009-salmon':{
  source:'26n2c0b6ezo',
  description:'Salmon roasted with lemon, dill and olive oil beside garlicky roasted mushrooms.',
  equipment:[
   {id:'e-oven',name:'Oven',basis:'stated'},
   {id:'e-trays',name:'Two baking trays',basis:'stated'},
   {id:'e-board',name:'Cutting board and knife',basis:'implied'},
   {id:'e-brush',name:'Pastry brush or spoon',basis:'implied',tip:'For brushing the oil over the salmon.'},
   {id:'e-thermometer',name:'Instant-read thermometer',basis:'implied',tip:'The recipe cooks the salmon to a center temperature; a thermometer is the way to check it.'}
  ],
  before:[1],
  notes:[5],
  steps:[
   {id:'preheat',title:'Heat the oven',text:'Heat the oven to 400°F.',uses:[],temp:{f:400,for:'oven'},original:[2]},
   {id:'prep',title:'Slice and mince',text:'Slice {0} mushrooms and the lemon ({1}). Mince {2} garlic.',uses:[{row:1,share:1},{row:3,share:1},{row:4,share:1}],original:[2,3]},
   {id:'toss',title:'Season the mushrooms',text:'On the first tray, toss the mushrooms with {0} olive oil, the garlic, {1} sea salt and {2} black pepper.',uses:[{row:2,amount:2,unit:'tbsp'},{row:6,share:0.5},{row:7,share:0.5},{row:1,words:'All, sliced'},{row:4,words:'All, minced'}],original:[2]},
   {id:'mushrooms',title:'Roast the mushrooms',text:'Roast the mushrooms 15 minutes.',uses:[],temp:{f:400,for:'oven'},timers:[{id:'t0',label:'15 minutes',min:900,max:900}],tip:'Get the salmon ready on the second tray while the mushrooms roast.',original:[2]},
   {id:'season',title:'Season the salmon',text:'Place {0} salmon skin side down on the second tray. Brush it with the rest of the olive oil. Sprinkle on the rest of the salt ({1}) and pepper ({2}), then {3} fresh dill, and lay the lemon slices on top.',uses:[{row:0,share:1},{row:6,share:0.5},{row:7,share:0.5},{row:5,share:1},{row:2,words:'The rest'},{row:3,words:'All, sliced'}],original:[3]},
   {id:'roast',title:'Roast the salmon',text:'Put the salmon in the oven with the mushrooms. Roast 12–18 minutes, depending on thickness, until the center reaches 145°F. Keep the mushrooms roasting until tender and browned.',uses:[],temp:{f:145,for:'inside'},timers:[{id:'t0',label:'12–18 minutes',min:720,max:1080}],tip:'Check the thickest part of the salmon. Thin pieces finish near the low end of the time.',original:[4]}
  ]
 },
 'starter-20261009-egg-skillet':{
  source:'xu8ddwowcv',
  description:'Eggs cooked gently with butter-softened tomato and wilted spinach, topped with sliced avocado.',
  equipment:[
   {id:'e-skillet',name:'Skillet',basis:'stated'},
   {id:'e-board',name:'Cutting board and knife',basis:'implied'},
   {id:'e-bowl',name:'Bowl and whisk or fork',basis:'implied',tip:'For whisking the eggs with the salt and pepper.'},
   {id:'e-spatula',name:'Spatula',basis:'implied',tip:'For folding the eggs as they cook.'}
  ],
  before:[1],
  steps:[
   {id:'prep',title:'Dice and slice',text:'Dice the tomato ({0}) and slice the avocado ({1}).',uses:[{row:2,share:1},{row:3,share:1}],original:[2]},
   {id:'tomato',title:'Soften the tomato',text:'Melt {0} butter in the skillet. Add the tomato and cook until soft.',uses:[{row:4,share:1},{row:2,words:'All, diced'}],original:[2]},
   {id:'spinach',title:'Wilt the spinach',text:'Add {0} spinach and stir until it wilts.',uses:[{row:1,share:1}],original:[2]},
   {id:'whisk',title:'Whisk the eggs',text:'Whisk {0} eggs with {1} sea salt and {2} black pepper.',uses:[{row:0,share:1},{row:5,share:1},{row:6,share:1}],original:[3]},
   {id:'eggs',title:'Cook the eggs',text:'Pour the eggs into the skillet. Cook gently, folding them over, until fully set, with whites and yolks firm. Do not serve raw egg.',uses:[{row:0,words:'All, whisked'}],tip:'Keep the heat gentle and fold slowly. The eggs are done when no wet, shiny egg is left.',original:[3,4]},
   {id:'serve',title:'Plate and top',text:'Divide the eggs among plates and top with the avocado.',uses:[{row:3,words:'All, sliced'}],original:[4]}
  ]
 },
 'starter-20261009-beef-bowl':{
  source:'1dxo4a1rirs',
  description:'Roasted sweet potatoes and broccoli with cumin-paprika ground beef, topped with sliced avocado.',
  equipment:[
   {id:'e-oven',name:'Oven',basis:'stated'},
   {id:'e-tray',name:'Baking tray',basis:'stated'},
   {id:'e-skillet',name:'Skillet',basis:'stated'},
   {id:'e-board',name:'Cutting board and knife',basis:'implied'},
   {id:'e-thermometer',name:'Instant-read thermometer',basis:'implied',tip:'The recipe cooks the beef to an inside temperature; a thermometer is the way to check it.'}
  ],
  before:[1],
  steps:[
   {id:'preheat',title:'Heat the oven',text:'Heat the oven to 425°F.',uses:[],temp:{f:425,for:'oven'},original:[2]},
   {id:'cut',title:'Cut the vegetables',text:'Cube {0} sweet potatoes and cut {1} broccoli into florets. Keep them apart.',uses:[{row:1,share:1},{row:2,share:1}],tip:'Cubes of the same size roast evenly.',original:[2]},
   {id:'potatoes',title:'Season the sweet potatoes',text:'On the baking tray, toss the sweet potatoes with {0} olive oil and {1} sea salt.',uses:[{row:5,amount:1,unit:'tbsp'},{row:8,share:0.5},{row:1,words:'All, cubed'}],original:[2]},
   {id:'roast1',title:'Roast the sweet potatoes',text:'Roast 15 minutes.',uses:[],temp:{f:425,for:'oven'},timers:[{id:'t0',label:'15 minutes',min:900,max:900}],original:[2]},
   {id:'broccoli',title:'Toss the broccoli',text:'Toss the broccoli with the rest of the olive oil.',uses:[{row:5,words:'The rest'},{row:2,words:'All, in florets'}],original:[3]},
   {id:'roast2',title:'Roast them together',text:'Add the broccoli to the tray with the sweet potatoes and roast 15–20 minutes more.',uses:[],temp:{f:425,for:'oven'},timers:[{id:'t0',label:'15–20 minutes',min:900,max:1200}],original:[3]},
   {id:'dice',title:'Dice onion and garlic',text:'While the vegetables roast, dice the onion ({0}) and mince {1} garlic.',uses:[{row:3,share:1},{row:4,share:1}],original:[4]},
   {id:'onion',title:'Soften the onion',text:'Cook the onion in the skillet, stirring now and then, until soft.',uses:[{row:3,words:'All, diced'}],original:[4]},
   {id:'beef',title:'Cook the beef',text:'Add {0} ground beef, the garlic, {1} cumin, {2} smoked paprika, the rest of the salt ({3}) and {4} black pepper. Cook, breaking the beef up, until it reaches 160°F inside.',uses:[{row:0,share:1},{row:7,share:1},{row:6,share:1},{row:8,share:0.5},{row:9,share:1},{row:4,words:'All, minced'}],temp:{f:160,for:'inside'},original:[4]},
   {id:'bowls',title:'Build the bowls',text:'Slice the avocado ({0}). Divide the vegetables and beef among the bowls and top with the avocado.',uses:[{row:10,share:1}],original:[5]}
  ]
 }
};
