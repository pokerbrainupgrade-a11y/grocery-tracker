// Hand-written guides for the AIP collection. Each `source` is the recipe's hash (guide-model.js sourceHash);
// when the recipe text changes, the app falls back to its parser-built guide until this file is updated.
// Step `original` lists the 1-based lines of the recipe's method that the step comes from.
export const AIP_GUIDES={
 'aip-20261009-carnitas':{
  source:'oimjsdlvax',
  description:'Slow-cooked pork shoulder, shredded and broiled until crisp, served in butter lettuce cups with a lime-cilantro slaw.',
  equipment:[
   {id:'e-slow-cooker',name:'Slow cooker',basis:'stated'},
   {id:'e-baking-sheet',name:'Baking sheet',basis:'stated'},
   {id:'e-broiler',name:'Oven with a broiler',basis:'stated'},
   {id:'e-forks',name:'Two forks',basis:'implied',tip:'For pulling the cooked pork into shreds.'},
   {id:'e-board',name:'Cutting board and knife',basis:'implied',tip:'For halving the citrus and slicing the avocado.'},
   {id:'e-bowl',name:'Mixing bowl',basis:'implied',tip:'For tossing the slaw.'}
  ],
  variations:[{id:'cook',label:'Slow cooker setting',options:[
   {id:'low',label:'Low · 7–8 hours',overrides:{time:'Approximately 7–8 hours on low'}},
   {id:'high',label:'High · about 4 hours',overrides:{time:'4 hours 15 minutes on high',steps:{
    cook:{text:'Cover and cook on high for about 4 hours, until the pork is tender enough to shred.',timers:[{id:'t0',label:'4 hours',min:14400,max:14400}]}
   }}}
  ]}],
  steps:[
   {id:'juice',title:'Juice the orange',text:'Halve the orange ({0}) and squeeze out the juice. It goes into the slow cooker next.',uses:[{row:2,share:1}],original:[1]},
   {id:'load',title:'Fill the slow cooker',text:'Put {0} pork shoulder in the slow cooker. Add {1} bone broth, the orange juice, {2} garlic, {3} dried oregano, {4} turmeric and sea salt to taste.',uses:[{row:0,share:1},{row:1,share:1},{row:4,share:1},{row:5,share:1},{row:6,share:1},{row:12,words:'To taste'}],original:[1]},
   {id:'cook',title:'Slow-cook the pork',text:'Cover and cook on low for 7–8 hours, until the pork is tender enough to shred.',uses:[],timers:[{id:'t0',label:'7–8 hours',min:25200,max:28800}],tip:'Keep the lid on while it cooks. Each peek lets heat out and adds time.',original:[2]},
   {id:'shred',title:'Shred the pork',text:'Lift the pork out and pull it into shreds with two forks. Spread the shredded pork on a baking sheet in an even layer.',uses:[{row:0,words:'All of it, cooked'}],original:[3]},
   {id:'broil',title:'Broil until crisp',text:'Turn on the broiler. Drizzle the pork with {0} avocado oil and broil 3–5 minutes, until the edges are crisp.',uses:[{row:7,share:1}],timers:[{id:'t0',label:'3–5 minutes',min:180,max:300}],tip:'Stay close to the oven. Broiled edges go from crisp to burnt quickly.',original:[4]},
   {id:'slaw',title:'Make the slaw',text:'Squeeze the juice from the limes ({0}). In a bowl, toss {1} shredded red cabbage with the lime juice and {2} chopped cilantro.',uses:[{row:3,share:1},{row:8,share:1},{row:9,share:1}],original:[5]},
   {id:'serve',title:'Fill the lettuce cups',text:'Slice the avocado ({0}). Spoon the carnitas into butter lettuce leaves, top with the slaw and avocado, and serve.',uses:[{row:10,share:1},{row:11,words:'To taste'}],original:[6]}
  ]
 },
 'aip-20261009-short-ribs':{
  source:'jkdqz6or59',
  description:'Beef short ribs seared, then braised in the oven with balsamic, broth and herbs, served over cauliflower mash.',
  equipment:[
   {id:'e-oven',name:'Oven',basis:'stated'},
   {id:'e-pot',name:'Oven-safe pot with a lid (such as a Dutch oven)',basis:'implied',tip:'The ribs are seared, then covered and braised in the oven, so one pot that goes from stove to oven does both.'},
   {id:'e-steamer',name:'Pot with a steamer basket',basis:'implied',tip:'For steaming the cauliflower.'},
   {id:'e-blender',name:'Blender or food processor',basis:'implied',tip:'For blending the cauliflower into a mash.'},
   {id:'e-board',name:'Cutting board and knife',basis:'implied',tip:'For the onion, garlic and cauliflower.'},
   {id:'e-tongs',name:'Tongs',basis:'implied',tip:'For turning the ribs while they brown.'}
  ],
  steps:[
   {id:'preheat',title:'Heat the oven',text:'Heat the oven to 325°F. It warms up while you brown the ribs.',uses:[],temp:{f:325,for:'oven'},original:[1]},
   {id:'season',title:'Season the short ribs',text:'Season {0} short ribs on all sides with sea salt.',uses:[{row:0,share:1},{row:10,words:'To taste'}],tip:'Pat the ribs dry with paper towels first. Dry meat browns; wet meat steams.',original:[2]},
   {id:'sear',title:'Brown the ribs',text:'Heat {0} olive oil in the oven-safe pot on the stove. Sear the short ribs, turning them, until browned on all sides.',uses:[{row:7,share:1},{row:0,words:'All, seasoned'}],tip:'Brown them in batches if they do not fit in one layer. Crowded ribs steam instead of browning.',original:[2]},
   {id:'chop',title:'Chop the onion and garlic',text:'Chop the onion ({0}). Peel and mince {1} garlic.',uses:[{row:3,share:1},{row:4,share:1}],original:[3]},
   {id:'add',title:'Add the braising liquid',text:'Add the onion and garlic to the pot with the ribs. Pour in {0} bone broth and {1} balsamic vinegar, and add {2} rosemary and {3} thyme.',uses:[{row:1,share:1},{row:2,share:1},{row:5,share:1},{row:6,share:1},{row:3,words:'All, chopped'},{row:4,words:'All, minced'}],original:[3]},
   {id:'braise',title:'Braise in the oven',text:'Cover the pot and braise in the oven for about 3 hours, until the ribs are fork-tender.',uses:[],temp:{f:325,for:'oven'},timers:[{id:'t0',label:'3 hours',min:10800,max:10800}],tip:'Keep the lid on. The steam trapped inside is what makes the meat tender.',original:[4]},
   {id:'steam',title:'Steam the cauliflower',text:'Near the end of the braise, cut the cauliflower ({0}) into florets and steam them until soft.',uses:[{row:8,share:1}],original:[5]},
   {id:'mash',title:'Blend the cauliflower mash',text:'Blend the steamed cauliflower with {0} avocado oil and sea salt until smooth.',uses:[{row:9,share:1},{row:8,words:'All, steamed'},{row:10,words:'To taste'}],original:[6]},
   {id:'serve',title:'Serve over the mash',text:'Spoon the cauliflower mash onto plates. Top with the short ribs and spoon the braising juices over them.',uses:[],original:[7]}
  ]
 },
 'aip-20261009-lamb-chops':{
  source:'1wbe7wouhwr',
  description:'Lamb loin chops rubbed with garlic, thyme and lemon zest, seared in cast iron, with roasted carrots, parsnips and beets.',
  equipment:[
   {id:'e-oven',name:'Oven',basis:'stated'},
   {id:'e-skillet',name:'Cast-iron skillet',basis:'stated'},
   {id:'e-sheet',name:'Baking sheet',basis:'implied',tip:'For roasting the vegetables in one layer.'},
   {id:'e-thermometer',name:'Instant-read thermometer',basis:'implied',tip:'The recipe cooks the lamb to an inside temperature; a thermometer is the way to check it.'},
   {id:'e-peeler',name:'Vegetable peeler',basis:'implied',tip:'For peeling the carrots, parsnips and beets.'},
   {id:'e-zester',name:'Zester or fine grater',basis:'implied',tip:'For the lemon zest.'},
   {id:'e-board',name:'Cutting board and knife',basis:'implied'},
   {id:'e-bowl',name:'Mixing bowl',basis:'implied',tip:'For tossing the vegetables with oil.'}
  ],
  steps:[
   {id:'preheat',title:'Heat the oven',text:'Heat the oven to 425°F.',uses:[],temp:{f:425,for:'oven'},original:[1]},
   {id:'dice',title:'Peel and dice the vegetables',text:'Peel and dice the carrots ({0}), parsnips ({1}) and golden beets ({2}).',uses:[{row:1,share:1},{row:2,share:1},{row:3,share:1}],tip:'Cut the pieces about the same size so they finish roasting at the same time.',original:[2]},
   {id:'toss',title:'Toss with oil and rosemary',text:'In a bowl, toss the diced vegetables with {0} olive oil, {1} rosemary and sea salt. Spread them on the baking sheet in one layer.',uses:[{row:4,amount:2,unit:'tbsp'},{row:6,share:1},{row:1,words:'All, diced'},{row:2,words:'All, diced'},{row:3,words:'All, diced'},{row:9,words:'To taste'}],original:[3]},
   {id:'roast',title:'Roast the vegetables',text:'Roast for 25–30 minutes. Start the lamb while they roast.',uses:[],temp:{f:425,for:'oven'},timers:[{id:'t0',label:'25–30 minutes',min:1500,max:1800}],original:[4]},
   {id:'rub',title:'Rub the lamb',text:'Mince {0} garlic and zest the lemon ({1}). Rub the lamb chops ({2}) with the rest of the olive oil, the garlic, {3} thyme, the lemon zest and sea salt.',uses:[{row:5,share:1},{row:8,share:1},{row:0,share:1},{row:7,share:1},{row:4,words:'The rest'},{row:9,words:'To taste'}],tip:'Keep the zested lemon. It is cut into wedges for serving.',original:[5]},
   {id:'sear',title:'Sear the lamb',text:'Heat the cast-iron skillet. Sear the lamb chops, turning them, until they reach at least 145°F inside.',uses:[{row:0,words:'All, rubbed'}],temp:{f:145,for:'inside'},tip:'Let the skillet get hot before the chops go in, so they brown instead of steaming.',original:[6]},
   {id:'rest',title:'Rest the lamb',text:'Move the chops to a plate and let them rest for 3 minutes.',uses:[],timers:[{id:'t0',label:'3 minutes',min:180,max:180}],tip:'Resting lets the juices settle back into the meat instead of running onto the plate.',original:[6]},
   {id:'serve',title:'Serve with the vegetables',text:'Cut the zested lemon into wedges. Serve the lamb with the roasted vegetables and the lemon wedges.',uses:[{row:8,words:'All, cut into wedges'}],original:[7]}
  ]
 },
 'aip-20261009-coconut-soup':{
  source:'56efy8n4mr',
  description:'Chicken thighs simmered in coconut milk and bone broth with ginger, garlic, shiitakes, carrots and bok choy.',
  equipment:[
   {id:'e-pot',name:'Large pot',basis:'stated'},
   {id:'e-thermometer',name:'Instant-read thermometer',basis:'implied',tip:'The recipe cooks the chicken to an inside temperature; a thermometer is the way to check it.'},
   {id:'e-forks',name:'Two forks',basis:'implied',tip:'For shredding the cooked chicken.'},
   {id:'e-board',name:'Cutting board and knife',basis:'implied'},
   {id:'e-grater',name:'Fine grater',basis:'implied',tip:'For grating the ginger.'}
  ],
  steps:[
   {id:'prep',title:'Prep the vegetables',text:'Mince {0} garlic and grate {1} fresh ginger. Slice {2} shiitake mushrooms and the carrots ({3}). Chop {4} bok choy.',uses:[{row:7,share:1},{row:6,share:1},{row:4,share:1},{row:5,share:1},{row:3,share:1}],original:[2,3,6]},
   {id:'heat',title:'Heat the coconut oil',text:'Heat {0} coconut oil in the large pot over medium heat.',uses:[{row:10,share:1}],original:[1]},
   {id:'saute',title:'Sauté garlic and ginger',text:'Add the garlic and ginger and sauté for 1 minute, stirring.',uses:[{row:7,words:'All, minced'},{row:6,words:'All, grated'}],timers:[{id:'t0',label:'1 minute',min:60,max:60}],tip:'Keep stirring. Garlic turns bitter if it burns.',original:[2]},
   {id:'add',title:'Add chicken and liquids',text:'Add {0} chicken thighs, {1} bone broth, {2} coconut milk and the mushrooms.',uses:[{row:0,share:1},{row:2,share:1},{row:1,share:1},{row:4,words:'All, sliced'}],original:[3]},
   {id:'simmer',title:'Simmer the soup',text:'Simmer for 20–25 minutes, until the chicken reaches 165°F inside.',uses:[],temp:{f:165,for:'inside'},timers:[{id:'t0',label:'20–25 minutes',min:1200,max:1500}],original:[4]},
   {id:'shred',title:'Shred the chicken',text:'Lift the chicken out of the pot, shred it with two forks, and return it to the soup.',uses:[{row:0,words:'All, cooked'}],original:[5]},
   {id:'veg',title:'Add the vegetables',text:'Add the carrots, bok choy and {0} coconut aminos. Simmer another 5–7 minutes.',uses:[{row:8,share:1},{row:5,words:'All, sliced'},{row:3,words:'All, chopped'}],timers:[{id:'t0',label:'5–7 minutes',min:300,max:420}],original:[6,7]},
   {id:'finish',title:'Finish with lime and cilantro',text:'Squeeze in the juice of the lime ({0}) and stir. Taste and add sea salt if it needs it. Top with cilantro leaves.',uses:[{row:9,share:1},{row:12,words:'To taste'},{row:11}],original:[8]}
  ]
 },
 'aip-20261009-cod-salsa':{
  source:'1u32tmyjiv2',
  description:'Pan-seared cod seasoned with turmeric and garlic, topped with mango-avocado salsa, with sautéed broccolini.',
  equipment:[
   {id:'e-skillet',name:'Skillet',basis:'stated'},
   {id:'e-thermometer',name:'Instant-read thermometer',basis:'implied',tip:'The recipe cooks the cod to an inside temperature; a thermometer is the way to check it.'},
   {id:'e-spatula',name:'Thin spatula',basis:'implied',tip:'For turning the fish without breaking it.'},
   {id:'e-board',name:'Cutting board and knife',basis:'implied'},
   {id:'e-bowl',name:'Mixing bowl',basis:'implied',tip:'For the salsa.'}
  ],
  steps:[
   {id:'salsa',title:'Make the salsa',text:'Dice the mango ({0}) and the avocado ({1}). Finely chop {2} red onion. Squeeze the juice from the lime ({3}). In a bowl, gently mix the mango, avocado and onion with {4} cilantro and the lime juice.',uses:[{row:1,share:1},{row:2,share:1},{row:3,share:1},{row:4,share:1},{row:5,share:1}],original:[1]},
   {id:'season',title:'Season the cod',text:'Season the cod ({0}) with {1} turmeric, {2} garlic powder and sea salt.',uses:[{row:0,share:1},{row:7,share:1},{row:8,share:1},{row:10,words:'To taste'}],tip:'Pat the fillets dry with paper towels first so the seasoning sticks and the fish browns.',original:[2]},
   {id:'heat',title:'Heat the oil',text:'Heat {0} olive oil in the skillet.',uses:[{row:6,amount:1,unit:'tbsp'}],original:[3]},
   {id:'cook',title:'Cook the cod',text:'Cook the cod about 3–5 minutes per side, depending on thickness, until it reaches 145°F inside.',uses:[{row:0,words:'All, seasoned'}],temp:{f:145,for:'inside'},timers:[{id:'t0',label:'3–5 minutes per side',min:180,max:300}],tip:'Turn the fish only once. It releases from the pan more easily when the first side is browned.',original:[4]},
   {id:'broccolini',title:'Sauté the broccolini',text:'Move the cod to a plate. Heat the rest of the olive oil in the skillet and sauté {0} broccolini until tender-crisp.',uses:[{row:9,share:1},{row:6,words:'The rest'}],original:[5]},
   {id:'serve',title:'Serve with salsa',text:'Top the cod with the mango-avocado salsa and serve the broccolini alongside.',uses:[],original:[6]}
  ]
 },
 'aip-20261009-bison-burgers':{
  source:'10mj5qf16xl',
  description:'Bison burgers wrapped in butter lettuce with caramelized onions and avocado, served with roasted sweet potato wedges.',
  equipment:[
   {id:'e-oven',name:'Oven',basis:'stated'},
   {id:'e-sheet',name:'Baking sheet',basis:'implied',tip:'For roasting the wedges.'},
   {id:'e-skillet-onion',name:'Skillet for the onions',basis:'implied',tip:'The onions cook slowly while the burgers are made, so they need their own pan.'},
   {id:'e-skillet',name:'Skillet for the burgers',basis:'implied'},
   {id:'e-thermometer',name:'Instant-read thermometer',basis:'implied',tip:'The recipe cooks the burgers to an inside temperature; a thermometer is the way to check it.'},
   {id:'e-board',name:'Cutting board and knife',basis:'implied'},
   {id:'e-bowl',name:'Mixing bowl',basis:'implied',tip:'For tossing the wedges and mixing the bison.'}
  ],
  steps:[
   {id:'preheat',title:'Heat the oven',text:'Heat the oven to 425°F.',uses:[],temp:{f:425,for:'oven'},original:[1]},
   {id:'wedges',title:'Cut and season the wedges',text:'Cut the sweet potatoes ({0}) into wedges. Toss them with {1} avocado oil, {2} dried rosemary and sea salt, and spread them on the baking sheet.',uses:[{row:1,share:1},{row:5,amount:1,unit:'tbsp'},{row:6,share:1},{row:8,words:'To taste'}],original:[2]},
   {id:'roast',title:'Roast the wedges',text:'Roast for 25–30 minutes. Start the onions while they roast.',uses:[],temp:{f:425,for:'oven'},timers:[{id:'t0',label:'25–30 minutes',min:1500,max:1800}],original:[3]},
   {id:'onions',title:'Caramelize the onions',text:'Slice the onions ({0}). Heat {1} avocado oil in a skillet over medium-low heat. Add the onions and cook slowly for 20 minutes, stirring now and then.',uses:[{row:2,share:1},{row:5,amount:1,unit:'tbsp'}],timers:[{id:'t0',label:'20 minutes',min:1200,max:1200}],tip:'Keep the heat low. If the onions start to burn, turn it down rather than up.',original:[4]},
   {id:'patties',title:'Shape the patties',text:'Mix {0} ground bison with {1} garlic powder and sea salt. Shape it into patties, one per serving (4 for the recipe as written).',uses:[{row:0,share:1},{row:7,share:1},{row:8,words:'To taste'}],tip:'Handle the meat gently and only until mixed. Overworked burgers turn dense.',original:[5]},
   {id:'sear',title:'Sear the burgers',text:'Heat the rest of the avocado oil in a skillet. Sear the burgers, turning once, until they reach 160°F inside.',uses:[{row:5,words:'The rest'}],temp:{f:160,for:'inside'},original:[6]},
   {id:'wrap',title:'Wrap the burgers',text:'Slice the avocado ({0}). Wrap each burger in butter lettuce leaves ({1}) with caramelized onions and avocado.',uses:[{row:3,share:1},{row:4,share:1}],original:[7]},
   {id:'serve',title:'Serve with wedges',text:'Cut the lemon ({0}) into wedges. Serve the burgers with the sweet potato wedges and lemon.',uses:[{row:9,share:1}],original:[8]}
  ]
 },
 'aip-20261009-turkey-stuffing':{
  source:'1irw0d75so2',
  description:'Turkey breast roasted with garlic and rosemary, sliced over a cauliflower, apple, celery and sage stuffing.',
  equipment:[
   {id:'e-oven',name:'Oven',basis:'stated'},
   {id:'e-pan',name:'Roasting pan or baking dish',basis:'implied',tip:'For roasting the turkey breast.'},
   {id:'e-skillet',name:'Large skillet with a lid',basis:'implied',tip:'The stuffing is sautéed, then covered to cook.'},
   {id:'e-thermometer',name:'Instant-read thermometer',basis:'implied',tip:'The recipe roasts the turkey to an inside temperature; a thermometer is the way to check it.'},
   {id:'e-board',name:'Cutting board and knife',basis:'implied'}
  ],
  unplaced:[{row:8,reason:'The olive oil goes on the turkey and into the stuffing pan, but the recipe does not say how to split it between them.'}],
  steps:[
   {id:'preheat',title:'Heat the oven',text:'Heat the oven to 375°F.',uses:[],temp:{f:375,for:'oven'},original:[1]},
   {id:'rub',title:'Rub the turkey',text:'Mince {0} garlic. Rub {1} turkey breast with some of the olive oil, the garlic, {2} rosemary and sea salt. Keep the rest of the oil for the stuffing. Set the turkey in the roasting pan.',uses:[{row:5,share:1},{row:0,share:1},{row:7,share:1},{row:8,words:'Some, to coat'},{row:10,words:'To taste'}],original:[2]},
   {id:'roast',title:'Roast the turkey',text:'Roast about 40–55 minutes, until the turkey reaches 165°F inside.',uses:[],temp:{f:375,for:'oven'},timers:[{id:'t0',label:'40–55 minutes',min:2400,max:3300}],tip:'Check the temperature in the thickest part of the breast, starting at the low end of the time.',original:[3]},
   {id:'chop',title:'Chop the stuffing vegetables',text:'While the turkey roasts, chop the onion ({0}) and the celery ({1}). Core and chop the apples ({2}). Chop the cauliflower ({3}) into small pieces.',uses:[{row:4,share:1},{row:3,share:1},{row:2,share:1},{row:1,share:1}],original:[4,5]},
   {id:'saute',title:'Sauté onion and celery',text:'Heat the rest of the olive oil in the large skillet. Sauté the onion and celery.',uses:[{row:8,words:'The rest'},{row:4,words:'All, chopped'},{row:3,words:'All, chopped'}],original:[4]},
   {id:'add',title:'Add apples and cauliflower',text:'Add the apples, cauliflower, {0} sage and {1} bone broth.',uses:[{row:6,share:1},{row:9,share:1},{row:2,words:'All, chopped'},{row:1,words:'All, chopped'}],original:[5]},
   {id:'cover',title:'Cover and cook the stuffing',text:'Cover and cook for 12–15 minutes, until tender.',uses:[],timers:[{id:'t0',label:'12–15 minutes',min:720,max:900}],original:[6]},
   {id:'rest',title:'Rest the turkey',text:'Move the turkey to a cutting board and let it rest.',uses:[],tip:'The recipe gives no rest time. A short rest lets the juices settle so the slices stay moist.',original:[7]},
   {id:'serve',title:'Slice and serve',text:'Slice the turkey and serve it over the apple-sage stuffing.',uses:[],original:[7]}
  ]
 },
 'aip-20261009-scallops':{
  source:'1p4n2logcnd',
  description:'Seared sea scallops on a butternut squash and coconut milk purée, with garlicky Swiss chard, thyme and lemon.',
  equipment:[
   {id:'e-oven',name:'Oven',basis:'stated'},
   {id:'e-sheet',name:'Baking sheet',basis:'implied',tip:'For roasting the squash.'},
   {id:'e-blender',name:'Blender or food processor',basis:'implied',tip:'For blending the squash smooth.'},
   {id:'e-skillet',name:'Large skillet',basis:'implied',tip:'For the chard and then the scallops.'},
   {id:'e-peeler',name:'Vegetable peeler',basis:'implied',tip:'For peeling the squash.'},
   {id:'e-board',name:'Cutting board and knife',basis:'implied'}
  ],
  steps:[
   {id:'preheat',title:'Heat the oven',text:'Heat the oven to 425°F.',uses:[],temp:{f:425,for:'oven'},original:[2]},
   {id:'cube',title:'Peel and cube the squash',text:'Peel the butternut squash ({0}), scoop out the seeds and cut it into cubes.',uses:[{row:1,share:1}],tip:'Cut a thin slice off one side first so the squash sits flat and does not roll.',original:[1]},
   {id:'roast',title:'Roast the squash',text:'Toss the squash with {0} olive oil, spread it on the baking sheet and roast for 25–30 minutes.',uses:[{row:3,amount:1,unit:'tbsp'},{row:1,words:'All, cubed'}],temp:{f:425,for:'oven'},timers:[{id:'t0',label:'25–30 minutes',min:1500,max:1800}],original:[2]},
   {id:'puree',title:'Blend the purée',text:'Blend the roasted squash with {0} coconut milk and sea salt until smooth.',uses:[{row:2,share:1},{row:1,words:'All, roasted'},{row:8,words:'To taste'}],original:[3]},
   {id:'chard',title:'Sauté the chard',text:'Chop the Swiss chard ({0}) and mince {1} garlic. Heat {2} olive oil in the skillet and sauté the chard and garlic.',uses:[{row:6,share:1},{row:4,share:1},{row:3,amount:1,unit:'tbsp'}],tip:'The chard shrinks a lot as it cooks, so a full pan is fine.',original:[4]},
   {id:'dry',title:'Dry and season the scallops',text:'Move the chard to a plate. Pat {0} scallops completely dry with paper towels and season them with sea salt.',uses:[{row:0,share:1},{row:8,words:'To taste'}],tip:'Dry scallops get a golden crust. Wet ones steam and turn rubbery.',original:[5]},
   {id:'sear',title:'Sear the scallops',text:'Heat the rest of the olive oil in the skillet. Sear the scallops for about 2 minutes per side, until opaque and cooked through.',uses:[{row:3,words:'The rest'},{row:0,words:'All, dried'}],timers:[{id:'t0',label:'2 minutes per side',min:120,max:120}],tip:'Leave space between the scallops and do not move them until it is time to turn.',original:[6]},
   {id:'serve',title:'Plate and serve',text:'Cut the lemon ({0}) into wedges. Spoon the squash purée onto plates, add the chard and top with the scallops. Sprinkle with {1} thyme and serve with the lemon.',uses:[{row:7,share:1},{row:5,share:1}],original:[7]}
  ]
 },
 'aip-20261009-pulled-chicken':{
  source:'1ezx1ttjrqk',
  description:'Chicken thighs slow-cooked in apple cider with thyme, shredded and served over red cabbage braised with green apples.',
  equipment:[
   {id:'e-slow-cooker',name:'Slow cooker',basis:'stated'},
   {id:'e-skillet',name:'Large skillet with a lid',basis:'stated',tip:'The cabbage is braised covered.'},
   {id:'e-forks',name:'Two forks',basis:'implied',tip:'For shredding the cooked chicken.'},
   {id:'e-board',name:'Cutting board and knife',basis:'implied'}
  ],
  variations:[{id:'cook',label:'Slow cooker setting',options:[
   {id:'low',label:'Low · 6–7 hours',overrides:{time:'Approximately 6–7 hours on low'}},
   {id:'high',label:'High · about 4 hours',overrides:{time:'4 hours 15 minutes on high',steps:{
    cook:{text:'Cover and cook on high for about 4 hours, until the chicken is fully cooked and shreddable.',timers:[{id:'t0',label:'4 hours',min:14400,max:14400}]}
   }}}
  ]}],
  steps:[
   {id:'prep',title:'Slice the onion and garlic',text:'Slice the onion ({0}) and mince {1} garlic.',uses:[{row:3,share:1},{row:4,share:1}],original:[1]},
   {id:'load',title:'Fill the slow cooker',text:'Put {0} chicken thighs in the slow cooker. Add {1} apple cider, {2} apple cider vinegar, the onion, the garlic, {3} thyme and sea salt.',uses:[{row:0,share:1},{row:1,share:1},{row:2,share:1},{row:5,share:1},{row:3,words:'All, sliced'},{row:4,words:'All, minced'},{row:10,words:'To taste'}],original:[1]},
   {id:'cook',title:'Slow-cook the chicken',text:'Cover and cook on low for 6–7 hours, until the chicken is fully cooked and shreddable.',uses:[],timers:[{id:'t0',label:'6–7 hours',min:21600,max:25200}],tip:'Keep the lid on while it cooks. Each peek lets heat out and adds time.',original:[2]},
   {id:'shred',title:'Shred the chicken',text:'Shred the chicken with two forks and toss it with some of the cooking liquid.',uses:[{row:0,words:'All, cooked'}],original:[3]},
   {id:'slice',title:'Slice cabbage and apples',text:'Core and slice the red cabbage ({0}). Core and slice the green apples ({1}).',uses:[{row:6,share:1},{row:7,share:1}],tip:'The cabbage and apples take 15–20 minutes to braise, so start them when the chicken is close to done.',original:[5]},
   {id:'heat',title:'Heat the olive oil',text:'Heat {0} olive oil in a separate skillet.',uses:[{row:8,share:1}],original:[4]},
   {id:'cabbage',title:'Add cabbage and apples',text:'Add the sliced cabbage and apples to the skillet.',uses:[{row:6,words:'All, sliced'},{row:7,words:'All, sliced'}],original:[5]},
   {id:'braise',title:'Braise the cabbage',text:'Pour in {0} bone broth, cover and braise 15–20 minutes, until tender.',uses:[{row:9,share:1}],timers:[{id:'t0',label:'15–20 minutes',min:900,max:1200}],original:[6]},
   {id:'serve',title:'Serve the pulled chicken',text:'Spoon the braised cabbage and apples onto plates and top with the pulled chicken.',uses:[],original:[7]}
  ]
 },
 'aip-20261009-plantain-hash':{
  source:'22s9n0njidx',
  description:'A skillet hash of golden green plantains, ground beef, mushrooms, onion and kale with turmeric and thyme.',
  equipment:[
   {id:'e-skillet',name:'Large skillet',basis:'implied',tip:'Everything cooks in the same skillet.'},
   {id:'e-board',name:'Cutting board and knife',basis:'implied'},
   {id:'e-spoon',name:'Wooden spoon or spatula',basis:'implied',tip:'For breaking up the beef as it browns.'},
   {id:'e-plate',name:'Plate',basis:'implied',tip:'For holding the plantains while the beef cooks.'}
  ],
  steps:[
   {id:'plantains',title:'Peel and dice the plantains',text:'Peel the plantains ({0}) and dice them into small cubes.',uses:[{row:1,share:1}],tip:'Green plantain skin is tough. Cut off both ends, slit the skin lengthwise and pry it off with your thumb.',original:[1]},
   {id:'prep',title:'Prep the vegetables',text:'Chop {0} onion, slice {1} mushrooms and mince {2} garlic. Set them aside for later.',uses:[{row:4,share:1},{row:3,share:1},{row:7,share:1}],original:[5]},
   {id:'saute',title:'Sauté the plantains',text:'Heat {0} avocado oil in the skillet. Sauté the plantains until golden and tender, about 10–12 minutes.',uses:[{row:6,amount:1,unit:'tbsp'},{row:1,words:'All, diced'}],timers:[{id:'t0',label:'10–12 minutes',min:600,max:720}],original:[2]},
   {id:'remove',title:'Set the plantains aside',text:'Move the plantains to a plate and set them aside.',uses:[],original:[3]},
   {id:'beef',title:'Brown the beef',text:'Brown {0} ground beef in the same skillet, breaking it up as it cooks.',uses:[{row:0,share:1}],original:[4]},
   {id:'add',title:'Add vegetables and spices',text:'Add the rest of the avocado oil, the onion, mushrooms and garlic, {0} turmeric and {1} dried thyme. Stir and cook.',uses:[{row:8,share:1},{row:9,share:1},{row:6,words:'The rest'},{row:4,words:'All, chopped'},{row:3,words:'All, sliced'},{row:7,words:'All, minced'}],original:[5]},
   {id:'kale',title:'Wilt the kale',text:'Add {0} chopped kale and cook until wilted.',uses:[{row:2,share:1}],original:[6]},
   {id:'combine',title:'Return the plantains',text:'Return the plantains to the skillet and stir to combine. Taste and add sea salt if it needs it.',uses:[{row:1,words:'All, sautéed'},{row:10,words:'To taste'}],original:[7]},
   {id:'serve',title:'Serve with avocado',text:'Slice the avocado ({0}) and serve it on top of the hash.',uses:[{row:5,share:1}],original:[8]}
  ]
 }
};
