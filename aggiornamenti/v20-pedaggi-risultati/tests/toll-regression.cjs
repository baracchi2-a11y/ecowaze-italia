const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const fake = { appendChild(){}, classList:{add(){},remove(){},toggle(){}}, style:{setProperty(){},removeProperty(){}}, addEventListener(){} };
const context = vm.createContext({
  document:{getElementById:()=>fake,createElement:()=>({...fake}),addEventListener(){}},
  window:{}, navigator:{userAgent:''}, localStorage:{getItem(){return null},setItem(){}},
  URL, URLSearchParams, Math, Date, Map, Set, Number, Array, Object, String, Boolean, JSON,
  setTimeout, clearTimeout
});
const script = html.split('<script>')[1].split('</script>')[0].replace(
  "document.addEventListener('DOMContentLoaded', init);",
  'globalThis.tolls={extractMotorwayRef,documentedTollForRoute,computeTollFromSegments};'
);
vm.runInContext(script, context);
const tolls = context.tolls;
const points = [[7.6973,44.971],[7.8165,44.4904],[7.5954,44.426]];
const maneuvers = [
  {street_names:['E 717'],toll:true,length:55.89,begin_shape_index:0,end_shape_index:1},
  {street_names:['A33'],toll:true,length:20.957,begin_shape_index:1,end_shape_index:2}
];

test('E717 identifica A6',()=>assert.equal(tolls.extractMotorwayRef('E 717',44.7,7.7,true),'A6'));
test('transito documentato di classe A',()=>{
  const ref=tolls.documentedTollForRoute(maneuvers,points,[]);
  assert.equal(tolls.computeTollFromSegments([], 'A', null, [], ref).toll,10.10);
});
test('nessuna tariffa documentata per uscita diversa o barriere aggiuntive',()=>{
  const other=points.map(p=>[...p]);other[2]=[7.8,44.5];
  assert.equal(tolls.documentedTollForRoute(maneuvers,other,[]),null);
  assert.equal(tolls.documentedTollForRoute(maneuvers,points,[{}]),null);
});
test('il corridoio non azzera un pedaggio calcolato',()=>{
  const result=tolls.computeTollFromSegments([{ref:'A6',segName:'A6',km:10,rate:0.118,rawToll:1.18,free:false}],'A',{tollFixed:0},[]);
  assert.equal(result.toll,1.2);
});
