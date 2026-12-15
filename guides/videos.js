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
 }
};
