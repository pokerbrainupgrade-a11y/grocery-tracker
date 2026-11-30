# Facebook Saved Videos — Recipe Extract v1

Date: 2026-11-30 (America/Phoenix). Source: `05711342-facebook-saved-videos-review.md` (1,128 saved items, pulled 2026-11-29).
Target: personal-grocery-tracker Meals. Data file: `import/facebook-recipes.js` (`FACEBOOK_RECIPES`, 84 records). Not wired into the app.

## What was checked

- 123 candidates: every item in the Recipes, Food, Drinks and Italian save collections, plus 7 food items from Parenting, Health and Funny found by keyword scan.
- 84 kept as recipes, 16 on the watch list (a recipe, but the video data names too little to shop from), 23 excluded (not a recipe). All 123 accounted for.
- Every record passed the app's own code on 2026-11-30: `validRecipeMetadata`, `parseRecipeIngredients`, `recipeShoppingRows` at 0.5×/1×/2×, `upsertRecipe`, `addRecipeIngredients` into Costco and Sprouts, the Saved Videos collection filter, and `validate()` on a seeded state with all 116 recipes (32 existing + 84).

## Data rules

1. Nothing invented. Ingredients and steps come only from the review file. An amount the video did not state is stored as `| taste | to taste`, which the app shows as "amount not specified".
2. `sourceCompleteness`: Full 12 (amounts + method), Ingredients 49 (no amounts), Partial 23 (some ingredients only). Check the video before shopping for anything not Full.
3. `baseServings` and `minutes` are placeholders when the video gave none; each such record says so in its notes. `timeLabel` is set only when the video stated a time.
4. Every record carries the Facebook link (9 older 2021–2022 saves had no link captured; their notes say to search the creator), the creator name, save date and review-file item ID.
5. IDs are `fb-20261130-<slug>`, stable for upgrades. Collection is `Saved Videos` for all.
6. Cocktails carry `dietaryLabel: Contains alcohol`. Home remedies say the health claims are the creator's. Two dog-treat records say "Dog food, not for people."

## Wiring needed in the build (not done)

1. `model.js`: import `FACEBOOK_RECIPES` and add it to the `ensureStarterRecipes` list.
2. `index.html`: add `<option>Saved Videos</option>` to `#recipe-collection`.
3. `build.mjs` and `sw.js`: add `facebook-recipes.js`; bump the cache name.
4. Photos: `recipe-art.js` has no cells for these IDs, so cards use the neutral fallback.
5. Tests and README walk test count 32 regular recipes; both need the new total (116).

## Recipes (84)

| # | Recipe | Type | Protein | Completeness | Source |
|---|---|---|---|---|---|
| 1 | Cheesy Chicken Patties (No Leftovers) | Dinner | Chicken | Ingredients | [11](https://facebook.com/deliciouscookingrecipess/videos/271100759275847/) |
| 2 | Stuffed Deep-Fried Catfish with Twice-Stuffed Potatoes | Dinner | Seafood | Ingredients | 26 |
| 3 | Spaghetti with Mini Meatballs (Vincenzo) | Dinner | Beef | Ingredients | 51 |
| 4 | Perfect Italian Meatballs in Tomato Sauce (Vincenzo) | Dinner | Pork | Ingredients | 52 |
| 5 | Easy Chicken & Sausage Gumbo (Cajun Ninja) | Dinner | Chicken | Partial | 55 |
| 6 | Auntie Fee Ramen Steak Skillet (Feeds 7 for $3) | Dinner | Beef | Ingredients | 56 |
| 7 | Lemon Salmon Penne with Mascarpone (Vincenzo) | Dinner | Seafood | Ingredients | 62 |
| 8 | Original Roman Fettuccine Alfredo (Vincenzo) | Dinner | Eggs & dairy | Ingredients | 64 |
| 9 | Roasted Tomato & Red Pepper Soup with Grilled Cheese | Dinner | Plant-based | Ingredients | [N-283](https://facebook.com/reel/2019048052138490/) |
| 10 | Loaded Steak Bowl with Purple Sweet Potato | Dinner | Beef | Partial | [N-295](https://facebook.com/reel/927693643518676/) |
| 11 | 20-Year Cookoff-Winning Chili | Dinner | Beef | Partial | [N-306](https://facebook.com/reel/885951527417522/) |
| 12 | Osteria Bocelli Meatballs | Dinner | Beef | Ingredients | [N-335](https://facebook.com/reel/1334128794844605/) |
| 13 | Oven-Fried Catfish (No Deep Frying) | Dinner | Seafood | Ingredients | [N-339](https://facebook.com/GrandbabyCakes/videos/1115137924015057/) |
| 14 | Sous Vide Beef Heart with Buckwheat Gravy | Dinner | Beef | Ingredients | [N-341](https://facebook.com/BGFitness/videos/1935644293644441/) |
| 15 | Balsamic Chicken Crock Pot | Dinner | Chicken | Full | [N-349](https://facebook.com/watch/?ref=saved&v=1337505214178240) |
| 16 | Sunday Dinner: Fried Pork with Cabbage & Bean Stew | Dinner | Pork | Partial | [N-593](https://facebook.com/watch/?ref=saved&v=280588107503853) |
| 17 | Texas Steak & Eggs (Gordon Ramsay) | Breakfast | Beef | Ingredients | [N-594](https://facebook.com/gordonramsay/videos/861684731423127/) |
| 18 | Bobby Flay Double-Dip Fried Chicken with Spicy Honey | Dinner | Chicken | Ingredients | [N-599](https://facebook.com/FoodNetwork/videos/686050615321472/) |
| 19 | Ultimate Steak Sandwich (Gordon Ramsay) | Dinner | Beef | Ingredients | [N-600](https://facebook.com/gordonramsay/videos/394770228143836/) |
| 20 | Steak & Spicy Beef Salad (Gordon Ramsay) | Dinner | Beef | Ingredients | [N-601](https://facebook.com/gordonramsay/videos/3138717679527344/) |
| 21 | Michelin-Style Brioche French Toast with Flambéed Figs | Breakfast | Eggs & dairy | Partial | [N-313](https://facebook.com/reel/847629438059312/) |
| 22 | Spicy Dill Pickle Egg Salad | Other | Eggs & dairy | Partial | [N-344](https://facebook.com/watch/?ref=saved&v=23919752657680653) |
| 23 | Sicilian Bottled Tomato Sauce (Year Supply) | Other | Plant-based | Ingredients | 63 |
| 24 | Greek Tzatziki (Cook With Kostas) | Side | Eggs & dairy | Ingredients | [N-285](https://facebook.com/reel/1116197660897538/) |
| 25 | Quick Pickled Red Onions (2-1-1-1 Ratio) | Side | Plant-based | Full | [N-290](https://facebook.com/reel/1464676871678088/) |
| 26 | Bacon Onion Jam (Chef Jean-Pierre) | Side | Pork | Ingredients | [N-317](https://facebook.com/reel/2023042231775599/) |
| 27 | Bacon-Wrapped Date Dip | Side | Pork | Partial | [N-319](https://facebook.com/reel/2069864507160554/) |
| 28 | Roasted Tomatoes, Garlic Confit & Burrata | Side | Eggs & dairy | Ingredients | [N-322](https://facebook.com/reel/1753888338608370/) |
| 29 | Pan-Fried Garlic Focaccia (No Oven) | Side | Plant-based | Partial | [N-323](https://facebook.com/reel/770383356075724/) |
| 30 | Cranberry Jalapeño Cheese Dip Platter | Side | Eggs & dairy | Partial | [N-332](https://facebook.com/reel/1163633665223865/) |
| 31 | Roasted Garlic Bread with Cream Cheese & Parmesan | Side | Eggs & dairy | Ingredients | [N-338](https://facebook.com/watch/?ref=saved&v=1140186368144607) |
| 32 | Honey Balsamic Butter Steak Pan Sauce | Side | Eggs & dairy | Ingredients | [N-342](https://facebook.com/watch/?ref=saved&v=1473487377411119) |
| 33 | Crispy Sweet Potato Balls | Side | Plant-based | Ingredients | [N-345](https://facebook.com/watch/?ref=saved&v=717299997372149) |
| 34 | Crab & Cream Cheese Pockets | Side | Seafood | Partial | [N-595](https://facebook.com/harley.bowers.9/videos/3849295668479503/) |
| 35 | Carrot "Retinol" Salad | Side | Plant-based | Ingredients | [N-329](https://facebook.com/reel/2045081492921777/) |
| 36 | Gluten-Free Cinnamon Star Bread | Dessert | Plant-based | Partial | [N-278](https://facebook.com/reel/2046797979354733/) |
| 37 | Copycat Texas Roadhouse Rolls with Cinnamon Butter | Side | Plant-based | Ingredients | [N-284](https://facebook.com/reel/1601797028292186/) |
| 38 | Sweet Butter Rolls | Side | Plant-based | Full | [N-314](https://facebook.com/reel/1363167169155216/) |
| 39 | Tangzhong Cinnamon Rolls (How To Bread) | Dessert | Eggs & dairy | Ingredients | [N-316](https://facebook.com/reel/2097082587758563/) |
| 40 | World's Best Cinnamon Rolls (Cook Like a Mother) | Dessert | Eggs & dairy | Partial | [N-330](https://facebook.com/reel/1501406624308004/) |
| 41 | Flourless Boiled-Lemon Honey Cake | Dessert | Eggs & dairy | Full | [N-279](https://facebook.com/reel/2138955033657548/) |
| 42 | Mini S'mores Cups | Dessert | Plant-based | Partial | [N-286](https://facebook.com/reel/1403469095081178/) |
| 43 | Crustless Basque Burnt Cheesecake (Joshua Weissman) | Dessert | Eggs & dairy | Full | [N-287](https://facebook.com/reel/1043821601377341/) |
| 44 | Brown Butter Banana Oatmeal Cream Pies | Dessert | Eggs & dairy | Ingredients | [N-292](https://facebook.com/reel/1683060479777202/) |
| 45 | Pineapple Greek Yogurt Ice Cream | Dessert | Eggs & dairy | Ingredients | [N-296](https://facebook.com/reel/1457260306194024/) |
| 46 | Double Decker Oreo Cheesecake | Dessert | Eggs & dairy | Ingredients | [N-297](https://facebook.com/reel/1591421085483578/) |
| 47 | Air Fryer S'mores Pie Cups | Dessert | Plant-based | Partial | [N-300](https://facebook.com/reel/943666278099437/) |
| 48 | Grand Marnier Soufflé | Dessert | Eggs & dairy | Partial | [N-302](https://facebook.com/reel/1383393036672158/) |
| 49 | Ultimate Sticky Toffee Pudding (Fallow) | Dessert | Eggs & dairy | Partial | [N-303](https://facebook.com/reel/1248350226732651/) |
| 50 | Seven-Layer Devil's Food Cake (Claud NYC) | Dessert | Eggs & dairy | Ingredients | [N-304](https://facebook.com/reel/1439145367919874/) |
| 51 | Upside-Down S'mores Pie | Dessert | Eggs & dairy | Partial | [N-307](https://facebook.com/watch/?ref=saved&v=836609856089333) |
| 52 | Whipped Vanilla Ganache (4 Ingredients) | Dessert | Eggs & dairy | Ingredients | [N-309](https://facebook.com/watch/?ref=saved&v=1934836404111048) |
| 53 | Homemade Honey Marshmallow Fluff | Dessert | Other | Partial | [N-310](https://facebook.com/reel/1539504964000923/) |
| 54 | Disney Dole Whip | Dessert | Eggs & dairy | Ingredients | [N-311](https://facebook.com/reel/1221772973097703/) |
| 55 | Raspberry Lemon New York Cheesecake (Gordon Ramsay) | Dessert | Eggs & dairy | Partial | [N-318](https://facebook.com/gordonramsay/videos/737928928927579/) |
| 56 | S'mores Cookie Dough Bars (Fitwaffle) | Dessert | Eggs & dairy | Ingredients | [N-320](https://facebook.com/reel/1087510606692086/) |
| 57 | Layered Peppermint Brownies | Dessert | Eggs & dairy | Partial | [N-321](https://facebook.com/watch/?ref=saved&v=2520841434969199) |
| 58 | Merry Grinchmas Rice Krispies Treats | Dessert | Other | Ingredients | [N-325](https://facebook.com/reel/2082331725859457/) |
| 59 | S'mores Cookie Bars | Dessert | Eggs & dairy | Partial | [N-326](https://facebook.com/reel/1502568487525317/) |
| 60 | Homemade Maple Honey Marshmallows (FlavCity) | Dessert | Other | Ingredients | [N-327](https://facebook.com/reel/1524235998814474/) |
| 61 | 3-Ingredient Maple Olive Oil Caramel | Dessert | Plant-based | Ingredients | [N-331](https://facebook.com/reel/794600076834404/) |
| 62 | 4-Ingredient Grinch Rice Krispie Treats | Dessert | Other | Full | [N-334](https://facebook.com/reel/1356646942686200/) |
| 63 | Cast-Iron Skillet Cookie with Hershey's & KitKat | Dessert | Eggs & dairy | Partial | [N-602](https://facebook.com/PLTUSA/videos/212244949971896/) |
| 64 | Blueberry Macadamia Collagen Bars (Dr. Axe) | Dessert | Other | Ingredients | [N-604](https://facebook.com/DrJoshAxe/videos/496577104321668/) |
| 65 | Glycine Sleep Jello (Ben Greenfield) | Dessert | Other | Partial | 40 |
| 66 | Peach Cobbler Margarita | Drink | Other | Ingredients | [N-282](https://facebook.com/reel/1415726484082621/) |
| 67 | Strawberry Henny Drop | Drink | Other | Ingredients | [N-288](https://facebook.com/reel/1329039546069606/) |
| 68 | Cannoli Espresso Martini | Drink | Other | Full | [N-293](https://facebook.com/reel/802027889649179/) |
| 69 | Smoked Old Fashioned | Drink | Other | Ingredients | [N-298](https://facebook.com/reel/3283844878463759/) |
| 70 | 18th-Century Hot Chocolate (Tasting History) | Drink | Eggs & dairy | Ingredients | [N-305](https://facebook.com/reel/1571918947482548/) |
| 71 | Chef Greg's Strawberry Milk | Drink | Eggs & dairy | Ingredients | [N-308](https://facebook.com/gregory.anagnos.2025/videos/2248528468877360/) |
| 72 | The Perfect Hot Chocolate | Drink | Eggs & dairy | Ingredients | [N-324](https://facebook.com/reel/2038395150342261/) |
| 73 | Polyjuice Cocktail | Drink | Other | Full | [N-328](https://facebook.com/reel/1862735180980953/) |
| 74 | Hot Cocoa with Toasted Marshmallow Rim | Drink | Eggs & dairy | Full | [N-333](https://facebook.com/reel/1314267006850255/) |
| 75 | Bubbling Witches Brew | Drink | Other | Full | [N-336](https://facebook.com/reel/2059376034849114/) |
| 76 | PB-52 Bomber Shot | Drink | Other | Ingredients | [N-755](https://facebook.com/TipsyBartender/videos/1978547982310918/) |
| 77 | DIY Margarita Mix | Drink | Plant-based | Ingredients | [N-756](https://facebook.com/TipsyBartender/videos/235652564267427/) |
| 78 | Ginger Turmeric Immune Shot | Drink | Plant-based | Ingredients | [N-616](https://facebook.com/reel/856434810254170/) |
| 79 | Onion Honey Citrus Syrup | Drink | Plant-based | Full | [N-626](https://facebook.com/reel/1354509902788420/) |
| 80 | Onion Honey Tea | Drink | Plant-based | Ingredients | [N-627](https://facebook.com/watch/?ref=saved&v=805222828880769) |
| 81 | Onion, Celery & Garlic Broth | Drink | Plant-based | Ingredients | [N-629](https://facebook.com/reel/1009328001320073/) |
| 82 | Baby First Food Bowl (Egg Yolk, Butter, Kefir, Stock) | Other | Eggs & dairy | Ingredients | [N-243](https://facebook.com/reel/2641398326315166/) |
| 83 | 4-Ingredient Dog Treats (Apple Carrot Oat) | Other | Eggs & dairy | Full | [N-281](https://facebook.com/reel/28883303764645965/) |
| 84 | Frozen Watermelon Dog Treats | Other | Eggs & dairy | Ingredients | [N-592](https://facebook.com/watch/?ref=saved&v=1889048485189776) |

## Watch list (16) — open the video to get the recipe

| Item | What is known | Link |
|---|---|---|
| 59 | Chicken Parmigiana (Vincenzo) — no breakdown returned | no link captured |
| N-280 | Crispy Alfredo Garlic Chicken Sliders — ad, post deleted; recipe on creator site | https://facebook.com/61567097291773/videos/1415293273571240/ |
| N-289 | Chocolate Christmas treat — only products visible | https://facebook.com/reel/874020308597239/ |
| N-291 | Garlic bread (Jordan Howlett) — reaction clip, no recipe | https://facebook.com/watch/?ref=saved&v=2174556566667110 |
| N-294 | Loaded Sweet Potato Salmon Bowl (60 g protein) — title only | https://facebook.com/reel/1275334107856918/ |
| N-299 | Turkey & Gravy, the Michelin Way — post deleted | https://facebook.com/reel/1161388709497396/ |
| N-301 | Michelin Chef Fried Chicken — post deleted | https://facebook.com/reel/2827843984216620/ |
| N-312 | Osteria da Fortunata strawberry cheesecake — recipe behind paid collection | https://facebook.com/reel/1604769997564797/ |
| N-315 | Fluffiest Honey Butter Rolls — no ingredients returned | https://facebook.com/reel/1061682152727025/ |
| N-337 | Cosmic Brownie Protein Crumbl Cookies (158 cal, 20 g protein) — title only | https://www.facebook.com/reel/1394184775017017/ |
| N-340 | Halloween eggs — title only | https://www.facebook.com/reel/1101603714811992/ |
| N-348 | Brazilian Cheese Bread (pão de queijo) — only tapioca starch confirmed | https://facebook.com/buzzfeedtastyuk/videos/684836677293376/ |
| N-596 | Garlic Butter Herb Prime Rib — recipe at therecipecritic.com | https://facebook.com/TheRecipeCritic/videos/1751402435031553/ |
| N-597 | Thai Coconut Soup (Dr. Axe) — title only | https://facebook.com/DrJoshAxe/videos/1046210419223863/ |
| N-598 | Double Chocolate Collagen Brownie Donuts (Dr. Axe) — bake time only | https://facebook.com/DrJoshAxe/videos/687362951979414/ |
| N-757 | Cantaritos de Tequila — no ingredients returned | https://facebook.com/citylocs/videos/1318886708126244/ |

## Excluded (23)

| Item | Reason |
|---|---|
| 4 | Vital Farms ad, no recipe |
| 12 | Bacon grease clarifying technique, not a dish |
| 34 | Air-fryer meat test compilation, not one recipe |
| 35 | Dairy Queen menu items |
| 37 | Pizza reaction/critique |
| 38 | Cannabis-infused edible recipe |
| N-247 | Baby nutrition explainer, no recipe |
| N-343 | Empty post |
| N-346 | Empty post |
| N-347 | Garbled tip, unverifiable |
| N-582 | Empty post |
| N-583 | Restaurant (Las Vegas) |
| N-584 | Restaurant promo (Phoenix wings) |
| N-585 | Restaurant (Mrs. White's) |
| N-586 | Restaurant (Saucy Luke's BBQ) |
| N-587 | Restaurant feature |
| N-588 | Restaurant feature |
| N-589 | Restaurant feature |
| N-590 | Empty post |
| N-591 | Food-behavior opinion clip |
| N-603 | Anti-chicken health opinion clip |
| N-605 | Meme |
| N-759 | Italian song, not food |
