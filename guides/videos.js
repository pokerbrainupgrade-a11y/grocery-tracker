// Hand-written guides for the Saved Videos collection. See guides/aip.js for the format.
export const VIDEO_GUIDES={
 'fb-20261130-balsamic-chicken-crock-pot':{
  source:'jbjhbfiefj',
  description:'Chicken thighs slow-cooked on high with onion, balsamic vinegar and stewed tomatoes, served over rice.',
  equipment:[
   {id:'e-slow-cooker',name:'Slow cooker',basis:'stated'},
   {id:'e-board',name:'Cutting board and knife',basis:'implied',tip:'For slicing the onion.'},
   {id:'e-can',name:'Can opener',basis:'implied',tip:'For the stewed tomatoes.'}
  ],
  steps:[
   {id:'slice',title:'Slice the onion',text:'Slice the onion ({0}). It goes into the slow cooker after the chicken.',uses:[{row:4,share:1}],original:[2]},
   {id:'load',title:'Season the chicken',text:'Put the chicken thighs ({0}) in the slow cooker. Add olive oil and plenty of salt and black pepper.',uses:[{row:0,share:1},{row:1},{row:2},{row:3}],original:[1]},
   {id:'add',title:'Add the sauce ingredients',text:'Add the sliced onion, Italian seasoning and garlic. Pour in {0} balsamic vinegar and the stewed tomatoes ({1}).',uses:[{row:7,share:1},{row:8,share:1},{row:4,words:'All, sliced'},{row:5},{row:6}],original:[2]},
   {id:'cook',title:'Slow-cook on high',text:'Cover and cook on high for about 4 hours.',uses:[],timers:[{id:'t0',label:'4 hours',min:14400,max:14400}],tip:'Keep the lid on while it cooks. Each peek lets heat out and adds time.',original:[3]},
   {id:'serve',title:'Serve over rice',text:'Spoon the chicken, onion and sauce over rice.',uses:[{row:9}],tip:'The recipe does not say how to cook the rice. Make it by its package directions near the end of the cooking time so it is ready when the chicken is.',original:[4]}
  ],
  notes:[7]
 },
 'fb-20261130-quick-pickled-red-onions':{
  source:'2b8y4ttkd44',
  description:'Sliced red onions in a glass jar under a 2-1-1-1 brine of water, vinegar, sugar and salt.',
  equipment:[
   {id:'e-jar',name:'Glass jar with a lid',basis:'stated'},
   {id:'e-board',name:'Cutting board and knife',basis:'implied',tip:'For slicing the onions.'},
   {id:'e-measure',name:'Measuring cup',basis:'implied',tip:'Use the same cup for every part so the ratio stays right.'},
   {id:'e-bowl',name:'Bowl or pitcher',basis:'implied',tip:'For mixing the brine before you pour it.'}
  ],
  steps:[
   {id:'slice',title:'Slice the onions',text:'Slice the red onions and pack them into a glass jar.',uses:[{row:0}],original:[1]},
   {id:'brine',title:'Mix the brine',text:'In a bowl, mix {0} water, {1} vinegar, {2} sugar and {3} salt.',uses:[{row:1,share:1},{row:2,share:1},{row:3,share:1},{row:4,share:1}],tip:'A "part" is any measure you choose, such as the 1/2 cup the recipe suggests. Use that same measure for every ingredient. Stir until the sugar and salt dissolve.',original:[2]},
   {id:'pour',title:'Pour and seal',text:'Pour the brine over the onions and seal the jar.',uses:[{row:0,words:'All, sliced'}],tip:'Make sure the onions are covered by the brine.',original:[3]}
  ],
  before:[8],
  notes:[4,7]
 },
 'fb-20261130-sweet-butter-rolls':{
  source:'fwzkwyxek3',
  description:'Soft sweet yeast rolls brushed with egg wash, baked at 325°F and finished with butter.',
  equipment:[
   {id:'e-oven',name:'Oven',basis:'stated'},
   {id:'e-bowl',name:'Large mixing bowl',basis:'implied',tip:'For mixing the dough.'},
   {id:'e-pin',name:'Rolling pin',basis:'implied',tip:'The recipe says to roll the dough.'},
   {id:'e-sheet',name:'Baking sheet or pan',basis:'implied',tip:'The recipe does not name a pan; the rolls need something to bake on.'},
   {id:'e-brush',name:'Pastry brush',basis:'implied',tip:'For the egg wash and the butter.'}
  ],
  variations:[{id:'wash',label:'Egg wash liquid',options:[
   {id:'water',label:'Water',overrides:{}},
   {id:'milk',label:'Milk',overrides:{steps:{wash:{text:'Beat the egg ({0}) with 2 tbsp milk to make an egg wash. Brush it over the shaped rolls.',tip:'This milk is extra. The dough takes all of its milk in the first step.'}}}}
  ]}],
  steps:[
   {id:'dough',title:'Make the dough',text:'Mix {0} milk, {1} sugar, {2} instant yeast, {3} all-purpose flour and {4} salt into a dough.',uses:[{row:0,share:1},{row:1,share:1},{row:2,share:1},{row:3,share:1},{row:4,share:1}],tip:'Mix until no dry flour is left and the dough holds together in one ball.',original:[1]},
   {id:'rise',title:'Let the dough rise',text:'Cover the bowl and let the dough rise.',uses:[],tip:'The recipe does not give a rise time. Risen dough looks puffy and clearly bigger. Check the video if you are unsure.',original:[2]},
   {id:'shape',title:'Roll and shape the rolls',text:'Roll the dough out and shape it into rolls. Set them on the baking sheet.',uses:[],tip:'The recipe does not say how many rolls. Keep them the same size so they bake evenly.',original:[2]},
   {id:'preheat',title:'Heat the oven',text:'Heat the oven to 325°F.',uses:[],temp:{f:325,for:'oven'},original:[4]},
   {id:'wash',title:'Brush with egg wash',text:'Beat the egg ({0}) with 2 tbsp water to make an egg wash. Brush it over the shaped rolls.',uses:[{row:5,share:1}],original:[3]},
   {id:'bake',title:'Bake the rolls',text:'Bake for 25 minutes.',uses:[],temp:{f:325,for:'oven'},timers:[{id:'t0',label:'25 minutes',min:1500,max:1500}],original:[4]},
   {id:'butter',title:'Brush with butter',text:'Brush the baked rolls with butter.',uses:[{row:6}],tip:'Melted butter brushes on most easily.',original:[4]}
  ],
  notes:[7]
 },
 'fb-20261130-boiled-lemon-honey-cake':{
  source:'22ab34eqzib',
  description:'A flourless cake of whole boiled lemons blended with eggs, honey and baking powder, baked for an hour.',
  equipment:[
   {id:'e-pot',name:'Pot',basis:'implied',tip:'For boiling the lemons.'},
   {id:'e-blender',name:'Blender',basis:'stated'},
   {id:'e-oven',name:'Oven',basis:'stated'},
   {id:'e-pan',name:'Cake pan',basis:'implied',tip:'The recipe does not name a pan size. Lining it with parchment helps the cake come out.'},
   {id:'e-board',name:'Cutting board and knife',basis:'implied',tip:'For opening the lemons to take out the seeds.'}
  ],
  steps:[
   {id:'boil',title:'Boil the lemons',text:'Put the whole lemons ({0}) in a pot, cover them with water and boil for 1 hour.',uses:[{row:0,share:1}],timers:[{id:'t0',label:'1 hour',min:3600,max:3600}],tip:'Add more hot water if it boils down below the lemons.',original:[1]},
   {id:'seed',title:'Remove the seeds',text:'Lift the lemons out of the water. Cut them open and pick out the seeds.',uses:[{row:0,words:'All, boiled'}],tip:'Let them cool until you can handle them safely.',original:[2]},
   {id:'blend',title:'Blend to a paste',text:'Blend the lemons, peel and all, to a paste.',uses:[],original:[2]},
   {id:'preheat',title:'Heat the oven',text:'Heat the oven to 350°F.',uses:[],temp:{f:350,for:'oven'},original:[4]},
   {id:'mix',title:'Mix the batter',text:'Mix {0} eggs, {1} honey and {2} baking powder into the lemon paste.',uses:[{row:1,share:1},{row:2,share:1},{row:3,share:1}],original:[3]},
   {id:'bake',title:'Bake the cake',text:'Pour the batter into the cake pan and bake for 1 hour.',uses:[],temp:{f:350,for:'oven'},timers:[{id:'t0',label:'1 hour',min:3600,max:3600}],original:[4]}
  ],
  notes:[7]
 },
 'fb-20261130-basque-burnt-cheesecake':{
  source:'srwez12nby',
  description:'Joshua Weissman\'s crustless burnt cheesecake of cream cheese and mascarpone, baked hot, then chilled.',
  equipment:[
   {id:'e-oven',name:'Oven',basis:'stated'},
   {id:'e-pan',name:'9-inch springform pan',basis:'stated'},
   {id:'e-parchment',name:'Parchment paper',basis:'stated'},
   {id:'e-sieve',name:'Fine sieve',basis:'stated'},
   {id:'e-mixer',name:'Mixer',basis:'implied',tip:'For whipping the cream cheese and beating in the eggs.'},
   {id:'e-bowl',name:'Large mixing bowl',basis:'implied'},
   {id:'e-spatula',name:'Rubber spatula',basis:'implied',tip:'For folding in the last ingredients.'},
   {id:'e-thermometer',name:'Instant-read thermometer',basis:'implied',tip:'The recipe bakes to an inside temperature; a thermometer is the way to check it.'}
  ],
  steps:[
   {id:'preheat',title:'Heat the oven',text:'Heat the oven to 450°F.',uses:[],temp:{f:450,for:'oven'},original:[4]},
   {id:'whip',title:'Whip the cheeses',text:'Whip {0} room-temperature cream cheese with {1} mascarpone.',uses:[{row:1,share:1},{row:2,share:1}],tip:'Take the cream cheese out of the fridge ahead of time. Cold cream cheese leaves lumps.',original:[1]},
   {id:'sugar',title:'Beat in the sugar',text:'Add {0} sugar and beat it in.',uses:[{row:3,share:1}],original:[2]},
   {id:'eggs',title:'Add the eggs gradually',text:'Beat in {0} whole eggs, a little at a time. Then separate the last egg ({1}) and beat in only its yolk.',uses:[{row:0,share:8/9},{row:0,share:1/9}],tip:'Keep the white for another use. Adding the eggs slowly keeps the batter smooth.',original:[2]},
   {id:'fold',title:'Fold in the rest',text:'Fold in {0} fine sea salt, {1} vanilla bean paste, {2} heavy cream and {3} cornstarch.',uses:[{row:4,share:1},{row:5,share:1},{row:6,share:1},{row:7,share:1}],original:[3]},
   {id:'line',title:'Line the pan',text:'Line the 9-inch springform pan with parchment.',uses:[],tip:'Press the parchment into the corners. It is fine if it stands up above the sides.',original:[4]},
   {id:'strain',title:'Strain into the pan',text:'Pour the batter through a fine sieve into the lined pan.',uses:[],tip:'Straining catches any lumps of cheese or cornstarch.',original:[3]},
   {id:'bake1',title:'Bake the first round',text:'Bake at 450°F for 12 minutes.',uses:[],temp:{f:450,for:'oven'},timers:[{id:'t0',label:'12 minutes',min:720,max:720}],original:[4]},
   {id:'rotate',title:'Rotate and bake again',text:'Turn the pan around and bake 12 more minutes at 450°F.',uses:[],temp:{f:450,for:'oven'},timers:[{id:'t0',label:'12 minutes',min:720,max:720}],tip:'Turning the pan helps the top brown evenly.',original:[4]},
   {id:'bake2',title:'Finish at a lower heat',text:'Lower the oven to 325°F and bake 20–25 minutes more, until the center reads 140°F inside.',uses:[],temp:{f:325,for:'oven'},timers:[{id:'t0',label:'20–25 minutes',min:1200,max:1500}],tip:'The center will still wobble when it comes out. It sets as it chills.',original:[4]},
   {id:'chill',title:'Chill the cheesecake',text:'Let it cool, then chill it for at least 4 hours.',uses:[],timers:[{id:'t0',label:'4 hours',min:14400,max:14400}],original:[5]},
   {id:'serve',title:'Serve at room temperature',text:'Take the cheesecake out of the fridge and let it come to room temperature. Unclip the ring, peel off the parchment and slice.',uses:[],original:[5]}
  ],
  before:[9],
  notes:[8]
 },
 'fb-20261130-grinch-rice-krispie-treats':{
  source:'lpwzsacnv7',
  description:'Rice Krispie treats tinted red and green, layered in a 9x9 dish and topped with green frosting and sprinkles.',
  equipment:[
   {id:'e-dish',name:'9x9 dish',basis:'stated'},
   {id:'e-pot',name:'Large pot',basis:'implied',tip:'For melting the butter and marshmallows and stirring in the cereal.'},
   {id:'e-bowls',name:'Two bowls',basis:'stated'},
   {id:'e-spatula',name:'Spatula',basis:'implied',tip:'For stirring and pressing the layers flat.'},
   {id:'e-knife',name:'Knife',basis:'implied',tip:'For cutting the bars.'}
  ],
  steps:[
   {id:'grease',title:'Grease the dish',text:'Grease the 9x9 dish so it is ready for the layers.',uses:[],original:[3]},
   {id:'melt',title:'Melt butter and marshmallows',text:'Melt {0} butter and {1} mini marshmallows together in a large pot, stirring, until smooth.',uses:[{row:0,share:1},{row:1,share:1}],tip:'Use low heat so the marshmallows do not scorch.',original:[1]},
   {id:'cereal',title:'Stir in the cereal',text:'Take the pot off the heat and stir in {0} Rice Krispies cereal until it is coated.',uses:[{row:2,share:1}],original:[1]},
   {id:'split',title:'Split into two bowls',text:'Divide the mixture between two bowls.',uses:[],original:[2]},
   {id:'tint',title:'Tint red and green',text:'Stir red food coloring into one bowl and green food coloring into the other.',uses:[{row:3}],tip:'Work quickly. The mixture stiffens as it cools.',original:[2]},
   {id:'layer',title:'Layer in the dish',text:'Press one color into the greased dish. Press the other color on top in a second layer.',uses:[],tip:'Butter your hands or the spatula so the mixture does not stick.',original:[3]},
   {id:'top',title:'Add frosting and sprinkles',text:'If you like, spread green frosting over the top and scatter on holiday sprinkles.',uses:[{row:4},{row:5}],original:[4]},
   {id:'cut',title:'Cut into bars',text:'Cut into bars.',uses:[],original:[4]}
  ],
  notes:[7]
 },
 'fb-20261130-cannoli-espresso-martini':{
  source:'va40zd6kcb',
  description:'An espresso martini of espresso, vodka and coffee liqueur, topped with a whisked mascarpone-ricotta cannoli cream.',
  equipment:[
   {id:'e-shaker',name:'Cocktail shaker',basis:'implied',tip:'The recipe says to shake with ice.'},
   {id:'e-strainer',name:'Strainer',basis:'implied',tip:'The recipe says to strain into the glass.'},
   {id:'e-coupe',name:'Coupe glass',basis:'stated'},
   {id:'e-bowl',name:'Small bowl',basis:'implied',tip:'For whisking the cannoli cream.'},
   {id:'e-whisk',name:'Whisk',basis:'implied'}
  ],
  steps:[
   {id:'shake',title:'Shake the espresso mix',text:'Fill a cocktail shaker with ice. Add {0} espresso, {1} vodka and {2} coffee liqueur, then shake.',uses:[{row:0,share:1},{row:1,share:1},{row:2,share:1}],original:[1]},
   {id:'strain',title:'Strain into a coupe',text:'Strain the drink into a coupe glass.',uses:[],original:[1]},
   {id:'cream',title:'Whisk the cannoli cream',text:'In a small bowl, whisk {0} mascarpone, ricotta, {1} powdered sugar, {2} vanilla extract and {3} heavy cream together.',uses:[{row:3,share:1},{row:5,share:1},{row:7,share:1},{row:6,share:1},{row:4}],tip:'Save a pinch of the powdered sugar for dusting the top.',original:[2]},
   {id:'top',title:'Pour on the cream',text:'Pour the cannoli cream on top of the drink.',uses:[],original:[3]},
   {id:'garnish',title:'Garnish and serve',text:'Garnish with a cannoli shell and dust with the powdered sugar you saved.',uses:[{row:8},{row:5,words:'The pinch you saved'}],original:[3]}
  ],
  before:[6]
 },
 'fb-20261130-polyjuice-cocktail':{
  source:'24t0eula9q',
  description:'A green tequila cocktail with apple syrup, orange liqueur, lime juice and edible glitter, served over ice.',
  equipment:[
   {id:'e-shaker',name:'Cocktail shaker',basis:'implied',tip:'The recipe says to shake the drink.'},
   {id:'e-strainer',name:'Strainer',basis:'implied',tip:'The recipe says to strain over fresh ice.'},
   {id:'e-glass',name:'Glass',basis:'implied'}
  ],
  steps:[
   {id:'shake',title:'Shake the cocktail',text:'Fill a shaker with ice. Add {0} tequila, {1} green apple syrup, orange liqueur, lime juice and edible glitter. Shake for 8 seconds.',uses:[{row:0,share:1},{row:1,share:1},{row:2},{row:3},{row:4}],original:[1]},
   {id:'strain',title:'Strain over fresh ice',text:'Fill a glass with fresh ice and strain the drink over it.',uses:[],original:[2]},
   {id:'garnish',title:'Add the garnish',text:'Garnish with a dried lime wheel.',uses:[{row:5}],original:[2]}
  ]
 },
 'fb-20261130-toasted-marshmallow-hot-cocoa':{
  source:'24lwrc00jgr',
  description:'Stovetop hot cocoa made with sugar, cocoa and milk, served in mugs with a torched marshmallow-fluff rim and a cookie.',
  equipment:[
   {id:'e-pan',name:'Saucepan',basis:'implied',tip:'For boiling the cocoa base and heating the milk.'},
   {id:'e-whisk',name:'Whisk or spoon',basis:'implied',tip:'For stirring in the milk.'},
   {id:'e-torch',name:'Kitchen torch',basis:'stated'},
   {id:'e-mugs',name:'Mugs',basis:'stated'}
  ],
  steps:[
   {id:'base',title:'Boil the cocoa base',text:'In a saucepan, stir together {0} sugar, {1} cocoa powder, {2} salt and {3} water. Bring it to a boil and boil for 2 minutes, stirring.',uses:[{row:0,share:1},{row:1,share:1},{row:2,share:1},{row:3,share:1}],timers:[{id:'t0',label:'2 minutes',min:120,max:120}],original:[1]},
   {id:'milk',title:'Stir in the milk',text:'Slowly stir in {0} milk and heat until hot.',uses:[{row:4,share:1}],tip:'Pour the milk in a little at a time so the cocoa stays smooth.',original:[2]},
   {id:'rim',title:'Coat the mug rims',text:'Spread marshmallow fluff around the rim of each mug.',uses:[{row:5}],original:[3]},
   {id:'torch',title:'Torch the fluff',text:'Toast the fluff on each rim with a kitchen torch.',uses:[],tip:'Keep the flame moving so the fluff browns without burning.',original:[3]},
   {id:'serve',title:'Fill and top the mugs',text:'Pour the hot cocoa into the mugs and top each one with a cookie.',uses:[{row:6}],original:[3]}
  ]
 },
 'fb-20261130-witches-brew-cocktail':{
  source:'sqk31t0s2p',
  description:'A party drink of Malibu, vodka, orange juice, lime juice and sparkling water, served beside a dry-ice fog cauldron.',
  equipment:[
   {id:'e-bowl',name:'Bowl',basis:'stated'},
   {id:'e-glasses',name:'Martini glasses',basis:'stated'},
   {id:'e-cauldron',name:'Cauldron',basis:'stated',tip:'Only for the fog. It holds the dry ice and water, never the drinks.'},
   {id:'e-gloves',name:'Tongs or thick gloves',basis:'implied',tip:'Dry ice burns bare skin. Never touch it with your hands.'}
  ],
  steps:[
   {id:'mix',title:'Mix the drink',text:'In a bowl, mix {0} Malibu, {1} vodka, {2} orange juice, {3} lime juice and {4} sparkling water.',uses:[{row:0,share:1},{row:1,share:1},{row:2,share:1},{row:3,share:1},{row:4,share:1}],original:[1]},
   {id:'serve',title:'Pour into glasses',text:'Pour the drink into martini glasses.',uses:[],original:[2]},
   {id:'fog',title:'Make the fog',text:'Put the dry ice in the cauldron and pour water over it to make fog. Never put dry ice in a drink.',uses:[{row:5}],tip:'Use tongs or thick gloves to move the dry ice, and keep the cauldron where people can see it but not drink from it.',original:[3]}
  ],
  notes:[6]
 },
 'fb-20261130-onion-honey-citrus-syrup':{
  source:'18q6eq1tmg0',
  description:'Chopped red onion stirred with honey and fresh orange and lime juice, as shown in the creator\'s video.',
  equipment:[
   {id:'e-board',name:'Cutting board and knife',basis:'implied',tip:'For chopping the onion and cutting the citrus.'},
   {id:'e-bowl',name:'Bowl',basis:'stated'}
  ],
  steps:[
   {id:'chop',title:'Chop the onion',text:'Chop the red onion ({0}) and put it in a bowl.',uses:[{row:0,share:1}],original:[1]},
   {id:'honey',title:'Drizzle with honey',text:'Drizzle honey over the onion.',uses:[{row:1}],original:[2]},
   {id:'citrus',title:'Squeeze in the citrus',text:'Squeeze in the juice of {0} orange and {1} lime.',uses:[{row:2,share:1},{row:3,share:1}],tip:'Squeeze over your hand or a small strainer to catch the seeds.',original:[2]},
   {id:'stir',title:'Stir it together',text:'Stir everything together. The creator takes it morning and night.',uses:[],original:[3]}
  ],
  notes:[6,7]
 },
 'fb-20261130-husky-dog-treats':{
  source:'vt2e9dl5b3',
  description:'Baked dog treats of grated apple, carrot, rolled oats and egg, rolled into balls. For dogs, not people.',
  equipment:[
   {id:'e-oven',name:'Oven',basis:'stated'},
   {id:'e-grater',name:'Box grater',basis:'implied',tip:'For grating the apple and carrot.'},
   {id:'e-bowl',name:'Mixing bowl',basis:'implied'},
   {id:'e-sheet',name:'Baking sheet',basis:'implied',tip:'The treats bake on it. Parchment helps them come off.'}
  ],
  steps:[
   {id:'preheat',title:'Heat the oven',text:'Heat the oven to 350°F.',uses:[],temp:{f:350,for:'oven'},original:[3]},
   {id:'grate',title:'Grate the apple and carrot',text:'Grate the apple ({0}) with the skin on. Grate the carrot ({1}).',uses:[{row:0,share:1},{row:1,share:1}],tip:'Grate around the apple core and leave the core and seeds out.',original:[1]},
   {id:'mix',title:'Mix the dough',text:'In a bowl, mix the grated apple and carrot with {0} rolled oats and the egg ({1}).',uses:[{row:2,share:1},{row:3,share:1},{row:0,words:'All, grated'},{row:1,words:'All, grated'}],original:[2]},
   {id:'roll',title:'Roll into balls',text:'Roll the mixture into balls and set them on the baking sheet.',uses:[],tip:'The recipe does not give a size. Keep the balls the same size so they bake evenly.',original:[3]},
   {id:'bake',title:'Bake the treats',text:'Bake for about 15 minutes.',uses:[],temp:{f:350,for:'oven'},timers:[{id:'t0',label:'15 minutes',min:900,max:900}],tip:'Let them cool completely before giving one to your dog.',original:[3]}
  ],
  before:[7],
  notes:[6]
 },
 'fb-20261130-chicken-sausage-gumbo':{
  source:'28zqzclkemz',
  description:'Smoked sausage and shredded chicken simmered with celery, bell pepper, stock and Cajun seasoning until rich and thick.',
  equipment:[
   {id:'e-pot',name:'Large pot',basis:'stated'},
   {id:'e-board',name:'Cutting board and knife',basis:'implied',tip:'For chopping the celery and pepper and cubing the sausage.'},
   {id:'e-spoon',name:'Long wooden spoon',basis:'implied',tip:'The recipe says to keep stirring while it simmers.'}
  ],
  steps:[
   {id:'chop',title:'Chop the vegetables',text:'Chop the celery and the bell pepper.',uses:[{row:2},{row:3}],original:[1]},
   {id:'cube',title:'Cube the sausage',text:'Cut the smoked sausage into bite-size cubes. Set it aside; it goes in after the vegetables.',uses:[{row:0}],original:[2]},
   {id:'veg',title:'Cook celery and pepper',text:'Put the celery and bell pepper in the large pot over the heat. Cook them, stirring now and then.',uses:[{row:2,words:'All, chopped'},{row:3,words:'All, chopped'}],tip:'The video summary gives no heat level or time for this step. Check the video if you are unsure how long they cook.',original:[1]},
   {id:'add',title:'Add meat, stock and spices',text:'Add the sausage cubes, the shredded chicken, the chicken stock and the Cajun seasoning to the pot. Stir to mix.',uses:[{row:0,words:'All, cubed'},{row:1},{row:4},{row:5}],original:[2]},
   {id:'simmer',title:'Simmer until thick',text:'Let the gumbo simmer, stirring often, until it is rich and thick.',uses:[],tip:'Stirring keeps the bottom from catching and burning as it thickens.',original:[3]}
  ],
  notes:[5,7,8]
 },
 'fb-20261130-loaded-steak-bowl':{
  source:'2d2kce1maev',
  description:'A bowl of purple sweet potato, sliced grilled steak, a runny-yolk fried egg, avocado, pickled red onions and greens.',
  equipment:[
   {id:'e-grill',name:'Grill',basis:'stated'},
   {id:'e-pan',name:'Frying pan',basis:'implied',tip:'For frying the egg.'},
   {id:'e-board',name:'Cutting board and knife',basis:'implied',tip:'For slicing the steak and the avocado.'},
   {id:'e-bowl',name:'Serving bowl',basis:'stated'}
  ],
  steps:[
   {id:'potato',title:'Cook the sweet potatoes',text:'Cook the purple sweet potatoes. They are the base of the bowl.',uses:[{row:0}],tip:'The video summary does not say how the sweet potatoes are cut or cooked. Check the video for the method.',original:[1]},
   {id:'grill',title:'Grill the steak',text:'Grill the steak.',uses:[{row:1}],tip:'The summary gives no grill time or doneness. Check the video for how the creator cooks it.',original:[2]},
   {id:'slice',title:'Slice the steak',text:'Slice the grilled steak against the grain.',uses:[{row:1,words:'All, grilled'}],tip:'The grain is the lines running through the meat. Cutting across them gives tender slices.',original:[2]},
   {id:'egg',title:'Fry the egg',text:'Fry an egg in the frying pan until the white is set and the yolk is still runny.',uses:[{row:2}],tip:'The white should be firm and the yolk still soft and shiny.',original:[3]},
   {id:'avocado',title:'Slice the avocado',text:'Slice the avocado.',uses:[{row:3}],original:[4]},
   {id:'build',title:'Build the bowl',text:'Put the sweet potato in the bowl. Add the steak, the fried egg, the avocado, the pickled red onions and the mixed greens.',uses:[{row:0,words:'All, cooked'},{row:1,words:'All, sliced'},{row:2,words:'All, fried'},{row:3,words:'All, sliced'},{row:4},{row:5}],original:[4]}
  ],
  notes:[7]
 },
 'fb-20261130-cookoff-chili':{
  source:'1yvfsnqdmv5',
  description:'A large-batch chili of ground beef and hot breakfast sausage simmered with chili beans, seasoning and pepper sauce until thick.',
  equipment:[
   {id:'e-pot',name:'Large stock pot',basis:'stated'},
   {id:'e-spoon',name:'Wooden spoon',basis:'implied',tip:'For breaking up the meat as it browns and stirring the chili.'}
  ],
  steps:[
   {id:'brown',title:'Brown the meats',text:'Put the ground beef and the hot breakfast sausage in the large stock pot. Cook, breaking the meat up with the spoon, until it is browned all over.',uses:[{row:0},{row:1}],original:[1]},
   {id:'add',title:'Add beans and seasoning',text:'Stir in the chili beans, the Southern seasoning and the pepper sauce.',uses:[{row:2},{row:3},{row:4}],tip:'The creator uses his own seasoning and pepper sauce, and the summary gives no amounts. Check the video before you add them.',original:[2]},
   {id:'simmer',title:'Simmer until thick',text:'Let the chili simmer, stirring now and then, until it is thick.',uses:[],tip:'Stir from the bottom so the chili does not stick and scorch as it thickens.',original:[3]}
  ],
  notes:[6,7]
 },
 'fb-20261130-sunday-dinner-pork-cabbage':{
  source:'swm3dqc51a',
  description:'Flour-coated fried pork served with a simmered cabbage and bean stew and dinner rolls.',
  equipment:[
   {id:'e-dish',name:'Shallow dish',basis:'implied',tip:'For coating the pork in flour.'},
   {id:'e-skillet',name:'Large skillet',basis:'implied',tip:'For frying the pork.'},
   {id:'e-pot',name:'Pot',basis:'implied',tip:'For simmering the cabbage and bean stew.'},
   {id:'e-board',name:'Cutting board and knife',basis:'implied',tip:'For chopping the cabbage.'}
  ],
  steps:[
   {id:'coat',title:'Coat the pork in flour',text:'Put the flour in a shallow dish. Turn each piece of pork in the flour until it is coated all over.',uses:[{row:1},{row:0}],original:[1]},
   {id:'fry',title:'Fry the pork',text:'Heat the frying oil in the skillet. Fry the floured pork in the hot oil.',uses:[{row:2},{row:0,words:'All, floured'}],tip:'Lay each piece in the pan moving away from you so hot oil does not splash toward you. The video summary gives no time or oil temperature.',original:[1]},
   {id:'chop',title:'Chop the cabbage',text:'Chop the cabbage.',uses:[{row:3}],original:[2]},
   {id:'stew',title:'Simmer the stew',text:'Put the cabbage and the beans in the pot and simmer them together into a stew.',uses:[{row:3,words:'All, chopped'},{row:4}],tip:'The video summary does not say what liquid the stew cooks in or for how long. Check the video.',original:[2]},
   {id:'serve',title:'Serve with rolls',text:'Serve the fried pork and the cabbage and bean stew with the dinner rolls.',uses:[{row:5}],original:[3]}
  ],
  notes:[6,7]
 },
 'fb-20261130-michelin-french-toast':{
  source:'21lf5av7vh2',
  description:'Thick brioche soaked in an egg and sugar custard, pan-cooked until golden and topped with figs flambéed in cognac.',
  equipment:[
   {id:'e-dish',name:'Shallow dish and whisk',basis:'implied',tip:'For mixing the custard and soaking the brioche.'},
   {id:'e-pan',name:'Frying pan',basis:'stated'},
   {id:'e-pan2',name:'Small pan for the figs',basis:'implied',tip:'The figs are flambéed separately from the toast.'},
   {id:'e-lighter',name:'Long lighter or long match',basis:'implied',tip:'Flambé means lighting the cognac; a long lighter keeps your hand away from the flame.'},
   {id:'e-spatula',name:'Spatula',basis:'implied',tip:'For turning the soaked brioche without tearing it.'}
  ],
  steps:[
   {id:'custard',title:'Mix the custard',text:'In the shallow dish, whisk the eggs, the sugar and the custard base (milk or cream) together until smooth.',uses:[{row:1},{row:2},{row:3}],original:[1]},
   {id:'soak',title:'Soak the brioche',text:'Lay the thick slices of brioche in the custard and let them soak, turning them once so both sides take it in.',uses:[{row:0}],tip:'Soaked brioche is soft. Lift it with the spatula so it does not tear.',original:[1]},
   {id:'cook',title:'Cook until golden',text:'Heat the frying pan. Cook the soaked brioche, turning once, until golden on both sides.',uses:[{row:0,words:'All, soaked'}],tip:'The summary does not name a fat for the pan or a heat level. Check the video.',original:[2]},
   {id:'flambe',title:'Flambé the figs',text:'Put the figs in the small pan over the heat. Add the cognac, then carefully light it with the long lighter and let the flames die down on their own.',uses:[{row:4},{row:5}],tip:'Pour the cognac from a cup, never straight from the bottle. Keep your face back, and keep a lid nearby to cover the pan if the flames get too high.',original:[3]},
   {id:'serve',title:'Top and serve',text:'Serve the French toast with the flambéed figs spooned on top.',uses:[{row:4,words:'All, flambéed'}],original:[3]}
  ],
  before:[7],
  notes:[6]
 },
 'fb-20261130-spicy-dill-pickle-egg-salad':{
  source:'1tqnf7y8z3o',
  description:'Chopped hard-boiled eggs with chopped Wickles spicy dill pickles folded in, served as a sandwich filling.',
  equipment:[
   {id:'e-pot',name:'Saucepan',basis:'implied',tip:'For hard-boiling the eggs.'},
   {id:'e-board',name:'Cutting board and knife',basis:'implied',tip:'For chopping the eggs and the pickles.'},
   {id:'e-bowl',name:'Mixing bowl',basis:'implied'}
  ],
  steps:[
   {id:'boil',title:'Hard-boil the eggs',text:'Put the eggs in the saucepan and cover them with cold water. Bring to a boil and cook until the yolks are firm all the way through.',uses:[{row:0}],tip:'Cool the eggs in cold water before you peel them; the shells come off more easily.',original:[1]},
   {id:'chop-eggs',title:'Peel and chop the eggs',text:'Peel the cooled eggs and chop them. Put them in the mixing bowl.',uses:[{row:0,words:'All, hard-boiled'}],original:[1]},
   {id:'chop-pickles',title:'Chop the pickles',text:'Chop the Wickles Dirty Dill Baby Dills.',uses:[{row:1}],original:[2]},
   {id:'fold',title:'Fold in the pickles',text:'Add the chopped pickles to the eggs and fold them in gently.',uses:[{row:1,words:'All, chopped'}],original:[2]},
   {id:'serve',title:'Serve as a sandwich',text:'Serve the egg salad as a sandwich filling.',uses:[],original:[3]}
  ],
  before:[7],
  notes:[6]
 },
 'fb-20261130-bacon-wrapped-date-dip':{
  source:'423mz05c01',
  description:'Bacon-wrapped dates mixed into a creamy dip and served with bread for dipping.',
  equipment:[
   {id:'e-pan',name:'Frying pan',basis:'stated'},
   {id:'e-bowl',name:'Serving bowl',basis:'implied',tip:'For the dip.'}
  ],
  conflicts:[{text:'The video summary crisps the bacon before wrapping the dates. Crisp bacon can be hard to wrap, so check the video for how the creator does it.'}],
  steps:[
   {id:'crisp',title:'Crisp the bacon',text:'Cook the bacon in the pan until crisp.',uses:[{row:0}],tip:'Set it on paper towels afterwards so the extra fat drains off.',original:[1]},
   {id:'wrap',title:'Wrap the dates',text:'Wrap the dates in the bacon.',uses:[{row:1},{row:0,words:'All, crisped'}],original:[2]},
   {id:'mix',title:'Mix into the dip',text:'Put the creamy dip base in the serving bowl and stir in the bacon-wrapped dates.',uses:[{row:2}],original:[2]},
   {id:'serve',title:'Serve with bread',text:'Serve the dip with the bread for dipping.',uses:[{row:3}],original:[3]}
  ],
  notes:[6]
 },
 'fb-20261130-pan-fried-garlic-focaccia':{
  source:'sexq4hgx3v',
  description:'Focaccia dough cooked low and slow in an oiled pan, no oven, then topped with garlic confit, vegan butter, vegan parmesan and parsley.',
  equipment:[
   {id:'e-pan',name:'Frying pan',basis:'stated'},
   {id:'e-board',name:'Cutting board and knife',basis:'implied',tip:'For chopping the parsley.'}
  ],
  steps:[
   {id:'oil',title:'Oil the pan',text:'Coat the bottom of the pan with olive oil.',uses:[{row:1}],original:[1]},
   {id:'dough',title:'Add the dough',text:'Press the focaccia dough into the oiled pan.',uses:[{row:0}],original:[1]},
   {id:'cook',title:'Cook low and slow',text:'Cook the dough over low heat, slowly, until it is golden and airy.',uses:[],tip:'Low heat lets the inside cook through before the bottom burns. The summary gives no time and does not say whether the bread is flipped; check the video.',original:[1]},
   {id:'parsley',title:'Chop the parsley',text:'Chop the fresh parsley.',uses:[{row:5}],original:[2]},
   {id:'finish',title:'Add the toppings',text:'Top the warm focaccia with the garlic confit, the vegan butter, the vegan parmesan and the chopped parsley.',uses:[{row:2},{row:3},{row:4},{row:5,words:'All, chopped'}],original:[2]}
  ],
  before:[6],
  notes:[5]
 },
 'fb-20261130-cranberry-jalapeno-dip':{
  source:'1cw6q14lp3u',
  description:'Boar\'s Head cheese spread on a board, topped with cranberries and jalapeños pulsed in a food processor.',
  equipment:[
   {id:'e-processor',name:'Food processor',basis:'stated'},
   {id:'e-board',name:'Serving board',basis:'stated'},
   {id:'e-knife',name:'Cutting board and knife',basis:'implied',tip:'For cutting the stems off the jalapeños.'}
  ],
  steps:[
   {id:'trim',title:'Trim the jalapeños',text:'Cut the stems off the jalapeños.',uses:[{row:1}],tip:'Wash your hands after handling jalapeños, and do not touch your eyes; the juice stings.',original:[1]},
   {id:'pulse',title:'Pulse the topping',text:'Put the cranberries and the jalapeños in the food processor. Pulse in short bursts until chopped.',uses:[{row:0},{row:1,words:'All, trimmed'}],original:[1]},
   {id:'spread',title:'Spread the cheese',text:'Spread the Boar\'s Head cheese spread over the serving board as the base.',uses:[{row:2}],original:[2]},
   {id:'top',title:'Add the topping',text:'Spoon the cranberry-jalapeño mixture over the cheese.',uses:[],original:[3]}
  ],
  before:[7],
  notes:[6]
 },
 'fb-20261130-crab-cream-cheese-pockets':{
  source:'z2s0v5km48',
  description:'Crab and cream cheese folded into triangle pastry pockets and cooked in boiling water.',
  equipment:[
   {id:'e-bowl',name:'Mixing bowl',basis:'implied',tip:'For mixing the filling.'},
   {id:'e-pot',name:'Large pot',basis:'implied',tip:'For the boiling water.'},
   {id:'e-spoon',name:'Slotted spoon',basis:'implied',tip:'For lowering the pockets into the water and lifting them out.'}
  ],
  steps:[
   {id:'mix',title:'Mix the filling',text:'In the bowl, mix the crab meat and the cream cheese until evenly combined.',uses:[{row:0},{row:1}],tip:'Soft cream cheese mixes in much more easily than cold.',original:[1]},
   {id:'fill',title:'Fill the pockets',text:'Spoon a little filling onto each wrapper. Fold it into a triangle and press the edges to seal.',uses:[{row:2}],tip:'Wet the edges with a fingertip of water so they stick and do not open in the pot.',original:[2]},
   {id:'water',title:'Boil the water',text:'Bring a large pot of water to a boil.',uses:[],original:[3]},
   {id:'cook',title:'Cook the pockets',text:'Lower the pockets into the boiling water with the slotted spoon and cook them. Lift them out with the slotted spoon.',uses:[],tip:'The video summary gives no cooking time. Check the video for how long they cook.',original:[3]}
  ],
  before:[7],
  notes:[6]
 },
 'fb-20261130-gluten-free-star-bread':{
  source:'2246vj49lvs',
  description:'Gluten-free yeast dough layered with butter and cinnamon sugar, twisted into a star, baked and dusted with powdered sugar.',
  equipment:[
   {id:'e-oven',name:'Oven',basis:'implied',tip:'The recipe says to bake. The video summary gives no temperature or time.'},
   {id:'e-bowl',name:'Small bowl',basis:'implied',tip:'For mixing the cinnamon sugar.'},
   {id:'e-pin',name:'Rolling pin',basis:'implied',tip:'For rolling the dough into rounds.'},
   {id:'e-knife',name:'Sharp knife',basis:'implied',tip:'For cutting the layered dough.'},
   {id:'e-sheet',name:'Baking sheet',basis:'implied'},
   {id:'e-sieve',name:'Small sieve',basis:'implied',tip:'For dusting the powdered sugar evenly.'}
  ],
  steps:[
   {id:'cinsugar',title:'Mix the cinnamon sugar',text:'Stir the cinnamon and the sugar together in the small bowl.',uses:[{row:2},{row:3}],original:[1]},
   {id:'roll',title:'Roll out the rounds',text:'Divide the gluten-free yeast dough and roll each piece into a round.',uses:[{row:0}],tip:'The summary does not say how many rounds; the full recipe is linked in the creator\'s first comment.',original:[1]},
   {id:'layer',title:'Layer the rounds',text:'Stack the rounds, spreading butter and sprinkling cinnamon sugar between the layers.',uses:[{row:1},{row:2,words:'All, as cinnamon sugar'},{row:3,words:'All, as cinnamon sugar'}],original:[1]},
   {id:'shape',title:'Cut and twist the star',text:'Cut the layered dough and twist the pieces into a star shape.',uses:[],tip:'The video shows the cutting and twisting pattern. Watch it before you start this step, and shape the star on the baking sheet so you do not have to move it.',original:[2]},
   {id:'bake',title:'Bake the star bread',text:'Bake the star bread.',uses:[],tip:'The video summary gives no oven temperature or baking time. Use the full recipe linked in the creator\'s first comment.',original:[2]},
   {id:'dust',title:'Dust with powdered sugar',text:'Dust the star bread with powdered sugar.',uses:[{row:4}],original:[3]}
  ],
  before:[7],
  notes:[6]
 },
 'fb-20261130-worlds-best-cinnamon-rolls':{
  source:'5lizn8bxee',
  description:'Cinnamon rolls finished with a frosting of butter, sugar, egg and milk spread over them while warm.',
  equipment:[
   {id:'e-oven',name:'Oven',basis:'implied',tip:'The rolls are baked. The temperature is in the linked recipe, not the video summary.'},
   {id:'e-bowl',name:'Mixing bowl and whisk or mixer',basis:'implied',tip:'For beating the frosting smooth.'},
   {id:'e-spatula',name:'Spatula or butter knife',basis:'implied',tip:'For spreading the frosting.'}
  ],
  steps:[
   {id:'rolls',title:'Make and bake the rolls',text:'Make and bake the cinnamon rolls from the linked recipe. The video describes only the frosting.',uses:[],tip:'The recipe link is in the video comments.',original:[1]},
   {id:'frosting',title:'Mix the frosting',text:'In the mixing bowl, beat the butter, sugar, egg and milk together until smooth.',uses:[{row:0},{row:1},{row:2},{row:3}],original:[2]},
   {id:'spread',title:'Frost the warm rolls',text:'Spread the frosting over the rolls while they are still warm.',uses:[],original:[3]}
  ],
  before:[7],
  notes:[6]
 },
 'fb-20261130-smores-cups':{
  source:'1ouaxkdzr6v',
  description:'Bite-size graham crumb cups made in a mini muffin tin, topped with a toasted marshmallow and Hershey\'s chocolate.',
  equipment:[
   {id:'e-tin',name:'Mini muffin tin (24-cup)',basis:'stated'}
  ],
  steps:[
   {id:'crust',title:'Press in the crust',text:'Press graham cracker crumbs into each cup of the mini muffin tin to make a little crust.',uses:[{row:0}],tip:'The summary does not say what holds the crumbs together. The full recipe is offered in the video\'s comments.',original:[1]},
   {id:'marshmallow',title:'Add and toast the marshmallows',text:'Set a large marshmallow in each cup, then toast the marshmallows.',uses:[{row:1}],tip:'The summary does not say how to toast them. Watch closely; marshmallows go from golden to burnt fast.',original:[2]},
   {id:'chocolate',title:'Top with chocolate',text:'Top each cup with a piece of Hershey\'s chocolate bar.',uses:[{row:2}],original:[3]}
  ],
  notes:[6]
 },
 'fb-20261130-air-fryer-smores-pie':{
  source:'xs8sw6znsn',
  description:'Little s\'mores pies of chocolate chip cookie dough, chocolate and marshmallow, cooked in foil cups in the air fryer.',
  equipment:[
   {id:'e-airfryer',name:'Air fryer',basis:'stated'},
   {id:'e-cups',name:'Small foil cups',basis:'stated'}
  ],
  steps:[
   {id:'press',title:'Press in the dough',text:'Press chocolate chip cookie dough into the small foil cups.',uses:[{row:0}],original:[1]},
   {id:'fill',title:'Add chocolate and marshmallows',text:'Add chocolate pieces and marshmallows to each cup.',uses:[{row:2},{row:1}],original:[2]},
   {id:'airfry',title:'Air fry until set',text:'Set the cups in the air fryer basket and air fry until the cookie is set. The marshmallow stays gooey inside.',uses:[],tip:'The summary gives no air fryer temperature or time. Check the video before you start.',original:[3]}
  ],
  notes:[6]
 },
 'fb-20261130-grand-marnier-souffle':{
  source:'1zntetlgqq9',
  description:'A Grand Marnier soufflé: eggs tempered into a hot base, lightened with whipped egg whites and baked in ramekins.',
  equipment:[
   {id:'e-oven',name:'Oven',basis:'implied',tip:'The soufflés bake.'},
   {id:'e-ramekins',name:'Ramekins',basis:'stated'},
   {id:'e-saucepan',name:'Saucepan',basis:'implied',tip:'For the hot base.'},
   {id:'e-mixer',name:'Mixer or whisk and a clean bowl',basis:'implied',tip:'For whipping the egg whites.'},
   {id:'e-spatula',name:'Rubber spatula',basis:'implied',tip:'For folding gently.'}
  ],
  unplaced:[{row:1,reason:'The summary does not say when the Grand Marnier goes in. Check the video.'}],
  steps:[
   {id:'preheat',title:'Heat the oven',text:'Heat the oven. The summary gives no temperature; use the one in the video.',uses:[],original:[3]},
   {id:'temper',title:'Temper the eggs',text:'Add the eggs to the hot base slowly, a little at a time, stirring the whole time so they do not scramble.',uses:[{row:0}],tip:'The base itself is shown in the video. The summary does not say whether whole eggs or only yolks go in here; the egg whites are whipped for the next step.',original:[1]},
   {id:'whip',title:'Whip the egg whites',text:'Whip the egg whites in a clean bowl.',uses:[{row:0,words:'The whites'}],tip:'Any speck of yolk or grease in the bowl stops the whites from whipping up.',original:[2]},
   {id:'fold',title:'Fold in the whites',text:'Gently fold the whipped egg whites into the base.',uses:[],tip:'Fold with a spatula: cut down through the middle, sweep along the bottom and turn it over. Stirring knocks the air out.',original:[2]},
   {id:'bake',title:'Bake in ramekins',text:'Spoon the mixture into the ramekins and bake until risen and airy.',uses:[],tip:'Keep the oven door shut while they rise. The summary gives no bake time; check the video.',original:[3]}
  ],
  notes:[6,7]
 },
 'fb-20261130-sticky-toffee-pudding':{
  source:'1hcy5d87ejf',
  description:'Fallow\'s sticky toffee pudding: a suet and muscovado sponge soaked in a cream and dark muscovado caramel with a touch of soy.',
  equipment:[
   {id:'e-oven',name:'Oven',basis:'stated'},
   {id:'e-board',name:'Cutting board and knife',basis:'implied',tip:'For chopping the dates.'},
   {id:'e-bowl',name:'Heatproof bowl',basis:'implied',tip:'For steeping the dates in hot coffee.'},
   {id:'e-pan',name:'Baking pan',basis:'implied',tip:'The summary does not name the pan or its size.'},
   {id:'e-saucepan',name:'Saucepan',basis:'implied',tip:'For the caramel.'},
   {id:'e-skewer',name:'Skewer or fork',basis:'implied',tip:'For pricking the sponge.'}
  ],
  steps:[
   {id:'chop',title:'Chop the dates',text:'Chop the dates.',uses:[{row:0}],original:[1]},
   {id:'steep',title:'Steep the dates',text:'Put the chopped dates in a heatproof bowl. Pour in hot brewed coffee, add the vanilla and let them steep for at least 30 minutes.',uses:[{row:0,words:'All, chopped'},{row:1},{row:2}],timers:[{id:'t0',label:'30 minutes',min:1800,max:1800}],original:[1]},
   {id:'preheat',title:'Heat the oven',text:'Heat the oven to 170°C (338°F).',uses:[],temp:{f:338,for:'oven'},original:[2]},
   {id:'sponge',title:'Make the sponge batter',text:'Make the sponge batter with the beef suet and light muscovado sugar, then pour it into the baking pan.',uses:[{row:3},{row:4}],tip:'The summary does not list the flour, eggs or leavening, or say how the steeped dates go in. Follow the video for the batter.',original:[2]},
   {id:'bake',title:'Bake the sponge',text:'Bake about 55 minutes at 170°C (338°F).',uses:[],temp:{f:338,for:'oven'},timers:[{id:'t0',label:'55 minutes',min:3300,max:3300}],original:[2]},
   {id:'caramel',title:'Make the caramel',text:'In a saucepan, make a caramel of heavy cream, dark muscovado sugar and a touch of soy sauce.',uses:[{row:5},{row:6},{row:7}],tip:'Hot caramel burns badly. Stir with a long spoon and keep your hands clear.',original:[3]},
   {id:'soak',title:'Soak the sponge',text:'Prick the sponge all over with a skewer or fork. Pour the caramel over it so it soaks in.',uses:[],original:[4]},
   {id:'serve',title:'Serve',text:'Serve with clotted cream and flaky salt.',uses:[{row:8},{row:9}],original:[5]}
  ],
  notes:[8,9]
 },
 'fb-20261130-upside-down-smores-pie':{
  source:'17p4od340gc',
  description:'A layered s\'mores pie: graham crust, a melted dark chocolate layer, whipped marshmallow and whipped cream on top.',
  equipment:[
   {id:'e-pan',name:'Pie pan',basis:'implied',tip:'The summary says "the pan" without a size.'},
   {id:'e-bowl',name:'Heatproof bowl',basis:'implied',tip:'For melting the chocolate.'},
   {id:'e-mixer',name:'Mixer or whisk',basis:'implied',tip:'For whipping the cream.'}
  ],
  steps:[
   {id:'crush',title:'Crush the graham crackers',text:'Crush the graham crackers into crumbs.',uses:[{row:0}],tip:'A zip-top bag and a rolling pin work well.',original:[1]},
   {id:'crust',title:'Press in the crust',text:'Press the crumbs into the pan to make a crust, and crumble some more around the edges.',uses:[{row:0,words:'All, crushed'}],tip:'The summary does not say what binds the crust. Check the video.',original:[1]},
   {id:'melt',title:'Melt the chocolate',text:'Melt the dark chocolate.',uses:[{row:1}],tip:'Melt it gently, in short bursts in the microwave or over low heat, stirring often so it does not scorch.',original:[2]},
   {id:'base',title:'Pour the chocolate layer',text:'Pour the melted chocolate into the crust as the base layer.',uses:[{row:1,words:'All, melted'}],original:[2]},
   {id:'fluff',title:'Add the marshmallow layer',text:'Pour the whipped marshmallow fluff over the chocolate and spread it out.',uses:[{row:2}],original:[3]},
   {id:'whip',title:'Whip the cream',text:'Whip the heavy whipping cream.',uses:[{row:3}],tip:'Stop when it holds soft peaks. Going too far turns it grainy.',original:[4]},
   {id:'top',title:'Top with whipped cream',text:'Spread the whipped cream over the top of the pie.',uses:[{row:3,words:'All, whipped'}],original:[4]}
  ],
  notes:[7,8]
 },
 'fb-20261130-honey-marshmallow-fluff':{
  source:'lluzh9k8pw',
  description:'Homemade marshmallow fluff whipped from bloomed gelatin and hot honey syrup, kept in a jar in the fridge.',
  equipment:[
   {id:'e-mixer',name:'Stand mixer',basis:'stated'},
   {id:'e-saucepan',name:'Saucepan',basis:'implied',tip:'For heating the honey syrup.'},
   {id:'e-thermometer',name:'Candy thermometer',basis:'implied',tip:'The syrup is heated to a set temperature; a thermometer is the way to check it.'},
   {id:'e-jar',name:'Jar with lid',basis:'stated'}
  ],
  unplaced:[{row:3,reason:'The summary does not say when the vanilla goes in. Check the video.'}],
  steps:[
   {id:'bloom',title:'Bloom the gelatin',text:'Pour the water into the stand mixer bowl and sprinkle the gelatin over it. Let it sit and bloom.',uses:[{row:1},{row:0}],tip:'Blooming means the gelatin soaks up the water and turns spongy.',original:[1]},
   {id:'syrup',title:'Heat the honey syrup',text:'Heat the honey syrup in a saucepan to about 240°F.',uses:[{row:2}],tip:'Hot syrup climbs fast near the end. Watch the thermometer and keep children back.',original:[2]},
   {id:'whip',title:'Whip in the hot syrup',text:'With the mixer running, pour the hot syrup into the gelatin. Whip until thick and pale.',uses:[],tip:'Pour the syrup down the side of the bowl, away from the whisk, so it does not splash.',original:[3]},
   {id:'store',title:'Store in the fridge',text:'Spoon the fluff into a jar, close it and store it in the fridge.',uses:[],original:[4]}
  ],
  notes:[7,8]
 },
 'fb-20261130-ramsay-raspberry-lemon-cheesecake':{
  source:'16v2bmispxc',
  description:'Gordon Ramsay\'s New York cheesecake: cream cheese, sugar and eggs scented with raspberries and lemon, baked in a cake tin.',
  equipment:[
   {id:'e-oven',name:'Oven',basis:'implied',tip:'The cheesecake bakes.'},
   {id:'e-tin',name:'Cake tin',basis:'stated'},
   {id:'e-mixer',name:'Mixer or sturdy spoon and a large bowl',basis:'implied',tip:'For creaming the cheese and sugar.'}
  ],
  steps:[
   {id:'preheat',title:'Heat the oven',text:'Heat the oven. The summary gives no temperature; use the one in the video.',uses:[],original:[3]},
   {id:'cream',title:'Cream the cheese and sugar',text:'Beat the cream cheese and sugar together until smooth and creamy.',uses:[{row:0},{row:1}],tip:'Soft, room-temperature cream cheese creams without lumps.',original:[1]},
   {id:'eggs',title:'Add the eggs',text:'Add the eggs and mix them in.',uses:[{row:2}],tip:'Mix just until each egg disappears. Beating hard adds air, which can crack the top.',original:[2]},
   {id:'flavor',title:'Add raspberries and lemon',text:'Scent the batter with the raspberries and lemon.',uses:[{row:3},{row:4}],tip:'The summary does not say whether the lemon goes in as zest or juice. Check the video.',original:[2]},
   {id:'bake',title:'Pour and bake',text:'Pour the batter into the cake tin and bake.',uses:[],tip:'The summary gives no bake time and does not describe a crust. Check the video before you start.',original:[3]}
  ],
  notes:[6,7]
 },
 'fb-20261130-layered-peppermint-brownies':{
  source:'q0w1z52ef3',
  description:'Fudgy brownies under peppermint cream cheese frosting, swirled dark and white chocolate ganache and crushed candy canes.',
  equipment:[
   {id:'e-oven',name:'Oven',basis:'implied',tip:'The brownie base bakes.'},
   {id:'e-pan',name:'Baking pan',basis:'implied',tip:'The summary does not name the pan or its size.'},
   {id:'e-mixer',name:'Mixer or sturdy spoon and a bowl',basis:'implied',tip:'For the frosting.'},
   {id:'e-saucepan',name:'Small saucepan',basis:'implied',tip:'For heating the cream for the ganache.'},
   {id:'e-bowls',name:'Two heatproof bowls',basis:'implied',tip:'One for the dark ganache, one for the white.'}
  ],
  steps:[
   {id:'preheat',title:'Heat the oven',text:'Heat the oven. The summary gives no temperature; use the one in the video.',uses:[],original:[1]},
   {id:'brownie',title:'Bake the brownie base',text:'Spread the fudgy brownie batter in the pan and bake it.',uses:[{row:0}],tip:'The summary gives no bake time. Check the video.',original:[1]},
   {id:'cool',title:'Cool the brownie',text:'Let the brownie base cool.',uses:[],tip:'Let it cool all the way. Frosting melts on a warm brownie.',original:[1]},
   {id:'frosting',title:'Make the peppermint frosting',text:'Beat the cream cheese with the peppermint extract to make the peppermint cream cheese frosting.',uses:[{row:1},{row:2}],tip:'Only cream cheese and peppermint extract are listed. Check the video for the rest of the frosting.',original:[2]},
   {id:'spread',title:'Spread the frosting',text:'Spread the frosting over the cooled brownie.',uses:[],original:[2]},
   {id:'ganache',title:'Make the two ganaches',text:'Make a dark chocolate ganache and a white chocolate ganache with the heavy cream, keeping the two apart.',uses:[{row:3},{row:4},{row:5}],tip:'Ganache is chocolate melted into hot cream and stirred until smooth. The summary does not say how the cream is split between the two.',original:[3]},
   {id:'swirl',title:'Swirl on the ganache',text:'Spoon both ganaches over the frosting and swirl them together with a knife.',uses:[],original:[3]},
   {id:'candy',title:'Add the candy canes',text:'Crush the candy canes and sprinkle them over the top.',uses:[{row:6}],original:[3]},
   {id:'chill',title:'Chill the brownies',text:'Chill the brownies.',uses:[],tip:'The summary gives no chill time. Chilled layers cut cleaner.',original:[4]},
   {id:'cut',title:'Cut the brownies',text:'Cut the chilled brownies into pieces.',uses:[],tip:'Wipe the knife clean between cuts for neat layers.',original:[4]}
  ],
  notes:[7]
 },
 'fb-20261130-smores-cookie-bars':{
  source:'1lvvyhu5kb0',
  description:'Bar cookies layered with cookie dough, graham crackers, chocolate chips and marshmallows, baked in one pan and cut.',
  equipment:[
   {id:'e-oven',name:'Oven',basis:'implied',tip:'The bars bake.'},
   {id:'e-pan',name:'Baking pan',basis:'stated',tip:'The summary does not give the pan size.'}
  ],
  steps:[
   {id:'preheat',title:'Heat the oven',text:'Heat the oven. The summary gives no temperature; use the one in the video.',uses:[],original:[2]},
   {id:'dough',title:'Press in the cookie dough',text:'Press the cookie dough into the pan as the bottom layer.',uses:[{row:0}],original:[1]},
   {id:'layers',title:'Add the other layers',text:'Layer the graham crackers over the dough, then the chocolate chips, then the marshmallows.',uses:[{row:3},{row:1},{row:2}],original:[1]},
   {id:'bake',title:'Bake',text:'Bake the bars.',uses:[],tip:'The summary gives no bake time. Check the video.',original:[2]},
   {id:'cut',title:'Cut into bars',text:'Cut into bars.',uses:[],tip:'Let them cool a little first; hot marshmallow pulls and sticks to the knife.',original:[2]}
  ],
  notes:[5]
 },
 'fb-20261130-skillet-cookie-hersheys-kitkat':{
  source:'1g3omgsi4jy',
  description:'One big chocolate chip cookie baked in a cast-iron skillet, half topped with Hershey\'s bars and half with KitKats.',
  equipment:[
   {id:'e-oven',name:'Oven',basis:'implied',tip:'The cookie bakes.'},
   {id:'e-skillet',name:'Cast-iron skillet',basis:'stated'},
   {id:'e-mitt',name:'Oven mitt',basis:'implied',tip:'The cast-iron handle gets very hot.'}
  ],
  steps:[
   {id:'preheat',title:'Heat the oven',text:'Heat the oven. The summary gives no temperature; use the one in the video.',uses:[],original:[3]},
   {id:'press',title:'Press in the dough',text:'Press the chocolate chip cookie dough into the cast-iron skillet in an even layer.',uses:[{row:0}],original:[1]},
   {id:'top',title:'Add the candy bars',text:'Top half of the dough with Hershey\'s bars and the other half with KitKat bars.',uses:[{row:1},{row:2}],original:[2]},
   {id:'bake',title:'Bake the cookie',text:'Bake the skillet cookie.',uses:[],tip:'The summary gives no bake time. Check the video.',original:[3]},
   {id:'serve',title:'Serve warm',text:'Serve it warm, straight from the skillet, by the spoonful.',uses:[],tip:'Use an oven mitt; the skillet stays hot long after it leaves the oven.',original:[3]}
  ],
  notes:[6]
 },
 'fb-20261130-glycine-sleep-jello':{
  source:'i3jq3kzv55',
  description:'Ben Greenfield\'s homemade gelatin made with glycine and berry essential amino acids, chilled and eaten at night.',
  equipment:[
   {id:'e-saucepan',name:'Saucepan',basis:'implied',tip:'For making the gelatin.'},
   {id:'e-dish',name:'Dish or small containers',basis:'implied',tip:'For setting the gelatin in the fridge.'}
  ],
  steps:[
   {id:'gelatin',title:'Make the gelatin',text:'Make a homemade gelatin with the gelatin and glycine.',uses:[{row:0},{row:1}],tip:'The summary does not say which liquid or how much. Check the video.',original:[1]},
   {id:'aminos',title:'Stir in the amino acids',text:'Stir in the berry essential amino acids.',uses:[{row:2}],original:[2]},
   {id:'chill',title:'Chill until set',text:'Pour the mixture into a dish or small containers and chill until set.',uses:[],original:[3]},
   {id:'eat',title:'Eat at night',text:'Eat it at night.',uses:[],original:[3]}
  ],
  notes:[5,7,8]
 },
 'fb-20261130-cheesy-chicken-patties':{
  source:'1q3qnw28fi7',
  description:'Small chicken patties of cubed chicken, egg, mayonnaise and mozzarella, fried in olive oil over low heat.',
  equipment:[
   {id:'e-board',name:'Cutting board and knife',basis:'implied',tip:'For cubing the chicken and slicing the green onions.'},
   {id:'e-bowl',name:'Mixing bowl',basis:'implied',tip:'For mixing the patty mixture.'},
   {id:'e-skillet',name:'Large skillet',basis:'implied',tip:'The patties fry in olive oil.'},
   {id:'e-spatula',name:'Spatula and a spoon',basis:'implied',tip:'The spoon drops the mixture into the pan; the spatula flips the patties.'}
  ],
  steps:[
   {id:'cube',title:'Cube the chicken',text:'Cut the chicken breast into small cubes.',uses:[{row:0}],tip:'Keep the cubes small and about the same size so they cook through at the same time.',original:[1]},
   {id:'mix',title:'Mix the chicken',text:'In a bowl, mix the cubed chicken with the eggs, salt, hot paprika, black pepper and mayonnaise.',uses:[{row:0,words:'All, cubed'},{row:1},{row:7},{row:5},{row:8},{row:2}],original:[2]},
   {id:'cheese',title:'Stir in cheese and onions',text:'Slice the green onions. Stir the grated mozzarella, green onions and garlic powder into the chicken mixture.',uses:[{row:3},{row:4},{row:6}],original:[3]},
   {id:'fry',title:'Fry the patties',text:'Heat olive oil in the skillet over low heat. Drop in spoonfuls of the mixture and fry, flipping each patty once, until the chicken is cooked through.',uses:[{row:9}],tip:'Low heat lets the chicken cook through before the outside burns. Cut one patty open to check: the chicken should be white all the way through.',original:[4]}
  ],
  notes:[7]
 },
 'fb-20261130-stuffed-fried-catfish':{
  source:'qjy1wnkb3e',
  description:'Catfish fillets sandwiched around a crab, spinach and cheese stuffing, deep-fried, with twice-baked stuffed potatoes and corn.',
  equipment:[
   {id:'e-bowls',name:'Mixing bowls',basis:'implied',tip:'One for the stuffing, one for the potato filling.'},
   {id:'e-toothpicks',name:'Toothpicks',basis:'stated'},
   {id:'e-dishes',name:'Two shallow dishes',basis:'implied',tip:'One for the egg-and-buttermilk wash, one for the fish fry.'},
   {id:'e-pot',name:'Deep, heavy pot',basis:'implied',tip:'The fish is deep-fried, so it needs a pot deep enough to hold plenty of oil.'},
   {id:'e-slotted',name:'Slotted spoon or spider',basis:'implied',tip:'For lowering the fish into the oil and lifting it out.'},
   {id:'e-oven',name:'Oven',basis:'stated'},
   {id:'e-sheet',name:'Baking sheet',basis:'implied',tip:'To hold the potatoes in the oven.'}
  ],
  steps:[
   {id:'stuffing',title:'Mix the stuffing',text:'In a bowl, mix the spinach, cream cheese, crab meat, sun-dried tomatoes, Parmesan and mozzarella until even.',uses:[{row:1},{row:2},{row:3},{row:4},{row:5},{row:6}],tip:'The potato side bakes twice and takes the longest. Read to the end first; you can start baking the potatoes before you make the stuffing.',original:[1]},
   {id:'stuff',title:'Stuff the fillets',text:'Spread stuffing over one catfish fillet. Lay a second fillet on top and pin the two together with toothpicks. Repeat with the rest of the fillets.',uses:[{row:0}],original:[2]},
   {id:'wash',title:'Make the egg wash',text:'In a shallow dish, whisk the eggs and buttermilk together. The recipe seasons this wash but does not say with what.',uses:[{row:7},{row:8}],original:[3]},
   {id:'coat',title:'Coat the fish',text:'Dip each stuffed fillet into the egg wash and let the extra drip off. Then press it into the seasoned fish fry until it is coated all over.',uses:[{row:0,words:'All, stuffed'},{row:9}],original:[3]},
   {id:'fry',title:'Deep-fry the fish',text:'Heat the frying oil in the deep pot. Lower the fish in gently and deep-fry until golden. Lift it out with the slotted spoon.',uses:[{row:10}],tip:'Fry one or two at a time so the oil stays hot. Pull out the toothpicks before serving.',original:[4]},
   {id:'bake',title:'Bake the potatoes',text:'Set the russet potatoes on the baking sheet and bake them until soft all the way through.',uses:[{row:11}],tip:'The recipe gives no oven temperature or time; check the video. A knife slides in easily when they are done.',original:[5]},
   {id:'scoop',title:'Scoop out the potatoes',text:'Cut each baked potato open and scoop the inside into a bowl. Keep the skins whole; they get filled again.',uses:[{row:11,words:'All, baked'}],original:[5]},
   {id:'filling',title:'Mix the potato filling',text:'Mix the scooped potato with the butter, sour cream, bacon and the three-cheese blend.',uses:[{row:12},{row:13},{row:14},{row:15}],tip:'The bacon goes in cooked. If yours is raw, cook it crisp and crumble it first.',original:[5]},
   {id:'refill',title:'Refill and bake again',text:'Spoon the filling back into the potato skins and bake them again.',uses:[],tip:'The recipe gives no time for this bake. They are ready when the filling is hot and the cheese has melted.',original:[5]},
   {id:'serve',title:'Serve with corn',text:'Serve the catfish with the stuffed potatoes and the sweet corn on the cob.',uses:[{row:16}],tip:'The recipe does not say how to cook the corn.',original:[5]}
  ],
  notes:[7,9,10]
 },
 'fb-20261130-spaghetti-mini-meatballs':{
  source:'1yjxgucei2g',
  description:'Thick spaghetti in a slow-simmered soffritto tomato sauce, layered with tiny boiled beef meatballs and pecorino.',
  equipment:[
   {id:'e-board',name:'Cutting board and knife',basis:'implied',tip:'For chopping the onion, carrot, celery and parsley.'},
   {id:'e-pot',name:'Large pot with a lid',basis:'implied',tip:'The sauce simmers covered for about an hour.'},
   {id:'e-bowl',name:'Mixing bowl',basis:'implied',tip:'For mixing the meatballs.'},
   {id:'e-water',name:'Second large pot',basis:'implied',tip:'For boiling the meatballs and the spaghetti.'},
   {id:'e-small',name:'Small pot',basis:'stated'},
   {id:'e-slotted',name:'Slotted spoon',basis:'implied',tip:'For lifting the meatballs out of the water.'},
   {id:'e-colander',name:'Colander',basis:'implied',tip:'For draining the spaghetti.'}
  ],
  steps:[
   {id:'chop',title:'Chop the soffritto',text:'Finely chop the onion, carrot and celery. Together they make the soffritto, the flavor base of the sauce.',uses:[{row:4},{row:5},{row:6}],original:[1]},
   {id:'saute',title:'Sauté the soffritto',text:'Heat a little olive oil in the large pot. Add the chopped vegetables and sauté about 10 minutes, stirring now and then.',uses:[{row:9},{row:4,words:'All, chopped'},{row:5,words:'All, chopped'},{row:6,words:'All, chopped'}],timers:[{id:'t0',label:'About 10 minutes',min:600,max:600}],tip:'The vegetables should turn soft, not dark brown.',original:[1]},
   {id:'sauce',title:'Simmer the sauce',text:'Add the tomato sauce, salt and pepper. Cover and simmer on low for about 1 hour.',uses:[{row:7},{row:10},{row:11}],timers:[{id:'t0',label:'About 1 hour',min:3600,max:3600}],tip:'Make the meatballs while the sauce simmers.',original:[2]},
   {id:'mix',title:'Mix the meatballs',text:'Chop the parsley. In a bowl, mix the ground beef with salt, pepper, pecorino, the parsley and the egg.',uses:[{row:0},{row:10},{row:11},{row:1},{row:2},{row:3}],original:[3]},
   {id:'roll',title:'Roll tiny meatballs',text:'Rub a little olive oil on your palms and roll the mixture into tiny meatballs.',uses:[{row:9},{row:0,words:'All, mixed'}],tip:'Oiled hands stop the meat from sticking. Keep the meatballs the same small size so they cook evenly.',original:[3]},
   {id:'boil',title:'Boil the meatballs',text:'Bring a pot of salted water to a boil. Drop in the meatballs and boil about 1 minute.',uses:[{row:10}],timers:[{id:'t0',label:'About 1 minute',min:60,max:60}],original:[4]},
   {id:'hold',title:'Hold them in sauce',text:'Lift the meatballs out with the slotted spoon and put them in a small pot with some of the sauce.',uses:[],original:[4]},
   {id:'pasta',title:'Boil the spaghetti',text:'Boil the thick spaghetti in salted water until cooked. Scoop out some of the pasta water before you drain it.',uses:[{row:8},{row:10}],tip:'The saved pasta water helps the sauce cling to the spaghetti in the next step.',original:[5]},
   {id:'toss',title:'Toss with the sauce',text:'Toss the drained spaghetti with the sauce and a little of the saved pasta water.',uses:[],original:[5]},
   {id:'layer',title:'Layer and serve',text:'Make a layer of pasta, then cheese, then meatballs. Repeat the layers, and finish with more meatballs and cheese on top.',uses:[{row:1}],original:[6]}
  ],
  notes:[8,10]
 },
 'fb-20261130-italian-meatballs':{
  source:'233syjf2w19',
  description:'Pork and veal meatballs with soaked bread and parsley, baked or shallow-fried, then finished in a slow-simmered tomato sauce.',
  equipment:[
   {id:'e-board',name:'Cutting board and knife',basis:'implied',tip:'For the soffritto vegetables, garlic and parsley.'},
   {id:'e-pot',name:'Large pot or deep pan with a lid',basis:'implied',tip:'The sauce simmers covered, and the meatballs finish in it.'},
   {id:'e-bowls',name:'Two bowls',basis:'implied',tip:'One for soaking the bread, one for mixing the meat.'},
   {id:'e-oven',name:'Oven',basis:'stated'},
   {id:'e-sheet',name:'Baking sheet',basis:'implied',tip:'For baking the meatballs.'},
   {id:'e-pan',name:'Frying pan',basis:'implied',tip:'Only if you shallow-fry the meatballs instead of baking them.'}
  ],
  variations:[{id:'cook',label:'Cook the meatballs',options:[
   {id:'bake',label:'Bake · 20 minutes at 180°C (356°F)'},
   {id:'fry',label:'Shallow-fry',overrides:{skip:['preheat'],steps:{bake:{title:'Shallow-fry the meatballs',text:'Heat a shallow layer of oil in the frying pan. Fry the meatballs, turning them so they brown on all sides. The recipe gives no time for frying.',temp:undefined,timers:undefined,tip:'Fry in batches so the pan is not crowded.'}}}}
  ]}],
  conflicts:[{text:'Step 3 mixes the soffritto vegetables into the meatballs, but step 1 adds the tomatoes to the soffritto. This guide sets some of the cooked vegetables aside before the tomatoes go in.'}],
  steps:[
   {id:'chop',title:'Chop the soffritto',text:'Finely chop the onion, carrot and celery for the soffritto.',uses:[{row:8},{row:9},{row:10}],original:[1]},
   {id:'soffritto',title:'Cook the soffritto',text:'Cook the chopped vegetables gently in the large pot, stirring, without letting them burn.',uses:[{row:8,words:'All, chopped'},{row:9,words:'All, chopped'},{row:10,words:'All, chopped'}],tip:'Keep the heat low. Burnt soffritto makes the whole sauce bitter.',original:[1]},
   {id:'save',title:'Save some for the meatballs',text:'Spoon some of the cooked vegetables into a bowl and set them aside. They go into the meatballs later.',uses:[],original:[1,3]},
   {id:'sauce',title:'Simmer the sauce',text:'Add the passata and olive oil to the pot. Cover and simmer on medium-low for 1 hour, stirring every 15 minutes.',uses:[{row:11},{row:12}],timers:[{id:'t0',label:'1 hour',min:3600,max:3600}],tip:'Make the meatballs while the sauce simmers.',original:[1]},
   {id:'soak',title:'Soak the bread',text:'Soak the bread slices in warm water, then squeeze out the water.',uses:[{row:2}],original:[2]},
   {id:'mix',title:'Mix the meatballs',text:'Crush the garlic and chop the parsley. In a large bowl, mix the ground pork and veal with the squeezed bread, the saved soffritto vegetables, cheese, breadcrumbs, salt, eggs, the garlic and plenty of parsley.',uses:[{row:0},{row:1},{row:2,words:'All, soaked'},{row:3},{row:4},{row:14},{row:5},{row:6},{row:7}],original:[3]},
   {id:'preheat',title:'Heat the oven',text:'Heat the oven to 180°C (356°F).',uses:[],temp:{f:356,for:'oven'},original:[5]},
   {id:'roll',title:'Roll the meatballs',text:'Wet your hands and roll the mixture into about 40 meatballs.',uses:[{row:0,words:'All, mixed'}],tip:'Wet hands keep the soft mixture from sticking to you.',original:[4]},
   {id:'bake',title:'Bake the meatballs',text:'Spread the meatballs on the baking sheet and bake 20 minutes.',uses:[],temp:{f:356,for:'oven'},timers:[{id:'t0',label:'20 minutes',min:1200,max:1200}],original:[5]},
   {id:'finish',title:'Finish in the sauce',text:'Add the meatballs and basil to the sauce. Cook 30–40 minutes. Swirl the pan to move them instead of stirring.',uses:[{row:13}],timers:[{id:'t0',label:'30–40 minutes',min:1800,max:2400}],tip:'A spoon can break soft meatballs apart; swirling keeps them whole.',original:[6]}
  ],
  notes:[8,10,11]
 },
 'fb-20261130-ramen-steak-skillet':{
  source:'tb1u8o3ooi',
  description:'Ramen noodles browned in a skillet, then cooked down with water, leftover steak, parsley and hot sauce and topped with cheese.',
  equipment:[
   {id:'e-skillet',name:'Large skillet',basis:'implied',tip:'The noodles brown and cook in one pan.'},
   {id:'e-board',name:'Cutting board and knife',basis:'implied',tip:'For cutting up the steak and chopping the parsley.'}
  ],
  variations:[{id:'protein',label:'Ramen and meat',options:[
   {id:'steak',label:'Leftover steak'},
   {id:'chicken',label:'Chicken ramen with chicken breast',overrides:{hideRows:[1],steps:{
    break:{text:'Use chicken-flavored ramen. Take out the seasoning packets and set them aside. Break up the noodles.'},
    add:{title:'Add chicken and seasoning',text:'Add water, the cut-up chicken breast, parsley, the seasoning packets and hot sauce.',uses:[{row:2},{row:0,words:'Seasoning packets'},{row:3}],original:[2,4]}
   }}},
   {id:'shrimp',label:'Shrimp instead of steak',overrides:{hideRows:[1],steps:{
    add:{title:'Add shrimp and seasoning',text:'Add water, the shrimp, parsley, the seasoning packets and hot sauce.',uses:[{row:2},{row:0,words:'Seasoning packets'},{row:3}],original:[2,4]}
   }}}
  ]}],
  steps:[
   {id:'break',title:'Break up the ramen',text:'Take out the seasoning packets and set them aside. Break up the noodles.',uses:[{row:0}],original:[1]},
   {id:'brown',title:'Brown the noodles',text:'Heat a little cooking grease in the skillet on high heat. Add the broken noodles and brown them, stirring.',uses:[{row:5},{row:0,words:'All, broken up'}],tip:'Keep the noodles moving so they toast evenly and do not burn.',original:[1]},
   {id:'add',title:'Add steak and seasoning',text:'Add water, the leftover steak, parsley, the seasoning packets and hot sauce.',uses:[{row:1},{row:2},{row:0,words:'Seasoning packets'},{row:3}],tip:'The recipe does not say how much water. Check the video.',original:[2]},
   {id:'cook',title:'Cook off the water',text:'Cook, stirring now and then, until no water is left.',uses:[],original:[3]},
   {id:'top',title:'Top with cheese',text:'Sprinkle the shredded cheese over the top and serve.',uses:[{row:4}],original:[3]}
  ],
  notes:[6]
 },
 'fb-20261130-salmon-penne-mascarpone':{
  source:'2fgr1kqsgtp',
  description:'Penne in a lemon, caper and mascarpone sauce, topped with salmon cooked gently with garlic, chili and parsley.',
  equipment:[
   {id:'e-board',name:'Cutting board and knife',basis:'implied',tip:'For the garlic, parsley and chili.'},
   {id:'e-zester',name:'Zester or fine grater',basis:'implied',tip:'The sauce uses lemon zest.'},
   {id:'e-pan',name:'Large pan',basis:'implied',tip:'The salmon, sauce and pasta all come together in it.'},
   {id:'e-pot',name:'Large pot',basis:'implied',tip:'For boiling the penne.'},
   {id:'e-colander',name:'Colander',basis:'implied',tip:'For draining the penne.'}
  ],
  steps:[
   {id:'prep',title:'Prep the flavorings',text:'Crush the garlic. Chop the parsley and the chili. Zest the lemon before you cut it, and keep the zest for the sauce.',uses:[{row:7},{row:5},{row:6},{row:3}],original:[1,3]},
   {id:'water',title:'Start the pasta water',text:'Bring a large pot of salted water to a boil for the penne.',uses:[{row:9}],original:[2]},
   {id:'salmon',title:'Cook the salmon',text:'Warm olive oil with the crushed garlic in the large pan. Add the salmon with the chili, capers, some of the parsley and the lemon. Cook gently 5–7 minutes.',uses:[{row:8},{row:7,words:'All, crushed'},{row:0},{row:6,words:'All, chopped'},{row:4},{row:5,words:'Some, chopped'},{row:3,words:'Some'}],timers:[{id:'t0',label:'5–7 minutes',min:300,max:420}],tip:'Keep the heat gentle so the salmon stays moist. It is done when it flakes apart easily.',original:[1]},
   {id:'penne',title:'Boil the penne',text:'Boil the penne for 11 minutes. Scoop out some of the starchy pasta water, then drain.',uses:[{row:1}],timers:[{id:'t0',label:'11 minutes',min:660,max:660}],original:[2]},
   {id:'sauce',title:'Finish the sauce',text:'Add the lemon zest and lemon juice to the pan, then some of the starchy pasta water and the mascarpone. Stir into a creamy sauce.',uses:[{row:3,words:'Zest and juice'},{row:2}],original:[3]},
   {id:'toss',title:'Toss the pasta',text:'Add the drained penne to the pan and toss until it is coated in the sauce.',uses:[],original:[4]},
   {id:'plate',title:'Plate with salmon on top',text:'Plate the pasta, set the salmon on top and finish with the rest of the parsley.',uses:[{row:5,words:'The rest'}],original:[4]}
  ],
  notes:[6,8]
 },
 'fb-20261130-fettuccine-alfredo-roman':{
  source:'1155bvx9i9u',
  description:'Fresh egg fettuccine tossed in a sauce of butter, aged Parmigiano and pasta water, the Roman way with no cream.',
  equipment:[
   {id:'e-surface',name:'Clean work surface',basis:'implied',tip:'The dough is mixed and kneaded by hand.'},
   {id:'e-machine',name:'Pasta machine',basis:'stated'},
   {id:'e-pot',name:'Large pot',basis:'implied',tip:'For boiling the fettuccine; the sauce bowl sits on top of it.'},
   {id:'e-bowl',name:'Heatproof bowl that fits over the pot',basis:'stated',tip:'The sauce is made in a hot bowl over the pot.'},
   {id:'e-tongs',name:'Tongs',basis:'implied',tip:'For lifting the pasta into the bowl and tossing it.'}
  ],
  steps:[
   {id:'dough',title:'Mix the pasta dough',text:'Mix the 00 flour and eggs by hand into a fresh pasta dough.',uses:[{row:0},{row:1}],tip:'Knead until the dough is smooth and no longer sticky.',original:[1]},
   {id:'rest',title:'Rest the dough',text:'Cover the dough and let it rest.',uses:[],tip:'The recipe does not say how long. Check the video.',original:[1]},
   {id:'roll',title:'Roll the dough thin',text:'Roll the dough thin through the pasta machine.',uses:[],original:[2]},
   {id:'cut',title:'Cut the fettuccine',text:'Cut the thin sheets into fettuccine.',uses:[],original:[2]},
   {id:'cook',title:'Cook the fettuccine',text:'Bring the large pot of water to a boil. Cook the fettuccine under 3 minutes.',uses:[],timers:[{id:'t0',label:'Under 3 minutes',min:180,max:180}],tip:'Fresh pasta cooks fast. Stay by the pot.',original:[3]},
   {id:'sauce',title:'Make the cream sauce',text:'Set the heatproof bowl over the pot so it gets hot. Stir the butter, Parmigiano and some starchy pasta water in the bowl into a creamy sauce.',uses:[{row:2},{row:3}],tip:'The heat from the pot keeps the butter and cheese melting into a smooth sauce.',original:[4]},
   {id:'toss',title:'Toss the pasta',text:'Lift the fettuccine into the bowl and toss until every strand is coated. No cream, no parsley.',uses:[],original:[4]}
  ],
  before:[9],
  notes:[6,8]
 },
 'fb-20261130-roasted-tomato-pepper-soup':{
  source:'1qvv0v4d5wj',
  description:'Tomatoes, red peppers, onion and garlic roasted with spices, blended into a creamy soup, served with grilled cheese.',
  equipment:[
   {id:'e-oven',name:'Oven',basis:'stated'},
   {id:'e-board',name:'Cutting board and knife',basis:'implied',tip:'For cutting up the vegetables.'},
   {id:'e-tray',name:'Large baking tray',basis:'implied',tip:'To roast the vegetables in one layer.'},
   {id:'e-pot',name:'Large pot',basis:'implied',tip:'For simmering the soup.'},
   {id:'e-blender',name:'Blender or stick blender',basis:'stated'},
   {id:'e-skillet',name:'Skillet',basis:'implied',tip:'For the grilled cheese.'}
  ],
  steps:[
   {id:'preheat',title:'Heat the oven',text:'Heat the oven to 200°C (392°F).',uses:[],temp:{f:392,for:'oven'},original:[1]},
   {id:'prep',title:'Cut up the vegetables',text:'Cut the tomatoes ({0}) and red bell peppers ({1}) into large pieces, pulling out the pepper seeds. Cut the onion into chunks and peel the garlic.',uses:[{row:0,share:1},{row:1,share:1},{row:2},{row:3}],original:[1]},
   {id:'season',title:'Oil and spice the tray',text:'Spread the vegetables on the baking tray. Drizzle with olive oil and sprinkle with the oregano, paprika and chilli flakes if you are using them. Toss to coat.',uses:[{row:0,words:'All, cut up'},{row:1,words:'All, cut up'},{row:2,words:'All, cut up'},{row:3,words:'All, peeled'},{row:4},{row:10},{row:11},{row:12}],original:[1]},
   {id:'roast',title:'Roast the vegetables',text:'Roast 45–60 minutes.',uses:[],temp:{f:392,for:'oven'},timers:[{id:'t0',label:'45–60 minutes',min:2700,max:3600}],tip:'They are ready when soft and browned at the edges.',original:[1]},
   {id:'simmer',title:'Simmer the soup',text:'Tip the roasted vegetables into the large pot. Add the tomato purée and vegetable stock and bring to a simmer.',uses:[{row:5},{row:7}],tip:'The recipe gives no simmer time.',original:[2]},
   {id:'blend',title:'Blend with basil',text:'Add the basil and blend the soup until smooth.',uses:[{row:9}],tip:'Hot soup can burst out of a blender. Blend in small batches with the lid vent open and a towel held over it, or use a stick blender in the pot.',original:[3]},
   {id:'cream',title:'Stir in the cream',text:'Stir the heavy cream into the blended soup.',uses:[{row:8}],original:[3]},
   {id:'grilled',title:'Make the grilled cheese',text:'Put cheese between slices of bread and toast the sandwiches in the skillet until golden on both sides and melted inside. Serve them with the soup for dipping.',uses:[{row:14},{row:15}],original:[4]}
  ],
  unplaced:[
   {row:6,reason:'Listed in the ingredients, but the method does not say when it goes in. Check the video.'},
   {row:13,reason:'Listed as optional, but the method does not say when it goes in. Check the video.'}
  ],
  notes:[7]
 },
 'fb-20261130-bocelli-meatballs':{
  source:'1n7q5t4apqa',
  description:'Meatballs of ground meat, day-old bread, Parmigiano, parsley, oregano and garlic, with no onion, simmered slowly in sauce.',
  equipment:[
   {id:'e-board',name:'Cutting board and knife',basis:'implied',tip:'For the bread and parsley.'},
   {id:'e-bowl',name:'Large mixing bowl',basis:'implied',tip:'For mixing the meatballs.'},
   {id:'e-pot',name:'Large pot',basis:'implied',tip:'The meatballs simmer in sauce.'}
  ],
  steps:[
   {id:'bread',title:'Break up the bread',text:'Break or cut the day-old bread into small pieces.',uses:[{row:1}],original:[1]},
   {id:'mix',title:'Mix the meatballs',text:'Chop the parsley. In a large bowl, mix the ground meat with the bread, eggs, parsley, Parmigiano, oregano and crushed garlic. No onions.',uses:[{row:0},{row:1,words:'All, broken up'},{row:2},{row:3},{row:4},{row:5},{row:6}],original:[1]},
   {id:'form',title:'Form the meatballs',text:'Shape the mixture into meatballs.',uses:[{row:0,words:'All, mixed'}],tip:'Keep them the same size so they cook evenly.',original:[2]},
   {id:'simmer',title:'Simmer in sauce',text:'Lower the meatballs into a pot of sauce and let them simmer slowly.',uses:[],tip:'The recipe does not list a sauce or give a time. Keep the bubbles gentle so the meatballs hold together, and cut one open to check there is no pink inside.',original:[2]},
   {id:'serve',title:'Serve with pasta',text:'Serve the meatballs and sauce with pasta.',uses:[],original:[3]}
  ],
  notes:[6,7]
 },
 'fb-20261130-oven-fried-catfish':{
  source:'15g4vnjo382',
  description:'Catfish dipped in egg and hot sauce, coated in cornmeal and flour, sprayed and baked crisp instead of deep-fried.',
  equipment:[
   {id:'e-oven',name:'Oven',basis:'stated'},
   {id:'e-dishes',name:'Two shallow dishes',basis:'implied',tip:'One for the egg, one for the cornmeal coating.'},
   {id:'e-whisk',name:'Whisk or fork',basis:'implied',tip:'For beating the eggs.'},
   {id:'e-sheet',name:'Sheet pan',basis:'stated'}
  ],
  steps:[
   {id:'preheat',title:'Heat the oven',text:'Turn the oven on to heat. The recipe does not state a temperature, so check the video for it.',uses:[],original:[5]},
   {id:'egg',title:'Whisk the egg dip',text:'In a shallow dish, whisk the eggs with the hot sauce.',uses:[{row:1},{row:2}],original:[1]},
   {id:'coating',title:'Mix the coating',text:'In a second shallow dish, mix the cornmeal, flour and fish seasoning.',uses:[{row:3},{row:4},{row:5}],original:[2]},
   {id:'dredge',title:'Coat the catfish',text:'Dip each catfish fillet in the egg and let the extra drip off. Then dredge it in the cornmeal mix until coated on both sides.',uses:[{row:0}],original:[3]},
   {id:'pan',title:'Spray and arrange',text:'Grease the sheet pan and lay the fillets on it in one layer. Spray the tops with cooking spray.',uses:[{row:6}],tip:'The recipe calls the spray the key to the crunch. Cover every dry, floury spot.',original:[4]},
   {id:'bake',title:'Bake until crisp',text:'Bake until golden and crisp.',uses:[],tip:'The recipe gives no time. The fish is done when it flakes apart easily with a fork.',original:[5]}
  ],
  notes:[8]
 },
 'fb-20261130-sous-vide-beef-heart':{
  source:'6vkmx9qb8f',
  description:'Beef heart cooked sous vide all day with teriyaki and hot sauce, seared in butter, with a buckwheat gravy from the bag juices.',
  equipment:[
   {id:'e-sous',name:'Sous vide cooker and water bath',basis:'stated'},
   {id:'e-bag',name:'Sealable cooking bag',basis:'stated',tip:'The heart cooks sealed in a bag with the sauces.'},
   {id:'e-board',name:'Cutting board and knife',basis:'implied',tip:'For slicing the heart into strips.'},
   {id:'e-skillet',name:'Skillet',basis:'implied',tip:'For searing the strips in butter.'},
   {id:'e-saucepan',name:'Small saucepan and whisk',basis:'implied',tip:'For the gravy.'}
  ],
  steps:[
   {id:'bag',title:'Bag the heart',text:'Put the beef heart ({0}) in the bag with the teriyaki and hot sauce. Press out the air and seal it.',uses:[{row:0,share:1},{row:1},{row:2}],original:[1]},
   {id:'cook',title:'Sous vide all day',text:'Set the water bath to 140°F. Put the bag in and cook all day.',uses:[],tip:'Keep the bag fully under the water so it cooks evenly.',original:[2]},
   {id:'slice',title:'Slice into strips',text:'Lift the heart out of the bag. Keep the juices in the bag; they make the gravy. Slice the heart into strips.',uses:[{row:0,words:'All, cooked'}],original:[3]},
   {id:'sear',title:'Sear in butter',text:'Melt butter in the skillet over high heat. Sear the strips 1 minute per side.',uses:[{row:3}],timers:[{id:'t0',label:'1 minute per side',min:60,max:60}],tip:'Do not crowd the pan; sear in batches so the strips brown.',original:[3]},
   {id:'gravy',title:'Whisk the gravy',text:'Pour the bag juices into the small saucepan. Whisk in the buckwheat flour to make a gravy.',uses:[{row:4}],tip:'Warm it while you whisk; the gravy thickens as it heats.',original:[4]}
  ],
  notes:[7]
 },
 'fb-20261130-ramsay-texas-steak-eggs':{
  source:'24hygcas3gf',
  description:'Bone-in ribeye rubbed with coffee and two paprikas, seared on a hot grill, served with buttery scrambled eggs and scallions.',
  equipment:[
   {id:'e-grill',name:'Grill',basis:'stated'},
   {id:'e-bowl',name:'Small bowl',basis:'implied',tip:'For mixing the rub.'},
   {id:'e-board',name:'Cutting board and knife',basis:'implied',tip:'For slicing the scallions.'},
   {id:'e-pan',name:'Nonstick pan and spatula',basis:'implied',tip:'For scrambling the eggs.'}
  ],
  steps:[
   {id:'rub',title:'Rub the ribeye',text:'Mix the salt, ground coffee, chili paprika and smoked paprika. Rub it all over the ribeye.',uses:[{row:0},{row:1},{row:2},{row:3},{row:4}],original:[1]},
   {id:'sear',title:'Sear on the grill',text:'Heat the grill until very hot. Sear the ribeye on both sides.',uses:[],tip:'The recipe gives no time. Turn the steak once, when it lifts off the grill easily.',original:[2]},
   {id:'scallions',title:'Slice the scallions',text:'Slice the scallions and keep the green parts for the eggs.',uses:[{row:7}],original:[3]},
   {id:'eggs',title:'Scramble the eggs',text:'Melt the butter in the pan. Add the eggs and scramble them, then stir in the scallion greens.',uses:[{row:5},{row:6},{row:7,words:'Green parts, sliced'}],tip:'Low heat and slow stirring keep scrambled eggs soft.',original:[3]},
   {id:'serve',title:'Serve together',text:'Serve the steak and eggs together.',uses:[],original:[4]}
  ],
  notes:[7]
 },
 'fb-20261130-bobby-flay-fried-chicken':{
  source:'1ce7hs5pztd',
  description:'Chicken soaked in spiced buttermilk, double-dipped in seasoned flour, fried at 375°F and drizzled with hot honey.',
  equipment:[
   {id:'e-pot',name:'Heavy pot or deep fryer',basis:'implied',tip:'The chicken is fried in oil; a deep, heavy pot keeps the oil steady and contained.'},
   {id:'e-thermometer',name:'Frying thermometer',basis:'implied',tip:'The recipe fries at 375°F; a thermometer is the way to know the oil is there.'},
   {id:'e-bowl',name:'Bowl for the buttermilk soak',basis:'implied'},
   {id:'e-dish',name:'Shallow dish for the flour',basis:'implied'},
   {id:'e-tongs',name:'Tongs',basis:'implied',tip:'For moving the chicken between the buttermilk, the flour and the hot oil.'},
   {id:'e-rack',name:'Wire rack or paper-towel-lined plate',basis:'implied',tip:'For draining the fried chicken.'},
   {id:'e-small-bowl',name:'Small bowl',basis:'implied',tip:'For mixing the honey and hot sauce.'}
  ],
  steps:[
   {id:'soak',title:'Soak the chicken',text:'In a bowl, stir hot sauce and chili powder into the buttermilk. Add the chicken pieces and turn them so every piece is coated. Leave them to soak.',uses:[{row:1},{row:2},{row:3},{row:0}],tip:'The recipe does not say how long to soak. Check the video. Keep the chicken in the fridge while it soaks.',original:[1]},
   {id:'flour',title:'Season the flour',text:'In a shallow dish, mix the flour with garlic powder, onion powder, paprika and cayenne.',uses:[{row:4},{row:5},{row:6},{row:7},{row:8}],original:[2]},
   {id:'dredge',title:'Dredge in the flour',text:'Lift a piece of chicken out of the buttermilk, let the extra drip off, and roll it in the seasoned flour until it is covered. Repeat with every piece.',uses:[{row:0,words:'All, soaked'}],original:[2]},
   {id:'double',title:'Dip and dredge again',text:'Dip each floured piece back into the buttermilk, then roll it in the flour again. This second coat is what makes the crust extra crunchy.',uses:[{row:1,words:'The rest of the soak'},{row:4,words:'The rest, seasoned'}],original:[3]},
   {id:'heat',title:'Heat the oil',text:'Pour the frying oil into the heavy pot and heat it to 375°F.',uses:[{row:9}],temp:{f:375,for:'oil'},tip:'Use enough oil to cover the chicken pieces, and never fill the pot more than halfway.',original:[4]},
   {id:'fry',title:'Fry the chicken',text:'Lower the chicken into the 375°F oil a few pieces at a time and fry until it is cooked through. Lift it out onto the rack or paper towels to drain.',uses:[{row:0,words:'All, coated'}],temp:{f:375,for:'oil'},tip:'The recipe does not give a frying time; check the video. Crowding the pot drops the oil temperature, so fry in batches and let the oil come back to 375°F between them.',original:[4]},
   {id:'honey',title:'Drizzle the spicy honey',text:'In a small bowl, mix the honey with hot sauce. Drizzle it over the fried chicken and serve.',uses:[{row:10},{row:2,words:'More, for the honey'}],original:[5]}
  ],
  notes:[8]
 },
 'fb-20261130-ramsay-steak-sandwich':{
  source:'eyolqsfcp6',
  description:'A pepper-crusted fillet seared with garlic, thyme and butter, served on chargrilled bread with tomato relish and mustard mayo.',
  equipment:[
   {id:'e-pan',name:'Oven-safe skillet',basis:'implied',tip:'The steak is seared in a pan and then rests in the oven.'},
   {id:'e-oven',name:'Oven',basis:'stated'},
   {id:'e-grill',name:'Grill pan or grill',basis:'implied',tip:'For chargrilling the bread.'},
   {id:'e-board',name:'Cutting board and knife',basis:'implied'},
   {id:'e-spoon',name:'Large spoon',basis:'implied',tip:'For basting the steak with the melted butter.'},
   {id:'e-bowls',name:'Two small bowls',basis:'implied',tip:'One for the relish, one for the mustard mayo.'}
  ],
  steps:[
   {id:'season',title:'Pepper the fillet',text:'Crack the black peppercorns coarsely and press them all over the fillet steak.',uses:[{row:1},{row:0}],tip:'The steak finishes resting in the oven later. The recipe does not give an oven setting, so check the video and turn the oven on now.',original:[1]},
   {id:'sear',title:'Sear with garlic and thyme',text:'Heat the oven-safe skillet until hot. Sear the fillet on all sides, with the garlic and fresh thyme in the pan beside it.',uses:[{row:0,words:'All, peppered'},{row:2},{row:3}],original:[1]},
   {id:'baste',title:'Baste with butter',text:'Add the butter to the pan. As it melts and foams, tilt the pan and spoon the butter over the steak again and again.',uses:[{row:4}],tip:'Basting means spooning the hot butter over the meat. It carries the garlic and thyme flavor onto the steak.',original:[1]},
   {id:'rest',title:'Rest in the oven',text:'Put the pan with the steak in the oven to rest for 8–10 minutes.',uses:[],timers:[{id:'t0',label:'8–10 minutes',min:480,max:600}],original:[2]},
   {id:'chop',title:'Chop the relish',text:'While the steak rests, dice the red onion and the chili. Chop the yellow and red tomatoes and the basil.',uses:[{row:5},{row:6},{row:7},{row:8},{row:10}],original:[3]},
   {id:'relish',title:'Mix the relish',text:'In a small bowl, mix the onion, chili, tomatoes and basil with the cherry vinegar.',uses:[{row:9},{row:5,words:'All, diced'},{row:6,words:'All, diced'},{row:7,words:'All, chopped'},{row:8,words:'All, chopped'},{row:10,words:'All, chopped'}],original:[3]},
   {id:'mayo',title:'Make the mustard mayo',text:'In the other small bowl, mix the mayonnaise with the wholegrain mustard.',uses:[{row:11},{row:12}],original:[4]},
   {id:'bread',title:'Chargrill the bread',text:'Grill the bread slices on the hot grill pan until they have dark grill marks on both sides.',uses:[{row:13}],original:[5]},
   {id:'slice',title:'Slice the steak',text:'Take the steak out of the oven and slice it thinly across the grain.',uses:[{row:0,words:'All, rested'}],tip:'Across the grain means cutting across the lines you see running through the meat. It makes each slice more tender.',original:[5]},
   {id:'build',title:'Build the sandwich',text:'Spread the mustard mayo on the bread. Layer on the lettuce, the sliced steak and the relish, then serve.',uses:[{row:13,words:'All, grilled'},{row:11,words:'All, mixed with the mustard'},{row:14},{row:0,words:'All, sliced'}],tip:'The recipe mixes the mustard mayo but does not say where it goes; spreading it on the bread is the usual place.',original:[5]}
  ],
  notes:[8]
 },
 'fb-20261130-ramsay-spicy-beef-salad':{
  source:'2bvu6l627pc',
  description:'Seared sirloin sliced over a crunchy Thai-style salad with a chili, lime and fish sauce dressing and crushed peanuts.',
  equipment:[
   {id:'e-pan',name:'Heavy skillet or grill pan',basis:'implied',tip:'For searing the steak.'},
   {id:'e-mortar',name:'Mortar and pestle',basis:'implied',tip:'The recipe grinds the chili and garlic with salt and sugar into a paste.'},
   {id:'e-peeler',name:'Vegetable peeler',basis:'implied',tip:'For shaving the carrots into ribbons.'},
   {id:'e-board',name:'Cutting board and knife',basis:'implied'},
   {id:'e-bowl',name:'Large salad bowl',basis:'implied'}
  ],
  steps:[
   {id:'sear',title:'Sear the sirloin',text:'Heat the skillet until very hot. Sear the sirloin steak about 2.5 minutes per side.',uses:[{row:0}],timers:[{id:'t0',label:'About 2.5 minutes per side',min:150,max:150}],tip:'Start the timer again after you flip the steak.',original:[1]},
   {id:'rest',title:'Rest the steak',text:'Move the steak to a board and let it rest until it is medium rare.',uses:[{row:0,words:'All, seared'}],tip:'Resting lets the juices settle so they stay in the meat when you slice it.',original:[1]},
   {id:'grind',title:'Grind the dressing base',text:'In the mortar, grind the chili and garlic with the salt and palm sugar into a rough paste.',uses:[{row:1},{row:2},{row:3},{row:4}],original:[2]},
   {id:'dressing',title:'Finish the dressing',text:'Squeeze the juice from the lime. Stir the fish sauce and lime juice into the paste.',uses:[{row:5},{row:6}],original:[2]},
   {id:'ribbon',title:'Ribbon the carrots',text:'Peel the carrots, then keep peeling along their length with the vegetable peeler to make long, thin ribbons. Put them in the salad bowl.',uses:[{row:7}],original:[3]},
   {id:'veg',title:'Add the vegetables',text:'Slice the radishes, banana shallots, cucumber and spring onions. Halve the cherry tomatoes, tear the baby gem lettuce and pick the mint leaves. Add them all to the carrots.',uses:[{row:8},{row:9},{row:10},{row:11},{row:12},{row:13},{row:14}],original:[3]},
   {id:'toss',title:'Toss with dressing',text:'Pour some of the dressing over the salad and toss it well. Keep the rest of the dressing for the top.',uses:[],original:[4]},
   {id:'serve',title:'Top and serve',text:'Slice the steak thinly and lay it over the salad. Crush the roasted peanuts and scatter them on top, then spoon over the rest of the dressing.',uses:[{row:0,words:'All, rested'},{row:15}],original:[4]}
  ],
  notes:[7]
 },
 'fb-20261130-sicilian-bottled-tomato-sauce':{
  source:'xuyh9y7d9o',
  description:'A year\'s supply of Sicilian tomato sauce: ripe tomatoes milled smooth, salted and sealed in jars with basil and olive oil.',
  equipment:[
   {id:'e-trays',name:'Trays',basis:'stated',tip:'For laying the tomatoes out to ripen.'},
   {id:'e-board',name:'Cutting board and knife',basis:'implied'},
   {id:'e-pot',name:'Large pot',basis:'implied',tip:'For boiling the tomatoes, and later the filled jars.'},
   {id:'e-mill',name:'Food mill',basis:'stated',tip:'It pushes the pulp through and holds back the skins.'},
   {id:'e-jars',name:'Sterilized jars with lids',basis:'stated'}
  ],
  steps:[
   {id:'ripen',title:'Ripen the tomatoes',text:'Spread the tomatoes out on trays and leave them until they are fully ripe.',uses:[{row:0}],original:[1]},
   {id:'prep',title:'Wash and quarter',text:'Wash the tomatoes. Cut each into quarters and cut out the green core.',uses:[{row:0,words:'All, ripened'}],original:[1]},
   {id:'boil',title:'Boil briefly',text:'Bring a large pot of water to a boil. Add the tomato quarters and boil them briefly, then drain.',uses:[{row:0,words:'All, quartered'}],tip:'The recipe does not give a time for this boil. Check the video.',original:[2]},
   {id:'mill',title:'Pass through the food mill',text:'Turn the tomatoes through the food mill into a large bowl. The pulp goes through and the skins stay behind; throw the skins away.',uses:[],original:[2]},
   {id:'salt',title:'Salt the pulp',text:'Stir salt into the tomato pulp.',uses:[{row:1}],original:[3]},
   {id:'bottle',title:'Fill the jars',text:'Ladle the pulp into the sterilized jars. Push a sprig of basil into each jar and pour a layer of olive oil on top. Close the lids.',uses:[{row:2},{row:3}],tip:'Sterilized means the jars and lids have been boiled or washed hot and are spotless inside. Follow tested canning guidance for how to do it.',original:[3]},
   {id:'process',title:'Boil the jars',text:'Stand the closed jars in a large pot, cover them with water and boil about 3 hours.',uses:[],timers:[{id:'t0',label:'About 3 hours',min:10800,max:10800}],original:[4]},
   {id:'seal',title:'Leave overnight to seal',text:'Turn off the heat and leave the jars in the water overnight. They seal as they cool.',uses:[],original:[4]}
  ],
  notes:[6,8,9]
 },
 'fb-20261130-greek-tzatziki':{
  source:'19et7r5uswm',
  description:'Thick Greek yogurt dip with grated cucumber, garlic, pepper and vinegar, served with pita.',
  equipment:[
   {id:'e-grater',name:'Box grater',basis:'implied',tip:'For grating the cucumber.'},
   {id:'e-towel',name:'Clean kitchen towel or cheesecloth',basis:'implied',tip:'For squeezing the water out of the cucumber.'},
   {id:'e-board',name:'Cutting board and knife',basis:'implied',tip:'For mincing the garlic.'},
   {id:'e-bowl',name:'Mixing bowl',basis:'implied'}
  ],
  steps:[
   {id:'grate',title:'Grate the cucumber',text:'Grate the cucumber on the large holes of the box grater.',uses:[{row:1}],original:[1]},
   {id:'squeeze',title:'Squeeze out the water',text:'Wrap the grated cucumber in the towel and squeeze hard until no more water comes out.',uses:[{row:1,words:'All, grated'}],tip:'This is what keeps the tzatziki thick. Watery cucumber makes it runny.',original:[1]},
   {id:'mince',title:'Mince the garlic',text:'Mince the garlic very finely.',uses:[{row:2}],original:[2]},
   {id:'mix',title:'Mix the tzatziki',text:'In the bowl, mix the Greek yogurt with the squeezed cucumber, the garlic, black pepper and vinegar. The recipe says no lemon and no mint.',uses:[{row:0},{row:1,words:'All, squeezed'},{row:2,words:'All, minced'},{row:3},{row:4}],original:[2]},
   {id:'serve',title:'Serve with pita',text:'Serve the tzatziki with pita bread.',uses:[{row:5}],original:[3]}
  ],
  notes:[6]
 },
 'fb-20261130-bacon-onion-jam':{
  source:'i8r9l227gh',
  description:'A sweet and savory jam of bacon, onions and tomatoes cooked down with thyme, brown sugar and bourbon.',
  equipment:[
   {id:'e-pot',name:'Large pot',basis:'stated'},
   {id:'e-board',name:'Cutting board and knife',basis:'implied',tip:'For chopping the onions and tomatoes.'},
   {id:'e-spoon',name:'Wooden spoon',basis:'implied',tip:'For stirring as the jam cooks down.'}
  ],
  steps:[
   {id:'chop',title:'Chop the onions and tomatoes',text:'Chop the onions and the tomatoes so they are ready to go in the pot.',uses:[{row:1},{row:2}],original:[2]},
   {id:'render',title:'Render the bacon',text:'Put the bacon in the large pot and cook it until its fat melts out into the pot.',uses:[{row:0}],tip:'Render means cooking slowly so the fat melts out. The recipe does not say whether to chop the bacon first; check the video.',original:[1]},
   {id:'cook',title:'Cook the onions and tomatoes',text:'Add the onions, tomatoes, spices and fresh thyme to the bacon fat. Cook, stirring often, until the onions are soft.',uses:[{row:1,words:'All, chopped'},{row:2,words:'All, chopped'},{row:7},{row:3}],tip:'The recipe does not name the spices. Check the video.',original:[2]},
   {id:'sweeten',title:'Add sugar, salt and bourbon',text:'Stir in the brown sugar, salt and bourbon.',uses:[{row:4},{row:5},{row:6}],original:[3]},
   {id:'reduce',title:'Cook down into jam',text:'Keep cooking, stirring now and then, until the mixture cooks down into a thick, sticky jam.',uses:[],tip:'It is ready when most of the liquid is gone and a spoon dragged through leaves a clear path. Stir more often near the end so the sugar does not burn.',original:[3]}
  ],
  notes:[6]
 },
 'fb-20261130-garlic-confit-tomatoes-burrata':{
  source:'11p23e1l6jt',
  description:'Grape tomatoes roasted at 450°F with oven-roasted garlic confit, topped with burrata and basil, served with crostini.',
  equipment:[
   {id:'e-oven',name:'Oven',basis:'stated'},
   {id:'e-dish',name:'Small baking dish',basis:'implied',tip:'For roasting the garlic in olive oil.'},
   {id:'e-skillet',name:'Oven-safe skillet',basis:'stated',tip:'The tomatoes and confit roast in it.'},
   {id:'e-board',name:'Cutting board and bread knife',basis:'implied',tip:'For slicing the baguette.'}
  ],
  steps:[
   {id:'peel',title:'Peel the garlic',text:'Break the garlic bulbs into cloves and peel every clove.',uses:[{row:0}],original:[1]},
   {id:'confit',title:'Roast the garlic confit',text:'Put the peeled garlic in the small baking dish. Pour in olive oil, and add salt, thyme and rosemary. Roast about 1 hour, until the garlic is soft.',uses:[{row:0,words:'All, peeled'},{row:1},{row:2},{row:3},{row:4}],timers:[{id:'t0',label:'About 1 hour',min:3600,max:3600}],tip:'The recipe gives 450°F only for the tomatoes, not for the garlic. Check the video for the confit oven setting.',original:[1]},
   {id:'preheat',title:'Heat the oven',text:'Set the oven to 450°F for the tomatoes.',uses:[],temp:{f:450,for:'oven'},original:[2]},
   {id:'roast',title:'Roast the tomatoes',text:'Put the grape tomatoes in the oven-safe skillet and spoon the garlic confit over them. Roast 15–20 minutes at 450°F.',uses:[{row:5},{row:0,words:'The confit'}],temp:{f:450,for:'oven'},timers:[{id:'t0',label:'15–20 minutes',min:900,max:1200}],original:[2]},
   {id:'top',title:'Top with burrata',text:'Set the burrata on top of the hot tomatoes. Season with black pepper and scatter on the basil leaves.',uses:[{row:6},{row:7},{row:8}],original:[3]},
   {id:'crostini',title:'Make the crostini',text:'Slice the baguette and toast the slices until crisp. Rub each slice with garlic. Serve them with the tomatoes and burrata.',uses:[{row:9},{row:0,words:'A little, for rubbing'}],tip:'The recipe does not say how to toast them. Check the video.',original:[4]}
  ],
  notes:[7]
 },
 'fb-20261130-roasted-garlic-bread':{
  source:'se5c6tgux0',
  description:'Bread rolls spread with roasted garlic mashed into butter, cream cheese, Parmesan and chives, then baked until browned.',
  equipment:[
   {id:'e-oven',name:'Oven',basis:'implied',tip:'The garlic roasts and the bread bakes. The recipe does not give an oven setting; check the video.'},
   {id:'e-board',name:'Cutting board and knife',basis:'implied'},
   {id:'e-dish',name:'Small baking dish',basis:'implied',tip:'For roasting the garlic.'},
   {id:'e-bowl',name:'Mixing bowl and fork',basis:'implied',tip:'For mashing the garlic into the spread.'},
   {id:'e-sheet',name:'Baking sheet',basis:'implied'}
  ],
  steps:[
   {id:'chop',title:'Chop the garlic',text:'Peel and chop the garlic. Put it in the small baking dish and drizzle it with oil.',uses:[{row:0},{row:1}],original:[1]},
   {id:'roast',title:'Roast the garlic',text:'Roast the garlic until it is brown.',uses:[{row:0,words:'All, chopped'}],tip:'Watch it closely near the end. Brown garlic is sweet; burnt garlic is bitter.',original:[1]},
   {id:'spread',title:'Make the spread',text:'Chop the chives. In the bowl, mash the roasted garlic, then mix in the butter, cream cheese, Parmesan and chives.',uses:[{row:0,words:'All, roasted'},{row:2},{row:3},{row:4},{row:5}],tip:'Soft butter and cream cheese mix in much more easily than cold.',original:[2]},
   {id:'fill',title:'Spread on the bread',text:'Cut the bread rolls open and spread the garlic mixture over the cut sides. Set them on the baking sheet.',uses:[{row:6}],original:[3]},
   {id:'bake',title:'Bake until browned',text:'Bake the bread until the top is browned.',uses:[],original:[3]}
  ],
  notes:[6]
 },
 'fb-20261130-steak-pan-sauce':{
  source:'2cx84x4c828',
  description:'A quick sauce of butter, cream, balsamic and raw honey made in the steak pan while the steak rests.',
  equipment:[
   {id:'e-pan',name:'The pan the steak was cooked in',basis:'stated',tip:'Do not wash it. The browned bits in the pan flavor the sauce.'}
  ],
  steps:[
   {id:'rest',title:'Rest the steak',text:'Move the cooked steak out of the pan to a plate and let it rest. Keep the pan on the stove.',uses:[],tip:'This recipe is only the sauce. Cook your steak first, in the way you like.',original:[1]},
   {id:'add',title:'Add the sauce ingredients',text:'In the same pan, add a splash of water, a pat of butter, a little heavy cream, a touch of balsamic vinegar and the raw honey.',uses:[{row:0},{row:1},{row:2},{row:3},{row:4}],tip:'Scrape the browned bits off the bottom of the pan as the water hits it.',original:[2]},
   {id:'simmer',title:'Simmer and swirl',text:'Let the sauce simmer, swirling the pan, until the butter melts and everything comes together.',uses:[],original:[3]},
   {id:'pour',title:'Pour over the steak',text:'Pour the sauce over the rested steak and serve.',uses:[],original:[3]}
  ],
  notes:[6]
 },
 'fb-20261130-crispy-sweet-potato-balls':{
  source:'123c6x8tbn',
  description:'Mashed sweet potato mixed with tapioca starch, rolled into small balls and fried crisp outside and chewy inside.',
  equipment:[
   {id:'e-masher',name:'Potato masher or fork',basis:'implied'},
   {id:'e-bowl',name:'Mixing bowl',basis:'implied'},
   {id:'e-pot',name:'Heavy pot for frying',basis:'implied',tip:'The balls are fried in oil.'},
   {id:'e-spoon',name:'Slotted spoon',basis:'implied',tip:'For lifting the balls out of the oil.'},
   {id:'e-airfryer',name:'Air fryer',basis:'stated',tip:'Only needed if you make the balls ahead and reheat them.'}
  ],
  steps:[
   {id:'cook',title:'Cook the sweet potatoes',text:'Cook the sweet potatoes until they are completely soft.',uses:[{row:0}],tip:'The recipe does not say how to cook them. Check the video.',original:[1]},
   {id:'mash',title:'Mash the sweet potatoes',text:'Scoop the cooked sweet potato into the bowl and mash it smooth.',uses:[{row:0,words:'All, cooked'}],original:[1]},
   {id:'mix',title:'Mix in the starch',text:'Mix the tapioca starch and baking powder into the mash until it forms a soft dough.',uses:[{row:1},{row:2}],original:[1]},
   {id:'shape',title:'Shape the balls',text:'Roll the dough into 3/4-inch balls.',uses:[],tip:'Keep them all the same size so they fry evenly.',original:[2]},
   {id:'heat',title:'Heat the oil',text:'Heat the frying oil in the heavy pot.',uses:[{row:3}],tip:'The recipe does not give an oil temperature. Check the video.',original:[3]},
   {id:'fry',title:'Fry until crisp',text:'Fry the balls 3–4 minutes, until crisp outside and chewy inside. Lift them out with the slotted spoon.',uses:[],timers:[{id:'t0',label:'3–4 minutes',min:180,max:240}],tip:'Fry a few at a time so they do not stick together.',original:[3]}
  ],
  notes:[4,7]
 },
 'fb-20261130-carrot-retinol-salad':{
  source:'a6rznmlvjh',
  description:'Carrot ribbons tossed with jicama, radish, herbs and cashews in a ginger-sesame dressing with chili crunch.',
  equipment:[
   {id:'e-peeler',name:'Vegetable peeler',basis:'implied',tip:'For peeling the carrots into ribbons.'},
   {id:'e-board',name:'Cutting board and knife',basis:'implied'},
   {id:'e-bowl',name:'Large salad bowl',basis:'implied'},
   {id:'e-whisk',name:'Whisk and small bowl',basis:'stated',tip:'For whisking the dressing.'},
   {id:'e-grater',name:'Fine grater',basis:'implied',tip:'For the ginger and garlic.'}
  ],
  steps:[
   {id:'ribbon',title:'Peel the carrot ribbons',text:'Peel the carrots, then keep peeling along their length to make long, thin ribbons. Put them in the salad bowl.',uses:[{row:0}],original:[1]},
   {id:'prep',title:'Cut the vegetables',text:'Chop the cilantro and slice the scallions. Peel the jicama and cut it into small, thin pieces. Slice the radish.',uses:[{row:1},{row:2},{row:3},{row:4}],original:[2]},
   {id:'toss',title:'Toss the salad',text:'Add the cilantro, scallions, jicama, radish and roasted cashews to the carrots and toss.',uses:[{row:1,words:'All, chopped'},{row:2,words:'All, sliced'},{row:3,words:'All, cut'},{row:4,words:'All, sliced'},{row:5}],original:[2]},
   {id:'aromatics',title:'Grate ginger and garlic',text:'Peel and finely grate the fresh ginger and the garlic. Squeeze the juice from the citrus.',uses:[{row:6},{row:7},{row:8}],original:[3]},
   {id:'whisk',title:'Whisk the dressing',text:'In the small bowl, whisk the ginger, garlic and citrus juice with the sesame oil, rice wine vinegar, soy sauce, maple syrup and garlic chili crunch.',uses:[{row:6,words:'All, grated'},{row:7,words:'All, grated'},{row:8,words:'All, juiced'},{row:9},{row:10},{row:11},{row:12},{row:13}],original:[3]},
   {id:'dress',title:'Dress the salad',text:'Pour the dressing over the salad and toss. Add your protein on top if you like.',uses:[{row:14}],original:[4]}
  ],
  notes:[7]
 },
 'fb-20261130-texas-roadhouse-rolls':{
  source:'1wqvizldglq',
  description:'Soft copycat Texas Roadhouse yeast rolls baked at 350°F and served with whipped cinnamon butter.',
  equipment:[
   {id:'e-bowl',name:'Large mixing bowl',basis:'implied'},
   {id:'e-measure',name:'Measuring cups',basis:'implied'},
   {id:'e-pan',name:'Baking pan or sheet',basis:'implied',tip:'For the shaped rolls.'},
   {id:'e-oven',name:'Oven',basis:'stated'},
   {id:'e-mixer',name:'Mixer or whisk',basis:'implied',tip:'For whipping the cinnamon butter.'}
  ],
  conflicts:[{text:'The video shows 2.5 cups of flour on screen. The recipe notes that is a typo; this guide uses 3.5 cups.'}],
  steps:[
   {id:'warm',title:'Warm the milk',text:'Warm the milk until it feels warm, not hot, on your wrist. Melt the butter for the dough.',uses:[{row:2},{row:4}],tip:'Hot milk can kill the yeast. Warm is enough. Keep some butter back: the cinnamon spread uses softened butter.',original:[1]},
   {id:'mix',title:'Mix the wet ingredients',text:'In the large bowl, mix the warm milk with the instant yeast, sugar, melted butter, egg and salt.',uses:[{row:2,words:'All, warmed'},{row:1},{row:3},{row:4,words:'Melted, for the dough'},{row:5},{row:6}],original:[1]},
   {id:'flour',title:'Add the flour',text:'Add the flour ({0}) and stir until a shaggy dough forms.',uses:[{row:0,share:1}],original:[1]},
   {id:'knead',title:'Knead the dough',text:'Turn the dough onto a lightly floured counter and knead it.',uses:[],tip:'The recipe does not give a kneading time. Kneaded dough feels smooth and springs back when you press it.',original:[2]},
   {id:'rise',title:'Let it rise',text:'Put the dough back in the bowl, cover it and let it rise.',uses:[],tip:'The recipe does not give a rise time. Check the video. Dough usually rises until it looks puffy and about doubled.',original:[2]},
   {id:'shape',title:'Shape the rolls',text:'Shape the risen dough into rolls. Set them on the baking pan.',uses:[],original:[2]},
   {id:'preheat',title:'Heat the oven',text:'Heat the oven to 350°F while the rolls rise again.',uses:[],temp:{f:350,for:'oven'},original:[3]},
   {id:'rise2',title:'Let the rolls rise again',text:'Cover the shaped rolls and let them rise again.',uses:[],original:[2]},
   {id:'bake',title:'Bake the rolls',text:'Bake 15–18 minutes at 350°F.',uses:[],temp:{f:350,for:'oven'},timers:[{id:'t0',label:'15–18 minutes',min:900,max:1080}],original:[3]},
   {id:'butter',title:'Whip the cinnamon butter',text:'Whip softened butter with cinnamon and vanilla extract until fluffy. Serve it with the warm rolls.',uses:[{row:4,words:'Softened, for the spread'},{row:7},{row:8}],original:[4]}
  ],
  notes:[7]
 },
 'fb-20261130-tangzhong-cinnamon-rolls':{
  source:'1aevf1qvyhf',
  description:'Cinnamon rolls made with a cooked flour-and-milk tangzhong, a muscovado-cinnamon filling and cream cheese icing.',
  equipment:[
   {id:'e-saucepan',name:'Small saucepan',basis:'implied',tip:'For cooking the tangzhong.'},
   {id:'e-bowl',name:'Large mixing bowl or stand mixer',basis:'implied',tip:'For mixing and kneading the dough.'},
   {id:'e-pin',name:'Rolling pin',basis:'implied',tip:'The recipe rolls the dough out.'},
   {id:'e-knife',name:'Sharp knife',basis:'implied',tip:'For cutting the rolls.'},
   {id:'e-pan',name:'Baking pan',basis:'implied',tip:'The rolls proof and bake in it.'},
   {id:'e-oven',name:'Oven',basis:'stated'}
  ],
  steps:[
   {id:'tangzhong',title:'Cook the tangzhong',text:'In a small saucepan, cook bread flour and milk together, stirring all the time, until it turns into a thick paste. This paste is the tangzhong.',uses:[{row:0},{row:1}],tip:'Let the tangzhong cool a little before it goes into the dough, so it does not harm the yeast.',original:[1]},
   {id:'dough',title:'Mix the dough',text:'Put the tangzhong in a large bowl with more bread flour, milk, egg, sugar, salt and instant yeast. Mix into a dough.',uses:[{row:0},{row:1},{row:2},{row:4},{row:5},{row:6}],original:[2]},
   {id:'butter',title:'Work in the butter',text:'Add soft butter a chunk at a time, mixing until each chunk disappears. Keep going until the dough is smooth.',uses:[{row:3}],original:[2]},
   {id:'proof',title:'Let the dough rise',text:'Cover the bowl and let the dough rise until it has doubled in size. If the dough is too soft to roll, chill it until firmer.',uses:[],original:[3]},
   {id:'roll',title:'Roll out the dough',text:'Roll the dough out on a floured counter into an even sheet.',uses:[],original:[4]},
   {id:'fill',title:'Spread the filling',text:'Spread soft butter over the dough, all the way to the edges. Sprinkle the dark muscovado sugar and cinnamon over it, edge to edge.',uses:[{row:3},{row:7},{row:8}],original:[4]},
   {id:'cut',title:'Roll up and cut',text:'Roll the dough up tightly into a log and cut it into 12 rolls. Set them cut-side up in the baking pan.',uses:[],original:[4]},
   {id:'preheat',title:'Heat the oven',text:'Heat the oven to 180°C (170°C fan). It warms up while the rolls rise.',uses:[],original:[5]},
   {id:'proof2',title:'Let the rolls rise',text:'Cover the pan and let the rolls rise until they look puffy.',uses:[],original:[5]},
   {id:'bake',title:'Bake the rolls',text:'Bake at 180°C (170°C fan) for 25–30 minutes.',uses:[],timers:[{id:'t0',label:'25–30 minutes',min:1500,max:1800}],original:[5]},
   {id:'icing',title:'Make the icing',text:'Beat room-temperature cream cheese with powdered sugar until smooth to make the icing.',uses:[{row:9},{row:10}],tip:'Cold cream cheese makes lumpy icing. Take it out of the fridge ahead of time.',original:[6]},
   {id:'top',title:'Ice the rolls',text:'Spread the cream cheese icing over the rolls.',uses:[],original:[6]}
  ],
  notes:[9]
 },
 'fb-20261130-brown-butter-oatmeal-cream-pies':{
  source:'dndcmuuaw3',
  description:'Brown butter banana oatmeal cookies sandwiched with vanilla buttercream.',
  equipment:[
   {id:'e-oven',name:'Oven',basis:'stated'},
   {id:'e-saucepan',name:'Light-colored saucepan',basis:'implied',tip:'For browning the butter; a light pan lets you see the color change.'},
   {id:'e-bowl',name:'Mixing bowls',basis:'implied',tip:'One for the cookie dough, one for the buttercream.'},
   {id:'e-sheet',name:'Baking sheet',basis:'implied'}
  ],
  steps:[
   {id:'preheat',title:'Heat the oven',text:'Heat the oven to 350°F.',uses:[],temp:{f:350,for:'oven'},original:[2]},
   {id:'brown',title:'Brown the butter',text:'Melt the butter in a saucepan and keep cooking it, swirling the pan, until it turns golden brown and smells nutty. Pour it into a mixing bowl.',uses:[{row:0}],tip:'Brown butter goes from brown to burnt quickly. Take it off the heat as soon as it smells nutty.',original:[1]},
   {id:'mash',title:'Mash the banana',text:'Mash the banana with a fork until mostly smooth.',uses:[{row:3}],original:[1]},
   {id:'dough',title:'Mix the cookie dough',text:'Mix the brown butter with the brown sugar. Stir in the rolled oats, mashed banana, cinnamon and vanilla bean paste to make the cookie dough.',uses:[{row:1},{row:2},{row:3},{row:4},{row:5}],original:[1]},
   {id:'shape',title:'Scoop the cookies',text:'Scoop the dough into even mounds on the baking sheet, leaving space between them.',uses:[],tip:'Keep the mounds the same size so the cookies pair up into sandwiches.',original:[1]},
   {id:'bake',title:'Bake the cookies',text:'Bake 12–13 minutes at 350°F.',uses:[],temp:{f:350,for:'oven'},timers:[{id:'t0',label:'12–13 minutes',min:720,max:780}],original:[2]},
   {id:'buttercream',title:'Make the buttercream',text:'Make the vanilla buttercream with the powdered sugar. The written recipe does not list what else goes in it; check the video.',uses:[{row:6}],original:[3]},
   {id:'sandwich',title:'Sandwich the cookies',text:'Spread buttercream on the flat side of one cookie and press a second cookie on top. Repeat with the rest.',uses:[],tip:'Let the cookies cool completely first, or the buttercream melts.',original:[3]}
  ],
  notes:[6]
 },
 'fb-20261130-pineapple-yogurt-ice-cream':{
  source:'2e0h3uc9jqg',
  description:'Frozen pineapple blended with Greek yogurt, honey and vanilla, frozen briefly and scooped like ice cream.',
  equipment:[
   {id:'e-blender',name:'Blender',basis:'stated'},
   {id:'e-container',name:'Freezer-safe container',basis:'implied',tip:'The blended mix firms up in the freezer before scooping.'},
   {id:'e-scoop',name:'Ice cream scoop or spoon',basis:'implied'}
  ],
  steps:[
   {id:'blend',title:'Blend everything',text:'Put the frozen pineapple, Greek yogurt, a little honey and a splash of vanilla in a blender. Blend until smooth.',uses:[{row:0},{row:1},{row:2},{row:3}],tip:'If the blender stalls, stop and push the fruit down with a spatula, then blend again.',original:[1]},
   {id:'freeze',title:'Freeze briefly',text:'Spread it in a freezer-safe container and freeze briefly, until firm enough to scoop.',uses:[],original:[2]},
   {id:'scoop',title:'Scoop and serve',text:'Scoop into bowls and serve.',uses:[],original:[2]}
  ],
  notes:[5]
 },
 'fb-20261130-double-decker-oreo-cheesecake':{
  source:'1ov67663nhf',
  description:'Two Oreo cheesecakes on Oreo crumb crusts, baked in a water bath and stacked with chocolate ganache between them.',
  equipment:[
   {id:'e-oven',name:'Oven',basis:'stated'},
   {id:'e-pans',name:'Two cake pans',basis:'implied',tip:'The recipe makes two crusts. Check the video for the pan size.'},
   {id:'e-roasting',name:'Large roasting pan',basis:'implied',tip:'The cheesecakes bake standing in a water bath inside it.'},
   {id:'e-bowl',name:'Large mixing bowl',basis:'implied'},
   {id:'e-mixer',name:'Mixer',basis:'implied',tip:'For beating the sugar, crème and cream cheese smooth.'},
   {id:'e-bag',name:'Zip-top bag and rolling pin',basis:'implied',tip:'For crushing the cookies.'}
  ],
  steps:[
   {id:'soften',title:'Soften the cream cheese',text:'Soften the cream cheese ({0}): set the sealed packs in a bowl of warm water.',uses:[{row:2,share:1}],original:[1]},
   {id:'preheat',title:'Heat the oven',text:'Heat the oven to 315°F.',uses:[],temp:{f:315,for:'oven'},original:[5]},
   {id:'creme',title:'Separate the crème',text:'Twist apart {0} Oreo cookies. Scrape the crème filling into a large mixing bowl and save it; it goes into the filling.',uses:[{row:0,amount:40,unit:'each'}],original:[2]},
   {id:'crust',title:'Make two crusts',text:'Crush the scraped cookie halves into fine crumbs. Melt the butter and mix it into the crumbs. Press half of the crumbs into the bottom of each pan.',uses:[{row:1}],original:[2]},
   {id:'cream',title:'Cream sugar and crème',text:'Beat the sugar with the saved Oreo crème until smooth.',uses:[{row:3}],original:[3]},
   {id:'cheese',title:'Beat in the cream cheese',text:'Unwrap the softened cream cheese, add it and beat until smooth.',uses:[{row:2,words:'All, softened'}],original:[3]},
   {id:'eggs',title:'Add the eggs',text:'Add the eggs one at a time, mixing after each one.',uses:[{row:7}],original:[3]},
   {id:'finish',title:'Mix in the rest',text:'Mix in the vanilla, the sour cream and the heavy cream.',uses:[{row:4},{row:5},{row:6}],tip:'Keep some heavy cream back. The ganache at the end uses it too.',original:[3]},
   {id:'fold',title:'Fold in crushed cookies',text:'Crush the rest of the Oreo cookies and fold them gently into the filling.',uses:[{row:0,words:'The rest, crushed'}],original:[4]},
   {id:'divide',title:'Fill the crusts',text:'Divide the filling between the two crusts and smooth the tops.',uses:[],original:[4]},
   {id:'bath',title:'Set up the water bath',text:'Set both pans in the large roasting pan. Pour hot water into the roasting pan around them.',uses:[],tip:'If your pans have removable bottoms, wrap the outsides in foil first so water cannot seep in.',original:[5]},
   {id:'bake',title:'Bake the cheesecakes',text:'Bake at 315°F in the water bath for 30–40 minutes.',uses:[],temp:{f:315,for:'oven'},timers:[{id:'t0',label:'30–40 minutes',min:1800,max:2400}],tip:'The water bath bakes the cheesecake gently, so it is less likely to crack.',original:[5]},
   {id:'ganache',title:'Make the ganache',text:'Heat the heavy cream until hot and pour it over the chocolate chips in a bowl. Let it sit, then stir until smooth.',uses:[{row:6},{row:8}],original:[6]},
   {id:'stack',title:'Stack the layers',text:'Spread ganache over one cheesecake layer and set the second layer on top.',uses:[],tip:'Let the cheesecakes cool and set before stacking. The recipe does not say for how long; check the video.',original:[6]}
  ],
  notes:[9,10]
 },
 'fb-20261130-seven-layer-devils-food-cake':{
  source:'1iu51tczk4j',
  description:'Seven layers of devil’s food cake soaked in ginger-vermouth syrup, stacked with chocolate frosting and glazed.',
  equipment:[
   {id:'e-oven',name:'Oven',basis:'stated'},
   {id:'e-pans',name:'9-inch cake pans',basis:'stated'},
   {id:'e-saucepans',name:'Saucepans',basis:'implied',tip:'For scalding the milk, the syrup and the glaze.'},
   {id:'e-sieve',name:'Fine sieve',basis:'implied',tip:'For straining the frosting and sifting the dry ingredients.'},
   {id:'e-bowls',name:'Large mixing bowls',basis:'implied'},
   {id:'e-acetate',name:'Acetate strip',basis:'stated',tip:'Wraps around the stacked cake to keep the layers straight while it chills.'},
   {id:'e-thermometer',name:'Thermometer',basis:'implied',tip:'The glaze is heated to a stated temperature.'},
   {id:'e-grater',name:'Grater',basis:'implied',tip:'For the grated chocolate on top.'}
  ],
  steps:[
   {id:'bloom',title:'Bloom the gelatin',text:'The day before, bloom the gelatin for the frosting.',uses:[{row:4}],tip:'Blooming means letting gelatin soak in a little cold liquid until it swells, so it melts smoothly later. The video shows how.',original:[1]},
   {id:'scald',title:'Scald the milk',text:'Heat the whole milk until it steams and small bubbles form at the edge. Do not let it boil.',uses:[{row:2}],original:[1]},
   {id:'melt',title:'Make the frosting',text:'Melt the three chocolates with the butter, the scalded milk, the heavy cream and the bloomed gelatin, stirring until smooth.',uses:[{row:0},{row:1},{row:2,words:'Scalded'},{row:3},{row:4,words:'Bloomed'}],tip:'Keep some chocolate, heavy cream and gelatin back. The glaze and topping use them too.',original:[1]},
   {id:'chill-frosting',title:'Strain and chill overnight',text:'Strain the frosting through a fine sieve into a container. Cover and chill it overnight.',uses:[],original:[1]},
   {id:'preheat',title:'Heat the oven',text:'Heat the oven. The written recipe does not state the temperature; check the video.',uses:[],original:[3]},
   {id:'sift',title:'Sift the dry ingredients',text:'Sift the flour, brown cocoa powder, black cocoa powder, baking soda, baking powder and sugar into a large bowl.',uses:[{row:5},{row:6},{row:7},{row:8},{row:9},{row:10}],tip:'Salt is on the ingredient list, but the written method does not say where it goes. Check the video.',original:[2]},
   {id:'wet',title:'Fold in the wet ingredients',text:'Fold in the buttermilk, oil and eggs until just combined.',uses:[{row:11},{row:12},{row:13}],original:[2]},
   {id:'coffee',title:'Finish with coffee',text:'Dissolve the instant coffee in boiling water and stir it into the batter.',uses:[{row:14}],original:[2]},
   {id:'bake',title:'Bake the layers',text:'Pour the batter into the 9-inch pans and bake the layers about 20 minutes.',uses:[],timers:[{id:'t0',label:'About 20 minutes',min:1200,max:1200}],tip:'If you have fewer pans than layers, bake in batches.',original:[3]},
   {id:'unmold',title:'Rest and unmold',text:'Let the layers rest in their pans, then turn them out.',uses:[],original:[3]},
   {id:'syrup',title:'Make the soaking syrup',text:'Slice the fresh ginger. Heat it with sugar and the dry vermouth until the sugar dissolves, to make a syrup.',uses:[{row:15},{row:10},{row:16}],original:[4]},
   {id:'soak',title:'Score and soak the layers',text:'Score the top of each layer lightly with a knife, then spoon or brush the syrup over it so it soaks in.',uses:[],original:[4]},
   {id:'stack',title:'Stack the 7 layers',text:'Stack the 7 layers with frosting between them, with a strip of acetate wrapped around the outside to hold the stack straight.',uses:[],original:[5]},
   {id:'chill',title:'Chill the cake',text:'Chill the stacked cake.',uses:[],original:[5]},
   {id:'glaze',title:'Heat the glaze',text:'Heat heavy cream, water, gelatin, sugar and cocoa powder together to about 110°F.',uses:[{row:3},{row:4},{row:10}],tip:'Check with a thermometer. The written recipe says only "cocoa" here, not which of the two; check the video.',original:[6]},
   {id:'pour',title:'Glaze the cake',text:'Pour the glaze over the chilled cake.',uses:[],original:[6]},
   {id:'grate',title:'Top with grated chocolate',text:'Grate chocolate over the top to finish.',uses:[{row:0}],original:[6]}
  ],
  notes:[9]
 },
 'fb-20261130-whipped-vanilla-ganache':{
  source:'2bfnqky5sd1',
  description:'A white chocolate ganache infused with vanilla, chilled, then whipped and piped.',
  equipment:[
   {id:'e-board',name:'Cutting board and knife',basis:'implied',tip:'For chopping the chocolate and splitting the vanilla pod.'},
   {id:'e-saucepan',name:'Small saucepan',basis:'implied',tip:'For heating the cream.'},
   {id:'e-bowl',name:'Heatproof bowl',basis:'implied',tip:'The hot cream is poured over the chocolate in it.'},
   {id:'e-mixer',name:'Whisk or electric mixer',basis:'implied',tip:'For whipping the chilled ganache.'},
   {id:'e-bag',name:'Piping bag',basis:'implied',tip:'The recipe pipes the finished ganache.'}
  ],
  steps:[
   {id:'chop',title:'Chop the white chocolate',text:'Chop the white chocolate finely and put it in a heatproof bowl.',uses:[{row:1}],original:[2]},
   {id:'scrape',title:'Scrape the vanilla pod',text:'Split the vanilla pod ({0}) lengthwise and scrape out the seeds with the back of the knife.',uses:[{row:2,share:1}],original:[1]},
   {id:'infuse',title:'Infuse the cream',text:'Heat {0} of the heavy cream with the vanilla seeds and pod. Take it off the heat and let it infuse 10–15 minutes.',uses:[{row:0,words:'200 ml'},{row:2,words:'Seeds and pod'}],timers:[{id:'t0',label:'10–15 minutes',min:600,max:900}],tip:'200 ml is the one cream amount the recipe states, so it stays the same when you change servings. Infuse means letting the vanilla flavor soak into the warm cream.',original:[1]},
   {id:'pour',title:'Pour over the chocolate',text:'Lift out the vanilla pod. Heat the cream again, then pour it over the chopped white chocolate.',uses:[{row:1,words:'All, chopped'}],original:[2]},
   {id:'stir',title:'Rest, then stir smooth',text:'Let it rest without stirring, then stir until smooth.',uses:[],original:[2]},
   {id:'add',title:'Add vanilla and cold cream',text:'Stir in the vanilla extract and the rest of the heavy cream, cold.',uses:[{row:3},{row:0,words:'The rest, cold'}],original:[3]},
   {id:'chill',title:'Chill the ganache',text:'Cover and chill at least 4 hours.',uses:[],timers:[{id:'t0',label:'4 hours',min:14400,max:14400}],original:[4]},
   {id:'whip',title:'Whip to soft peaks',text:'Whip the cold ganache to soft-medium peaks.',uses:[],tip:'Stop when the peaks hold their shape but the tips bend over. Whipped too far, it turns grainy.',original:[4]},
   {id:'pipe',title:'Pipe the ganache',text:'Spoon the whipped ganache into a piping bag and pipe.',uses:[],original:[4]}
  ],
  notes:[7,8]
 },
 'fb-20261130-disney-dole-whip':{
  source:'18ama65ca8v',
  description:'A copycat Disney Dole Whip of frozen pineapple, vanilla ice cream and pineapple juice, blended and piped into a glass.',
  equipment:[
   {id:'e-blender',name:'Blender',basis:'stated'},
   {id:'e-bag',name:'Piping bag',basis:'implied',tip:'The recipe pipes the Dole Whip into the glass.'},
   {id:'e-glass',name:'Serving glass',basis:'stated'}
  ],
  steps:[
   {id:'blend',title:'Blend until smooth',text:'Put the frozen pineapple chunks, vanilla ice cream and pineapple juice in a blender. Blend until smooth and thick.',uses:[{row:0},{row:1},{row:2}],tip:'Add the juice a little at a time. Too much makes it runny instead of thick enough to pipe.',original:[1]},
   {id:'pipe',title:'Pipe into a glass',text:'Spoon it into a piping bag and pipe it into a glass.',uses:[],original:[2]}
  ],
  notes:[5]
 },
 'fb-20261130-smores-cookie-dough-bars':{
  source:'1zeb7yzuy94',
  description:'Chocolate chip and digestive cookie dough bars layered with milk chocolate and marshmallow fluff, baked in an 8x8-inch tin.',
  equipment:[
   {id:'e-oven',name:'Oven',basis:'stated'},
   {id:'e-tin',name:'8x8-inch tin',basis:'stated'},
   {id:'e-whisk',name:'Whisk or electric mixer',basis:'stated'},
   {id:'e-bowl',name:'Large mixing bowl',basis:'implied'}
  ],
  steps:[
   {id:'preheat',title:'Heat the oven',text:'Heat the oven to 150°C fan (about 325°F).',uses:[],temp:{f:325,for:'oven'},tip:'Lining the tin with baking paper makes the bars easy to lift out.',original:[4]},
   {id:'cream',title:'Whisk butter and sugars',text:'Whisk {0} softened butter, {1} light brown sugar and {2} granulated sugar together until light and fluffy.',uses:[{row:0,share:1},{row:1,share:1},{row:2,share:1}],original:[1]},
   {id:'dough',title:'Finish the cookie dough',text:'Mix in the flour and egg to finish the cookie dough. They are not on the ingredient list; their amounts are in the video.',uses:[],original:[1]},
   {id:'break',title:'Break the digestives',text:'Break the digestive biscuits into pieces.',uses:[{row:4}],original:[2]},
   {id:'fold',title:'Fold in chips and biscuits',text:'Fold the chocolate chips and broken digestives into the dough.',uses:[{row:3},{row:4,words:'Broken'}],original:[2]},
   {id:'layer',title:'Layer the bars',text:'Layer the cookie dough, the milk chocolate bars and the marshmallow fluff in the 8x8-inch tin.',uses:[{row:5},{row:6}],tip:'The video shows how much dough goes in each layer.',original:[3]},
   {id:'bake',title:'Bake the bars',text:'Bake 35–45 minutes at 150°C fan (about 325°F).',uses:[],temp:{f:325,for:'oven'},timers:[{id:'t0',label:'35–45 minutes',min:2100,max:2700}],tip:'Let the bars cool in the tin before cutting so the layers set.',original:[4]}
  ],
  notes:[7,8]
 },
 'fb-20261130-grinchmas-rice-krispies':{
  source:'fgozcp2f34',
  description:'Neon green Rice Krispies treats shaped into hearts and decorated with red heart sprinkles.',
  equipment:[
   {id:'e-microwave',name:'Microwave',basis:'stated'},
   {id:'e-bowl',name:'Large microwave-safe bowl',basis:'implied',tip:'The marshmallows and butter melt in it.'},
   {id:'e-spatula',name:'Spatula',basis:'implied',tip:'For stirring and folding.'}
  ],
  steps:[
   {id:'melt',title:'Melt marshmallows and butter',text:'Put the mini marshmallows and butter in a large microwave-safe bowl. Microwave in 30-second bursts, stirring between each, until melted.',uses:[{row:0},{row:2}],timers:[{id:'t0',label:'30 seconds',min:30,max:30}],original:[1]},
   {id:'color',title:'Stir in vanilla and green',text:'Stir in the vanilla and the neon green gel food coloring until the color is even.',uses:[{row:3},{row:4}],original:[2]},
   {id:'fold',title:'Fold in the cereal',text:'Fold in the Rice Krispies cereal until it is all coated.',uses:[{row:1}],original:[3]},
   {id:'shape',title:'Shape into hearts',text:'Shape the mixture into hearts.',uses:[],tip:'Greased hands or a greased heart cookie cutter keep the mixture from sticking.',original:[3]},
   {id:'decorate',title:'Add the sprinkles',text:'Decorate the hearts with the red heart sprinkles.',uses:[{row:5}],tip:'Press the sprinkles on before the treats set, so they stick.',original:[4]}
  ],
  notes:[7]
 },
 'fb-20261130-maple-honey-marshmallows':{
  source:'2cy8l78p7ul',
  description:'Homemade marshmallows whipped from gelatin and a maple syrup and honey syrup, set and cut.',
  equipment:[
   {id:'e-mixer',name:'Stand mixer',basis:'stated'},
   {id:'e-saucepan',name:'Saucepan',basis:'implied',tip:'For cooking the maple syrup and honey.'},
   {id:'e-thermometer',name:'Candy thermometer',basis:'implied',tip:'The syrup is cooked to a stated temperature.'},
   {id:'e-tray',name:'Tray',basis:'stated'},
   {id:'e-knife',name:'Knife',basis:'implied',tip:'For cutting the set marshmallow.'}
  ],
  steps:[
   {id:'bloom',title:'Bloom the gelatin',text:'Sprinkle the gelatin over water in the stand mixer bowl and let it sit to bloom.',uses:[{row:0},{row:5}],tip:'Blooming means letting gelatin soak until it swells, so it melts smoothly when the hot syrup goes in.',original:[1]},
   {id:'tray',title:'Dust the tray',text:'Dust a tray with tapioca starch now, so it is ready when the marshmallow is whipped.',uses:[{row:4}],original:[4]},
   {id:'syrup',title:'Cook the syrup',text:'Cook the maple syrup and honey in a saucepan until it reaches 240°F on a candy thermometer.',uses:[{row:1},{row:2}],tip:'Hot sugar syrup burns badly. Keep children and pets away from the stove.',original:[2]},
   {id:'whip',title:'Whip until thick',text:'With the mixer running, pour the hot syrup into the gelatin. Whip until thick, adding the vanilla.',uses:[{row:3}],tip:'Pour the syrup down the side of the bowl so it does not splash off the whisk.',original:[3]},
   {id:'spread',title:'Spread on the tray',text:'Spread the marshmallow over the starch-dusted tray.',uses:[],original:[4]},
   {id:'set',title:'Let it set',text:'Let it set 4 hours at room temperature.',uses:[],timers:[{id:'t0',label:'4 hours',min:14400,max:14400}],original:[4]},
   {id:'cut',title:'Cut the marshmallows',text:'Cut the set marshmallow into pieces.',uses:[{row:4}],tip:'Dust the knife and the cut sides with more tapioca starch so they do not stick.',original:[4]}
  ],
  notes:[7]
 },
 'fb-20261130-maple-olive-oil-caramel':{
  source:'2b9caayvcrs',
  description:'A no-cook caramel-style sauce of maple syrup, olive oil and salt, poured over vanilla ice cream.',
  equipment:[
   {id:'e-whisk',name:'Whisk',basis:'stated'},
   {id:'e-bowl',name:'Small bowl',basis:'implied',tip:'For whisking the sauce.'}
  ],
  steps:[
   {id:'whisk',title:'Whisk the caramel',text:'Whisk the maple syrup, extra-virgin olive oil and salt together in a small bowl until blended.',uses:[{row:0},{row:1},{row:2}],original:[1]},
   {id:'pour',title:'Pour over ice cream',text:'Scoop the vanilla ice cream into bowls and pour the caramel over it.',uses:[{row:3}],original:[2]}
  ],
  notes:[5]
 },
 'fb-20261130-collagen-macadamia-bars':{
  source:'17jcb8mhx5l',
  description:'No-bake bars of macadamias, dried blueberries, bone broth protein and coconut butter, pressed and chilled.',
  equipment:[
   {id:'e-board',name:'Cutting board and knife',basis:'implied',tip:'For chopping the nuts and cutting the bars.'},
   {id:'e-bowl',name:'Mixing bowl',basis:'stated'},
   {id:'e-dish',name:'Glass dish',basis:'stated'}
  ],
  steps:[
   {id:'chop',title:'Chop the macadamias',text:'Chop the macadamia nuts.',uses:[{row:0}],original:[1]},
   {id:'mix',title:'Mix everything',text:'Put the chopped macadamias, dried blueberries, vanilla bone broth protein powder, coconut butter, sea salt, honey, vanilla extract and water in a bowl. Mix well.',uses:[{row:0,words:'Chopped'},{row:1},{row:2},{row:3},{row:4},{row:5},{row:6},{row:7}],tip:'Coconut butter mixes in more easily when it is soft.',original:[2]},
   {id:'press',title:'Press into the dish',text:'Press the mixture firmly into a glass dish in an even layer.',uses:[],original:[3]},
   {id:'chill',title:'Chill until firm',text:'Chill 1–2 hours.',uses:[],timers:[{id:'t0',label:'1–2 hours',min:3600,max:7200}],original:[3]},
   {id:'cut',title:'Cut into bars',text:'Cut into bars.',uses:[],original:[4]}
  ],
  notes:[7,8]
 },
 'fb-20261130-peach-cobbler-margarita':{
  source:'17nihll2esp',
  description:'A peach margarita with tequila, Cointreau and lemon, served in a glass rimmed with brown sugar and cinnamon.',
  equipment:[
   {id:'e-shaker',name:'Cocktail shaker',basis:'stated'},
   {id:'e-muddler',name:'Muddler',basis:'implied',tip:'For crushing the peach in the shaker. The handle end of a wooden spoon works too.'},
   {id:'e-glass',name:'Cocktail glass',basis:'implied',tip:'The rim gets the sugar coating.'},
   {id:'e-plate',name:'Small plate',basis:'implied',tip:'For the brown sugar and cinnamon you dip the rim into.'},
   {id:'e-brush',name:'Pastry brush or clean fingertip',basis:'implied',tip:'For brushing agave on the rim.'},
   {id:'e-board',name:'Cutting board and knife',basis:'implied',tip:'For cutting the peach and lemon.'}
  ],
  steps:[
   {id:'rim-mix',title:'Mix the rim sugar',text:'On a small plate, mix brown sugar with some cinnamon.',uses:[{row:7},{row:5}],tip:'Save some cinnamon. It is dusted into the drink later.',original:[1]},
   {id:'rim',title:'Rim the glass',text:'Brush agave syrup around the rim of the glass. Dip the rim into the brown sugar and cinnamon so it sticks.',uses:[{row:4}],original:[1]},
   {id:'cut',title:'Cut the peach and lemon',text:'Cut the fresh peach into pieces, leaving out the pit. Cut the lemon in half.',uses:[{row:0},{row:3}],original:[2,3]},
   {id:'muddle',title:'Muddle the peach',text:'Put the peach pieces in the cocktail shaker with agave syrup. Muddle them (press and crush) until the peach breaks down and turns juicy.',uses:[{row:0},{row:4}],original:[2]},
   {id:'add',title:'Add the spirits and lemon',text:'Add Cointreau and the tequila (añejo or reposado) to the shaker. Squeeze in the lemon juice. Dust the top with nutmeg and cinnamon.',uses:[{row:2},{row:1},{row:3},{row:6},{row:5}],original:[3]},
   {id:'shake',title:'Shake and serve',text:'Fill the shaker with ice, close it tightly and shake hard. Pour into the rimmed glass and serve.',uses:[],tip:'Shake until the outside of the shaker feels very cold.',original:[4]}
  ]
 },
 'fb-20261130-strawberry-henny-drop':{
  source:'1eggvtrrz51',
  description:'Hennessy, strawberry schnapps and amaretto shaken with muddled strawberries, lemon and bitters, poured over ice.',
  equipment:[
   {id:'e-shaker',name:'Cocktail shaker',basis:'implied',tip:'The recipe says to shake with ice.'},
   {id:'e-muddler',name:'Muddler',basis:'implied',tip:'For crushing the strawberries. The handle end of a wooden spoon works too.'},
   {id:'e-glass',name:'Glass',basis:'implied',tip:'The drink is poured over fresh ice.'},
   {id:'e-board',name:'Cutting board and knife',basis:'implied',tip:'For the strawberries and lemon.'}
  ],
  steps:[
   {id:'prep',title:'Prep the fruit',text:'Cut the green tops off the fresh strawberries. Set a few aside for the top of the drink. Cut the lemon, and keep a piece for the top too.',uses:[{row:3},{row:4}],original:[1,3]},
   {id:'muddle',title:'Muddle the strawberries',text:'Put strawberries and amaretto in the cocktail shaker. Muddle (press and crush) the strawberries into the amaretto.',uses:[{row:3},{row:2}],original:[1]},
   {id:'add',title:'Add the spirits',text:'Add Hennessy VS cognac and strawberry schnapps. Squeeze in lemon juice and add a few dashes of bitters.',uses:[{row:0},{row:1},{row:4},{row:5}],original:[2]},
   {id:'shake',title:'Shake with ice',text:'Fill the shaker with ice, close it tightly and shake hard.',uses:[],original:[3]},
   {id:'serve',title:'Pour and garnish',text:'Fill the glass with fresh ice and pour the drink over it. Top with the strawberries and lemon you set aside.',uses:[{row:3},{row:4}],original:[3]}
  ]
 },
 'fb-20261130-smoked-old-fashioned':{
  source:'1x1oo8azigg',
  description:'Buffalo Trace bourbon stirred over ice with a muddled sugar cube, orange slice and Angostura bitters, finished with smoke.',
  equipment:[
   {id:'e-glass',name:'Rocks glass',basis:'implied',tip:'The drink is built and stirred in the glass.'},
   {id:'e-muddler',name:'Muddler',basis:'implied',tip:'For crushing the sugar cube with the orange.'},
   {id:'e-spoon',name:'Bar spoon or long spoon',basis:'implied',tip:'For stirring.'},
   {id:'e-board',name:'Cutting board and knife',basis:'implied',tip:'For slicing the orange.'},
   {id:'e-smoker',name:'Cocktail smoker',basis:'implied',tip:'The recipe says to finish with smoke but does not name the tool or the wood. Check the video.'}
  ],
  steps:[
   {id:'slice',title:'Slice the orange',text:'Cut a slice from the orange.',uses:[{row:1}],original:[1]},
   {id:'muddle',title:'Muddle sugar and orange',text:'Put a sugar cube, the orange slice and Angostura bitters in the glass. Muddle them (press and crush) until the sugar breaks down.',uses:[{row:0},{row:1},{row:2}],original:[1]},
   {id:'stir',title:'Add ice and bourbon',text:'Add ice and Buffalo Trace bourbon. Stir briefly.',uses:[{row:4},{row:3}],original:[2]},
   {id:'smoke',title:'Finish with smoke',text:'Finish the drink with smoke.',uses:[],tip:'The recipe does not say how long to smoke it. Check the video.',original:[3]}
  ]
 },
 'fb-20261130-18th-century-hot-chocolate':{
  source:'240deknyyyq',
  description:'Old-style hot chocolate from Tasting History: cocoa nibs ground with sugar, cinnamon and cardamom, whisked into hot milk.',
  equipment:[
   {id:'e-grinder',name:'Spice grinder or mortar and pestle',basis:'implied',tip:'For grinding the cocoa nibs with the sugar and spices.'},
   {id:'e-pan',name:'Saucepan',basis:'implied',tip:'For heating the milk.'},
   {id:'e-whisk',name:'Whisk',basis:'stated'}
  ],
  notes:[5],
  steps:[
   {id:'grind',title:'Grind the chocolate mix',text:'Grind cocoa nibs together with sugar, cinnamon and cardamom.',uses:[{row:0},{row:1},{row:2},{row:3}],original:[1]},
   {id:'heat',title:'Heat and whisk',text:'Put the ground mix and milk in the saucepan. Heat it, whisking, until it is hot and frothy.',uses:[{row:4}],tip:'Watch the pan. Milk can boil over quickly once it gets hot.',original:[2]}
  ]
 },
 'fb-20261130-chef-greg-strawberry-milk':{
  source:'1mdwexb2pgd',
  description:'Ripe strawberries macerated in sugar, blended with strawberry powder, vanilla and half-and-half, then chilled.',
  equipment:[
   {id:'e-board',name:'Cutting board and knife',basis:'implied',tip:'For slicing the strawberries.'},
   {id:'e-bowl',name:'Mixing bowl',basis:'implied',tip:'The strawberries sit in sugar here for about an hour.'},
   {id:'e-blender',name:'Blender',basis:'stated'},
   {id:'e-jug',name:'Pitcher or jars',basis:'implied',tip:'The recipe makes about 2 quarts to chill.'}
  ],
  variations:[
   {id:'sweet',label:'Sweetener',options:[
    {id:'sugar',label:'Superfine sugar'},
    {id:'honey',label:'Honey or maple',overrides:{hideRows:[1],steps:{
     macerate:{text:'In a bowl, toss the sliced strawberries with honey or maple in place of the sugar. Let them sit about 1 hour, until soft and juicy.',uses:[{row:0}],tip:'The recipe offers honey or maple as a swap for the sugar but gives no amount. Check the video.'}
    }}}
   ]},
   {id:'serve',label:'Milk or shake',options:[
    {id:'milk',label:'Strawberry milk'},
    {id:'shake',label:'Shake with ice cream',overrides:{steps:{
     chill:{text:'Add the rest of the half-and-half and chill. For a shake, the recipe says to use ice cream.',tip:'The recipe does not say how much ice cream, or whether it replaces the half-and-half. Check the video.'}
    }}}
   ]}
  ],
  notes:[6],
  steps:[
   {id:'slice',title:'Slice the strawberries',text:'Cut the green tops off the ripe strawberries and slice them.',uses:[{row:0}],original:[1]},
   {id:'macerate',title:'Macerate the strawberries',text:'In a bowl, toss the sliced strawberries with superfine sugar. Let them sit about 1 hour, until soft and juicy.',uses:[{row:0},{row:1}],timers:[{id:'t0',label:'1 hour',min:3600,max:3600}],tip:'Macerate means letting fruit sit in sugar so it softens and gives up its juice.',original:[1]},
   {id:'blend',title:'Blend the base',text:'Put the strawberries and their juice in the blender with freeze-dried strawberry powder, vanilla bean paste and half of the half-and-half. Blend about 30 seconds.',uses:[{row:0},{row:2},{row:3},{row:4,words:'Half of it'}],timers:[{id:'t0',label:'30 seconds',min:30,max:30}],original:[2]},
   {id:'chill',title:'Add the rest and chill',text:'Add the rest of the half-and-half and chill.',uses:[{row:4,words:'The rest'}],original:[3]}
  ]
 },
 'fb-20261130-kwok-hot-chocolate':{
  source:'5076jidanb',
  description:'Chopped dark chocolate melted and whisked into hot milk, topped with whipped cream and chocolate shavings.',
  equipment:[
   {id:'e-board',name:'Cutting board and knife',basis:'implied',tip:'For chopping the chocolate.'},
   {id:'e-pan',name:'Saucepan',basis:'implied',tip:'For melting the chocolate and heating the milk.'},
   {id:'e-whisk',name:'Whisk',basis:'stated'},
   {id:'e-mug',name:'Mug',basis:'implied'}
  ],
  notes:[6],
  steps:[
   {id:'chop',title:'Chop the chocolate',text:'Chop the dark chocolate into small pieces.',uses:[{row:0}],tip:'Small, even pieces melt evenly.',original:[1]},
   {id:'melt',title:'Melt the chocolate',text:'Melt the chopped chocolate in the saucepan, stirring, until smooth.',uses:[{row:0}],tip:'Keep the heat low. Chocolate scorches easily.',original:[1]},
   {id:'milk',title:'Whisk in the milk',text:'Whisk in milk. Keep whisking over the heat until it is hot.',uses:[{row:1}],original:[2]},
   {id:'top',title:'Top and serve',text:'Pour into a mug. Top with whipped cream and chocolate shavings.',uses:[{row:2},{row:3}],original:[3]}
  ]
 },
 'fb-20261130-pb-52-shot':{
  source:'1b3d1b7pwb0',
  description:'A layered shot: Kahlua first, then Irish cream, then peanut butter whiskey floated on top.',
  equipment:[
   {id:'e-shot',name:'Shot glass',basis:'stated'},
   {id:'e-spoon',name:'Small spoon',basis:'implied',tip:'Pouring over the back of a spoon helps each layer float.'}
  ],
  steps:[
   {id:'pour',title:'Pour the Kahlua',text:'Pour Kahlua into a shot glass.',uses:[{row:0}],original:[1]},
   {id:'float-cream',title:'Float the Irish cream',text:'Gently float Irish cream on top of the Kahlua.',uses:[{row:1}],tip:'Hold a spoon upside down just above the Kahlua and pour slowly over the back of it, so the cream spreads on top instead of mixing in.',original:[2]},
   {id:'float-whiskey',title:'Float the whiskey',text:'Float peanut butter whiskey on top last, pouring the same gentle way.',uses:[{row:2}],original:[3]}
  ]
 },
 'fb-20261130-diy-margarita-mix':{
  source:'18xdedfanuy',
  description:'A bottled margarita mix: half cooled simple syrup, half fresh lime and lemon juice, mixed with tequila to serve.',
  equipment:[
   {id:'e-pan',name:'Saucepan',basis:'implied',tip:'For boiling the sugar and water into syrup.'},
   {id:'e-board',name:'Cutting board and knife',basis:'implied',tip:'For halving the limes and lemons.'},
   {id:'e-juicer',name:'Citrus juicer',basis:'implied',tip:'Optional. Squeezing by hand works too.'},
   {id:'e-bottle',name:'Bottle with a cap',basis:'stated',tip:'The mix is shaken in the bottle.'},
   {id:'e-funnel',name:'Funnel',basis:'implied',tip:'Helps pour syrup and juice into the bottle without spills.'}
  ],
  notes:[6],
  steps:[
   {id:'syrup',title:'Make the simple syrup',text:'Put {0} sugar and water in the saucepan. Bring it to a boil, stirring until the sugar dissolves.',uses:[{row:0,share:1},{row:1}],tip:'Simple syrup is sugar dissolved in water. The recipe does not say how much water. Check the video.',original:[1]},
   {id:'cool',title:'Cool the syrup',text:'Take the syrup off the heat and let it cool completely.',uses:[],original:[1]},
   {id:'juice',title:'Juice the limes and lemons',text:'Halve the limes and lemons and squeeze out the juice. Keep the lime juice and lemon juice separate so you can pour equal parts.',uses:[{row:2},{row:3}],original:[2]},
   {id:'fill',title:'Fill the bottle',text:'Fill the bottle halfway with the cooled syrup. Fill the rest of the bottle with equal parts lime juice and lemon juice.',uses:[{row:2},{row:3}],original:[2]},
   {id:'shake',title:'Shake the mix',text:'Cap the bottle and shake to mix.',uses:[],original:[3]},
   {id:'serve',title:'Mix with tequila',text:'To serve, mix the margarita mix with tequila.',uses:[{row:4}],tip:'The recipe does not give how much mix to use per drink. Check the video.',original:[3]}
  ]
 },
 'fb-20261130-ginger-turmeric-shot':{
  source:'1wqmnxjonqp',
  description:'Ginger and turmeric simmered with black pepper and cayenne, kept in jars and finished with lemon, olive oil and honey.',
  equipment:[
   {id:'e-grater',name:'Grater',basis:'implied',tip:'The ginger and turmeric go in grated.'},
   {id:'e-pan',name:'Saucepan',basis:'implied',tip:'For simmering.'},
   {id:'e-jars',name:'Small jars with lids',basis:'stated'}
  ],
  notes:[6,7],
  steps:[
   {id:'grate',title:'Grate ginger and turmeric',text:'Grate the fresh ginger and the fresh turmeric.',uses:[{row:0},{row:1}],tip:'Fresh turmeric stains hands, boards and counters yellow. Gloves help.',original:[1]},
   {id:'simmer',title:'Simmer for 20 minutes',text:'Put the grated ginger and turmeric in the saucepan with water, black pepper and cayenne. Bring to a simmer and cook 20 minutes.',uses:[{row:0},{row:1},{row:2},{row:3},{row:4}],timers:[{id:'t0',label:'20 minutes',min:1200,max:1200}],original:[1]},
   {id:'store',title:'Store in small jars',text:'Pour the liquid into small jars and close them.',uses:[],tip:'The recipe adds the last ingredients to the shot cold, so keep the jars in the fridge.',original:[2]},
   {id:'finish',title:'Finish each shot',text:'Right before drinking, add lemon, olive oil and raw honey to the cold shot.',uses:[{row:5},{row:6},{row:7}],original:[3]}
  ]
 },
 'fb-20261130-onion-honey-tea':{
  source:'jlho2vkxv',
  description:'Red onion boiled in water and strained, then mixed with tea, honey and a little olive oil.',
  equipment:[
   {id:'e-board',name:'Cutting board and knife',basis:'implied',tip:'For cutting the onion.'},
   {id:'e-pan',name:'Saucepan',basis:'implied',tip:'For boiling the onion.'},
   {id:'e-strainer',name:'Strainer',basis:'implied',tip:'The recipe says to strain the onion out.'},
   {id:'e-mug',name:'Mug',basis:'implied'}
  ],
  notes:[5,6],
  steps:[
   {id:'cut',title:'Cut the onion',text:'Peel the red onion and cut it into pieces.',uses:[{row:0}],original:[1]},
   {id:'boil',title:'Boil the onion',text:'Put the onion in the saucepan with water and bring it to a boil.',uses:[{row:0},{row:1}],tip:'The recipe does not say how long to boil it. Check the video.',original:[1]},
   {id:'strain',title:'Strain the onion water',text:'Pour it through a strainer and keep the liquid.',uses:[],original:[1]},
   {id:'mix',title:'Mix the tea',text:'Mix the onion water with tea, honey and a little olive oil.',uses:[{row:2},{row:3},{row:4}],tip:'The recipe does not say whether the tea is brewed first. Check the video.',original:[2]}
  ]
 },
 'fb-20261130-onion-celery-garlic-broth':{
  source:'tvrpzn3mek',
  description:'A simple broth of onion, celery and garlic simmered in water, then strained.',
  equipment:[
   {id:'e-board',name:'Cutting board and knife',basis:'implied',tip:'For chopping the vegetables.'},
   {id:'e-pot',name:'Pot',basis:'stated'},
   {id:'e-strainer',name:'Strainer',basis:'implied',tip:'The recipe says to strain the broth.'}
  ],
  notes:[3,6,7],
  steps:[
   {id:'chop',title:'Chop the vegetables',text:'Chop the onion, celery and garlic.',uses:[{row:0},{row:1},{row:2}],original:[1]},
   {id:'pot',title:'Add them to the water',text:'Put the chopped vegetables in a pot of water.',uses:[{row:0},{row:1},{row:2},{row:3}],original:[1]},
   {id:'simmer',title:'Simmer the broth',text:'Bring the pot to a simmer and let it cook gently.',uses:[],tip:'The recipe does not give a time. Check the video.',original:[2]},
   {id:'strain',title:'Strain the broth',text:'Pour the broth through a strainer into a bowl or jar and keep the liquid.',uses:[],original:[2]}
  ]
 },
 'fb-20261130-baby-first-food-bowl':{
  source:'ayk57pkroa',
  description:'A first-foods bowl for a baby: fully cooked egg yolk mashed with butter, kefir and unsalted beef stock.',
  equipment:[
   {id:'e-pot',name:'Small pot',basis:'implied',tip:'For cooking the egg.'},
   {id:'e-bowl',name:'Small bowl and fork',basis:'implied',tip:'For mashing.'}
  ],
  before:[6],
  notes:[5],
  steps:[
   {id:'cook',title:'Cook the egg yolk',text:'Cook a pasture-raised egg until the yolk is fully cooked and firm all the way through, with no runny part. Use only the yolk.',uses:[{row:0}],tip:'The recipe does not say how to cook it. Hard-boiling the egg, then lifting out the yolk, is one simple way.',original:[1]},
   {id:'mash',title:'Mash the bowl',text:'Put the cooked yolk in a small bowl. Mash it with grass-fed butter, plain full-fat kefir and unsalted beef stock until smooth.',uses:[{row:1},{row:2},{row:3}],original:[2]}
  ]
 },
 'fb-20261130-watermelon-dog-treats':{
  source:'8f1v249enj',
  description:'Frozen dog treats made from blended watermelon and plain Greek yogurt in ice cube trays.',
  equipment:[
   {id:'e-board',name:'Cutting board and knife',basis:'implied',tip:'For cutting the watermelon off the rind.'},
   {id:'e-blender',name:'Blender',basis:'stated'},
   {id:'e-trays',name:'Ice cube trays',basis:'stated'},
   {id:'e-freezer',name:'Freezer',basis:'stated'}
  ],
  before:[7],
  notes:[6],
  steps:[
   {id:'cut',title:'Cut the watermelon',text:'Cut the watermelon flesh away from the rind and into chunks.',uses:[{row:0}],original:[1]},
   {id:'blend',title:'Blend the watermelon',text:'Blend the watermelon until smooth.',uses:[{row:0}],original:[1]},
   {id:'fill',title:'Fill the ice cube trays',text:'Pour the blended watermelon into ice cube trays and add plain Greek yogurt.',uses:[{row:0},{row:1}],tip:'The recipe does not say whether to swirl the yogurt in or layer it. Check the video.',original:[2]},
   {id:'freeze',title:'Freeze the treats',text:'Freeze until solid.',uses:[],original:[3]}
  ]
 },
 'fb-20261215-japanese-lemon-bread':{
  source:'iet8qpywb0',
  description:'Chef Kaito\'s soft lemon loaf of whole boiled lemons, eggs, almond flour and honey, baked in a lined loaf pan.',
  equipment:[
   {id:'e-pot',name:'Pot',basis:'implied',tip:'For boiling the lemons.'},
   {id:'e-board',name:'Cutting board and knife',basis:'implied',tip:'For opening the lemons to take out the seeds.'},
   {id:'e-blender',name:'Blender',basis:'stated'},
   {id:'e-bowl',name:'Mixing bowl',basis:'stated'},
   {id:'e-pan',name:'Loaf pan, lined',basis:'stated',tip:'The video does not give a pan size. Parchment paper works as the liner.'},
   {id:'e-oven',name:'Oven',basis:'stated'}
  ],
  steps:[
   {id:'boil',title:'Boil the lemons',text:'Put the whole lemons ({0}), skin and all, in a pot of water and boil for 1 hour.',uses:[{row:0,share:1}],timers:[{id:'t0',label:'1 hour',min:3600,max:3600}],tip:'Keep the lemons covered with water. Add more hot water if it boils down.',original:[1,11]},
   {id:'seed',title:'Remove the seeds',text:'Cut the boiled lemons open, take out the seeds and put the lemons in a blender.',uses:[{row:0,words:'All, boiled'}],tip:'Let them cool until you can handle them safely.',original:[2]},
   {id:'blend',title:'Blend to a paste',text:'Blend until the lemons form a thick yellow paste.',uses:[],tip:'If the lemons are still hot, leave the lid vented so steam can escape.',original:[3]},
   {id:'preheat',title:'Heat the oven',text:'Heat the oven to 350°F.',uses:[],temp:{f:350,for:'oven'},original:[7]},
   {id:'mix',title:'Mix in eggs and flour',text:'Pour the paste into a bowl. Add {0} eggs and {1} almond flour, and gently mix together.',uses:[{row:1,share:1},{row:2,share:1}],tip:'Make sure the paste is no longer hot before the eggs go in, so they do not start to cook.',original:[4]},
   {id:'finish',title:'Add the rest',text:'Add {0} vanilla extract, {1} honey and {2} baking powder. Mix until combined.',uses:[{row:4,share:1},{row:3,share:1},{row:5,share:1}],original:[5]},
   {id:'pan',title:'Fill the loaf pan',text:'Pour the batter into a lined loaf pan.',uses:[],original:[6]},
   {id:'bake',title:'Bake the loaf',text:'Bake at 350°F for 55 minutes.',uses:[],temp:{f:350,for:'oven'},timers:[{id:'t0',label:'55 minutes',min:3300,max:3300}],tip:'The video gives no doneness cue. A toothpick in the center should come out without wet batter.',original:[7]}
  ],
  notes:[10,11,12,13]
 }
};
