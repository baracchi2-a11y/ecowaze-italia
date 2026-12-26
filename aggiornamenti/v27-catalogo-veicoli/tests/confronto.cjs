const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const script = html.split('<script>')[1].split('</script>')[0].replace(
  "document.addEventListener('DOMContentLoaded', init);",
  'globalThis.api={state,computeCost,chooseEconomicRoute,getStepRate,tollRateB,scaledShapeParts,validateRouteCandidate,osrmNavigationSegments,buildReliableGoogleUrl};'
);
const element = {appendChild(){},classList:{add(){},remove(){},toggle(){}},style:{},addEventListener(){}};
const context = vm.createContext({
  document:{getElementById:()=>element,createElement:()=>({...element}),addEventListener(){}},
  window:{},navigator:{userAgent:''},localStorage:{getItem(){return null},setItem(){}},
  URL,URLSearchParams,Math,Date,Map,Set,Number,Array,Object,String,Boolean,JSON,setTimeout,clearTimeout
});
vm.runInContext(script, context);
const a = context.api;

test('A4 distingue gestori e classi nelle sezioni documentate', () => {
  for (const [lon,rate,rateB] of [[7.8,0.13794,0.14130],[8.8,0.14155,0.14499],[9.5,0.07869,0.08054]]) {
    const r=a.getStepRate('A4',45.4,lon);
    assert.equal(r.rate,rate);
    assert.equal(a.tollRateB('A4',r.rate),rateB);
  }
  assert.equal(a.getStepRate('A4',45.5,12.5).unknown,true);
});

test('la distanza dello step è ripartita lungo la geometria', () => {
  const parts=a.scaledShapeParts([[8,45],[8.1,45],[8.3,45]],30,{lat:45,lon:8});
  assert.equal(parts.length,2);
  assert.ok(Math.abs(parts.reduce((n,p)=>n+p.km,0)-30)<1e-8);
  assert.ok(parts[0].lon<parts[1].lon);
  assert.equal(a.scaledShapeParts([],7,{lat:45,lon:8})[0].km,7);
});

test('OSRM non certifica l’assenza di pedaggi', () => {
  const p={provider:'OSRM',isVerifiedComplete:true,km:10,min:10,segments:[],
    crossedBarriers:[],paidKm:0,hasTollFlag:false,hasTollManeuver:false};
  assert.equal(a.validateRouteCandidate(p,'toll_free','A',null).valid,false);
  assert.equal(a.validateRouteCandidate(p,'any','A',null).tollStatus,'partial');
});

test('la raccomandazione considera tempo e costo ed esclude importi parziali', () => {
  const options=[
    {key:'cheap',available:true,tollStatus:'estimated',c:{total:10,min:100}},
    {key:'fast',available:true,tollStatus:'estimated',c:{total:15,min:50}},
    {key:'partial',available:true,tollStatus:'partial',c:{total:1,min:10}}
  ];
  assert.equal(a.chooseEconomicRoute(options).key,'fast');
  assert.equal(a.chooseEconomicRoute(options,0).key,'cheap');
  assert.equal(a.chooseEconomicRoute([options[2]]),null);
});

test('accessi per viaggio non raddoppiano con andata e ritorno', () => {
  Object.assign(a.state,{fuelPrice:2,fuelMode:'fixed',fixedL100:5,roundTrip:true,
    includeWear:false,passengers:2,tireMode:'standard',accessCost:7.5});
  const c=a.computeCost({fuel:'Benzina',urb:5,ext:5,aut:5},
    {km:100,min:60,toll:10,urbPct:0,extPct:0,autPct:100});
  assert.equal(c.fuelCost,20);
  assert.equal(c.tollCost,20);
  assert.equal(c.accessCost,7.5);
  assert.equal(c.total,47.5);
  assert.equal(c.perPax,23.75);
});

test('i collegamenti non inventano tappe in assenza di segmenti', () => {
  const url=new URL(a.buildReliableGoogleUrl({geometry:[[8,45],[9,45]],navSegments:[]},
    {lat:45,lon:8},{lat:45,lon:9},false,false,null));
  assert.equal(url.searchParams.has('waypoints'),false);
  assert.equal(url.searchParams.get('destination'),'45.000000,9.000000');
});
