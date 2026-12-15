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
 }
};
