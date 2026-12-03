// The single source for unit words, dimensions and factors. Every module that measures,
// converts or parses a unit imports from here; no other file keeps a unit table.
// Bases: mass in ounces, volume in teaspoons, count in "each". Only the ratios matter.
// Rule: mass converts to mass and volume to volume. Count words convert only to the same
// word (a bag is never a can); "each" and "dozen" are the one shared count unit.
export const UNITS={
 oz:['mass',1],lb:['mass',16],g:['mass',1/28.349523125],kg:['mass',1000/28.349523125],
 tsp:['volume',1],tbsp:['volume',3],'fl oz':['volume',6],cup:['volume',48],pint:['volume',96],quart:['volume',192],gallon:['volume',768],ml:['volume',1/4.92892159375],l:['volume',1000/4.92892159375],
 each:['count',1],dozen:['count',12]
};
// Container and piece words. Each is its own count unit; none converts to another without a package size.
export const COUNT_UNITS=['bag','box','jar','carton','tub','bottle','pack','loaf','bunch','head','clove','piece','slice','stick','can','container','case','roll'];
// Alternate spellings and plurals → the canonical word above.
export const UNIT_WORDS={
 ounce:'oz',ounces:'oz',lbs:'lb',pound:'lb',pounds:'lb',gram:'g',grams:'g',kilogram:'kg',kilograms:'kg',
 teaspoon:'tsp',teaspoons:'tsp',tablespoon:'tbsp',tablespoons:'tbsp','fluid ounce':'fl oz','fluid ounces':'fl oz',cups:'cup',pints:'pint',quarts:'quart',gallons:'gallon',milliliter:'ml',milliliters:'ml',liter:'l',liters:'l',litre:'l',litres:'l',
 count:'each',egg:'each',eggs:'each',dozens:'dozen',
 bags:'bag',boxes:'box',jars:'jar',cartons:'carton',tubs:'tub',bottles:'bottle',packs:'pack',package:'pack',packages:'pack',loaves:'loaf',bunches:'bunch',heads:'head',cloves:'clove',pieces:'piece',slices:'slice',sticks:'stick',cans:'can',containers:'container',cases:'case',rolls:'roll'
};
export const unitWord=unit=>{const raw=String(unit||'').trim().toLowerCase();return UNIT_WORDS[raw]||raw;};
// A word the quick-add and batch parsers accept without asking. Anything else is held for review.
export function knownUnit(word){const u=unitWord(word);return UNITS[u]||COUNT_UNITS.includes(u)?u:null;}
export function measure(unit){
 const u=unitWord(unit);if(!u||u==='to taste'||u==='mixed measures')return null;
 if(UNITS[u])return UNITS[u];
 // A source that states the package weight or volume, such as "can (15 oz)", supplies its own conversion.
 const pack=u.match(/^.+\((\d+(?:\.\d+)?)\s*([a-z ]+)\)$/),inner=pack&&UNITS[unitWord(pack[2])];
 if(inner)return [inner[0],Number(pack[1])*inner[1]];
 return ['count:'+u,1];
}
export const dimension=unit=>measure(unit)?.[0]||null;
export function convert(amount,from,to){const a=measure(from),b=measure(to);return a&&b&&a[0]===b[0]?amount*a[1]/b[1]:null;}
