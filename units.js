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
// Package sizes a person entered for one product, such as {unit:'bag',amount:25,to:'lb'} ("1 bag = 25 lb").
// They bridge that product's count unit to a weight, volume or another count unit. Nothing is ever guessed:
// without a size, cups of rice and pounds of rice stay "can't compare". The one built-in bridge is dozen = 12 each.
export function convert(amount,from,to,packages=[]){
 const a=measure(from),b=measure(to);if(!a||!b)return null;
 if(a[0]===b[0])return amount*a[1]/b[1];
 for(const p of packages||[]){
  const pu=measure(p.unit),tu=measure(p.to);if(!pu||!tu||!(p.amount>0))continue;
  if(pu[0]===a[0]&&tu[0]===b[0])return amount*a[1]/pu[1]*p.amount*tu[1]/b[1];
  if(tu[0]===a[0]&&pu[0]===b[0])return amount*a[1]/tu[1]/p.amount*pu[1]/b[1];
 }
 return null;
}
export const MAX_PACKAGE_SIZES=10;
export function validPackageSize(p){
 return !!p&&typeof p==='object'&&typeof p.unit==='string'&&p.unit.trim().length>0&&p.unit.length<=30&&typeof p.to==='string'&&p.to.trim().length>0&&p.to.length<=30&&typeof p.amount==='number'&&Number.isFinite(p.amount)&&p.amount>0&&p.amount<=100000&&measure(p.unit)!==null&&measure(p.to)!==null&&measure(p.unit)[0]!==measure(p.to)[0]&&!!knownUnit(p.unit)&&!!knownUnit(p.to);
}
export const packageText=p=>'1 '+unitWord(p.unit)+' = '+formatAmount(p.amount)+' '+unitWord(p.to);

// Partial amounts. Words and glyphs a person types; every entry is a written rule, nothing is guessed.
export const FRACTION_WORDS={half:.5,'a half':.5,'one half':.5,quarter:.25,'a quarter':.25,'one quarter':.25,'three quarter':.75,'three quarters':.75,'three-quarter':.75,'three-quarters':.75,third:1/3,'a third':1/3,'one third':1/3,'two thirds':2/3,'two-thirds':2/3};
export const FRACTION_GLYPHS={'⅛':.125,'¼':.25,'⅓':1/3,'⅜':.375,'½':.5,'⅝':.625,'⅔':2/3,'¾':.75,'⅞':.875};
// Container units get the ¼ · ½ · ¾ chips in the Pantry form; "each" gets the +12 (dozen) shortcut.
export const CONTAINER_UNITS=['bag','box','jar','container','carton','tub','bottle','pack','loaf'];
export const isContainerUnit=unit=>CONTAINER_UNITS.includes(unitWord(unit));
// "1/2", "1 1/2", "1.5", "half", "three quarters", "1½", "½", "2 and a half" → a number; anything else → null.
export function parseAmount(text){
 const t=String(text??'').trim().toLowerCase().replace(/\s+/g,' ');if(!t)return null;
 if(FRACTION_WORDS[t]!==undefined)return FRACTION_WORDS[t];
 let m=t.match(/^(\d+)?\s*([⅛¼⅓⅜½⅝⅔¾⅞])$/);if(m)return Number(m[1]||0)+FRACTION_GLYPHS[m[2]];
 m=t.match(/^(?:(\d+) )?(\d+)\/(\d+)$/);if(m)return Number(m[3])?Number(m[1]||0)+Number(m[2])/Number(m[3]):null;
 m=t.match(/^(\d+) and (.+)$/);if(m&&FRACTION_WORDS[m[2]]!==undefined)return Number(m[1])+FRACTION_WORDS[m[2]];
 return /^\d+(?:\.\d+)?$/.test(t)?Number(t):null;
}
// Splits "1 1/2 bag rice" into {amount:1.5, rest:'bag rice'}; the longest leading amount wins.
export function splitAmount(line){
 const words=String(line||'').trim().split(/\s+/).filter(Boolean);
 for(let n=Math.min(4,words.length-1);n>=1;n--){const amount=parseAmount(words.slice(0,n).join(' '));if(amount!==null)return {amount,rest:words.slice(n).join(' ')};}
 return {amount:null,rest:words.join(' ')};
}
// Amounts a person reads: 1½ bag, ¼ bag, 2⅓ cup. Other decimals keep four places, as before.
export function formatAmount(n){
 if(typeof n!=='number'||!Number.isFinite(n))return String(n);
 const sign=n<0?'-':'',abs=Math.abs(n),whole=Math.floor(abs+1e-9),rest=abs-whole;
 if(rest<1e-9)return sign+String(whole);
 for(const [glyph,value]of Object.entries(FRACTION_GLYPHS))if(Math.abs(rest-value)<1e-6)return sign+(whole||'')+glyph;
 return sign+String(Number(abs.toFixed(4)));
}
export const formatQuantity=(amount,unit)=>formatAmount(amount)+' '+unit;
