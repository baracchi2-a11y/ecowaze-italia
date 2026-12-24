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
  'globalThis.tolls={extractMotorwayRef,documentedTollForRoute,computeTollFromSegments,getStepRate,tollRateB,computeCost,state,getVehicleTollClass,a7Quote,A7_MATRIX};'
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
test('tariffe ITP A21 per classe',()=>{
  assert.equal(tolls.getStepRate('A21',44.9,8.6).rate,0.08703);
  assert.equal(tolls.tollRateB('A21',0.08703),0.08912);
  const result=tolls.computeTollFromSegments([{ref:'A21',segName:'A21',km:100,rate:0.08703,rawToll:8.703,free:false}],'B',null,[]);
  assert.equal(result.toll,8.9);
});
test('la classe non viene dedotta dal nome del veicolo',()=>{
  assert.equal(tolls.getVehicleTollClass({name:'SUV'}),'A');
  assert.equal(tolls.getVehicleTollClass({tollClass:'B'}),'B');
});
test('consumo misurato e andata e ritorno',()=>{
  Object.assign(tolls.state,{fuelMode:'fixed',fixedL100:4.2,fuelPrice:1.8,roundTrip:true,passengers:1,includeWear:false});
  const c=tolls.computeCost({urb:6,ext:5,aut:8,fuel:'benzina'},{km:88,min:104,toll:6.7,urbPct:0,extPct:0,autPct:100});
  assert.ok(Math.abs(c.fuelCost-13.3056)<1e-8);
  assert.equal(c.tollCost,13.4);
});
test('matrice ufficiale A7 2026',()=>{
  assert.equal(tolls.a7Quote(0,7,'A'),6.7);
  assert.equal(tolls.a7Quote(7,0,'B'),6.8);
  assert.equal(tolls.a7Quote(4,5,'A'),0.4);
  assert.equal(tolls.a7Quote(0,7,'5'),16.2);
  assert.equal(tolls.a7Quote('',7,'A'),null);
  assert.equal(tolls.a7Quote(3,3,'A'),null);
  assert.equal(tolls.a7Quote(0,8,'A'),null);
  for(const rows of Object.values(tolls.A7_MATRIX)){
    assert.equal(rows.length,7);
    rows.forEach((row,i)=>assert.equal(row.length,i+1));
  }
});
