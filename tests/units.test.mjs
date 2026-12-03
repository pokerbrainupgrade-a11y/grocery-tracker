import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {UNITS,COUNT_UNITS,UNIT_WORDS,measure,convert,knownUnit,unitWord} from '../units.js';
import * as engine from '../planner-engine.js';
import {recipeShoppingRows,recipeSelectionShoppingRows} from '../recipe-model.js';
import {parseInventoryBatch} from '../inventory-model.js';

// Failure caught: a second unit table creeping back, or two modules disagreeing on a conversion.
test('units.js is the only unit table and planner-engine re-exports its measure and convert',async()=>{
 assert.equal(engine.measure,measure);assert.equal(engine.convert,convert);
 for(const file of ['planner-engine.js','recipe-model.js','inventory-model.js','planner-integration.js','inventory-view.js','planner-view.js','app.js','model.js'])assert.doesNotMatch(await readFile(file,'utf8'),/const (units|quickUnits)=\{/,file+' keeps its own unit table');
 assert.match(await readFile('sw.js','utf8'),/'\.\/units\.js'/);assert.match(await readFile('build.mjs','utf8'),/'units\.js'/);
});
// Failure caught: a mass or volume ratio that drifts, or a bag silently becoming a can or an ounce.
test('mass converts to mass, volume to volume, and different count words never convert',()=>{
 assert.equal(convert(1,'lb','oz'),16);assert.equal(convert(16,'oz','lb'),1);assert.ok(Math.abs(convert(1,'kg','lb')-2.20462262)<1e-6);assert.ok(Math.abs(convert(1,'lb','g')-453.59237)<1e-9);
 assert.equal(convert(1,'cup','tbsp'),16);assert.equal(convert(1,'cup','tsp'),48);assert.equal(convert(1,'cup','fl oz'),8);assert.equal(convert(1,'pint','cup'),2);assert.equal(convert(1,'quart','pint'),2);assert.equal(convert(1,'gallon','quart'),4);assert.ok(Math.abs(convert(1,'fl oz','ml')-29.5735295625)<1e-9);assert.ok(Math.abs(convert(1,'l','cup')-4.22675284)<1e-6);
 assert.equal(convert(6,'tbsp','cup'),.375);
 for(const [a,b]of [['bag','can'],['bag','oz'],['cup','lb'],['each','bag'],['clove','head'],['jar','cup']])assert.equal(convert(1,a,b),null,a+'→'+b);
 for(const u of COUNT_UNITS)assert.equal(convert(2,u,u),2);
 assert.equal(measure('to taste'),null);assert.equal(measure('mixed measures'),null);assert.equal(measure(''),null);
 assert.deepEqual(measure('can (15 oz)'),['mass',15]);assert.deepEqual(measure('fillet (6 oz)'),['mass',6]);assert.equal(measure('fillet (5–6 oz)')[0],'count:fillet (5–6 oz)');
});
// Failure caught: a new count word still flagged "Confirm the unit", or dozen not meaning 12 each.
test('dozen is twelve each, and the added count words and plurals are known units',()=>{
 assert.equal(convert(1,'dozen','each'),12);assert.equal(convert(1.5,'dozen','each'),18);assert.equal(convert(18,'each','dozen'),1.5);assert.equal(convert(1,'dozen','eggs'),12);
 for(const [word,canonical]of [['dozen','dozen'],['jar','jar'],['jars','jar'],['box','box'],['boxes','box'],['carton','carton'],['tub','tub'],['tubs','tub'],['loaf','loaf'],['loaves','loaf'],['bunch','bunch'],['bunches','bunch'],['head','head'],['heads','head'],['clove','clove'],['cloves','clove'],['piece','piece'],['pieces','piece'],['slice','slice'],['slices','slice'],['stick','stick'],['sticks','stick'],['eggs','each'],['Lbs','lb'],['pounds','lb'],['fl oz','fl oz'],['fluid ounces','fl oz'],['cups','cup'],['pints','pint']])assert.equal(knownUnit(word),canonical,word);
 for(const word of ['sprig','handful','mystery',''])assert.equal(knownUnit(word),null,word);
 assert.equal(measure('Cloves')[0],'count:clove');assert.equal(convert(1,'cloves','clove'),1);
 const rows=parseInventoryBatch('2 jars salsa\n1 box crackers\n3 cartons broth\n1 tub yogurt\n2 loaves bread\n1 bunch kale\n2 heads garlic\n4 cloves garlic\n6 pieces chicken\n8 slices cheese\n2 sticks butter\n1 dozen eggs\n12 eggs\n2 fl oz vanilla\n1 sprig thyme');
 assert.deepEqual(rows.map(r=>r.unit),['jar','box','carton','tub','loaf','bunch','head','clove','piece','slice','stick','each','each','fl oz','']);assert.equal(rows[11].amount,12,'1 dozen eggs is stored as 12 each');
 assert.deepEqual(rows.map(r=>r.name),['salsa','crackers','broth','yogurt','bread','kale','garlic','garlic','chicken','cheese','butter','eggs','eggs','vanilla','1 sprig thyme'.replace('1 ','')]);
 assert.deepEqual(rows.map(r=>r.issue),[...Array(14).fill(''),'Confirm the unit']);
 assert.equal(Object.keys(UNITS).length,15);assert.ok(Object.values(UNIT_WORDS).every(v=>UNITS[v]||COUNT_UNITS.includes(v)));assert.equal(unitWord(' Packages '),'pack');
});
// Failure caught: the recipe engine combining differently from the planner engine.
test('recipe rows combine with the same table the planner uses',()=>{
 const rows=recipeShoppingRows({ingredients:'Garlic | 2 | cloves\nGarlic | 1 | clove\nButter | 2 | tbsp\nButter | 0.5 | cup\nEggs | 1 | dozen\nEggs | 6 | each'});
 assert.deepEqual(rows.map(r=>[r.name,r.amount,r.unit]),[['Garlic',3,'cloves'],['Butter',10,'tbsp'],['Eggs',1.5,'dozen']]);
 assert.throws(()=>recipeShoppingRows({ingredients:'Rice | 1 | bag\nRice | 2 | lb'}),/compatible units/);
 assert.equal(recipeSelectionShoppingRows([{recipe:{id:'a',name:'A',ingredients:'Rice | 1 | bag'}},{recipe:{id:'b',name:'B',ingredients:'Rice | 2 | lb'}}])[0].quantity,'1 bag + 2 lb');
});
