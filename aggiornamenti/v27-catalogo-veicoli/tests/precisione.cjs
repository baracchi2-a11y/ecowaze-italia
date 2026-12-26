const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const elements = new Map(), storage = new Map();
function element(id) {
  if (!elements.has(id)) elements.set(id, {value:'', textContent:'', style:{}, checked:false, disabled:false,
    appendChild(){}, addEventListener(){}, classList:{add(){},remove(){},toggle(){}}});
  return elements.get(id);
}
const context = vm.createContext({
  document:{getElementById:element,createElement:()=>element('option'),addEventListener(){}}, window:{}, navigator:{userAgent:''},
  localStorage:{getItem:k=>storage.get(k) ?? null,setItem:(k,v)=>storage.set(k,v)},
  URL, URLSearchParams, Math, Date, Map, Set, Number, Array, Object, String, Boolean, JSON,
  setTimeout, clearTimeout
});
const script = html.split('<script>')[1].split('</script>')[0].replace(
  "document.addEventListener('DOMContentLoaded', init);",
  'globalThis.api={state,getEnergyUnit,syncEnergyProfile,saveEnergyProfile,computeCost,getStepRate,computeTollFromSegments,detectCrossedBarriers,validateRouteCandidate,routeTollOverrideKey,getActiveTollOverride};'
);
vm.runInContext(script, context);
const a = context.api;

test('prezzi e consumi misurati restano separati per veicolo', () => {
  a.state.vehicles = [
    {id:'a',fuel:'Benzina',urb:6,ext:5,aut:7},
    {id:'b',fuel:'Diesel',urb:5,ext:4,aut:6}
  ];
  a.state.legacyFuelPrice = 1.8;
  a.state.legacyFuelPrefs = {};
  a.state.energyProfiles = {};
  a.state.selectedVehicleId = 'a';
  a.syncEnergyProfile();
  a.state.fuelPrice = 1.91; a.state.fuelMode = 'fixed'; a.state.fixedL100 = 4.7;
  a.saveEnergyProfile();
  a.state.selectedVehicleId = 'b'; a.syncEnergyProfile();
  assert.equal(a.state.fuelMode, 'roads');
  a.state.fuelPrice = 1.72; a.saveEnergyProfile();
  a.state.selectedVehicleId = 'a'; a.syncEnergyProfile();
  assert.equal(a.state.fuelPrice, 1.91);
  assert.equal(a.state.fixedL100, 4.7);
  assert.equal(a.state.fuelMode, 'fixed');
});

test('elettrico e metano usano unità proprie e non ereditano il prezzo al litro', () => {
  a.state.vehicles = [{id:'ev',fuel:'Elettrico',urb:15,ext:16,aut:20,energyUnit:'kWh'}];
  a.state.selectedVehicleId = 'ev'; a.state.energyProfiles = {};
  a.syncEnergyProfile();
  assert.equal(a.state.fuelPrice, null);
  assert.equal(a.getEnergyUnit({fuel:'Metano'}), 'kg');
  Object.assign(a.state,{fuelPrice:0.30,fuelMode:'roads',roundTrip:false,includeWear:false,passengers:1,tireMode:'standard'});
  const c=a.computeCost(a.state.vehicles[0],{km:100,min:60,toll:0,urbPct:0,extPct:0,autPct:100});
  assert.equal(c.unit,'kWh'); assert.equal(c.liters,20);
  assert.equal(c.fuelCost,6);
});

test('consumo ponderato normalizza percentuali e usa prezzo effettivo', () => {
  Object.assign(a.state,{fuelPrice:1.9,fuelMode:'roads',roundTrip:false,includeWear:false,passengers:1,tireMode:'standard'});
  const c=a.computeCost({fuel:'Benzina',urb:6,ext:4,aut:8},{km:100,min:90,toll:2,urbPct:20,extPct:20,autPct:40});
  assert.equal(c.kmU+c.kmE+c.kmA,100);
  assert.equal(c.liters,6.5);
  assert.ok(Math.abs(c.fuelCost-12.35)<1e-9);
});

test('tariffa sconosciuta resta parziale e non viene trasformata in zero gratuito', () => {
  assert.equal(a.getStepRate('A999',45,8).unknown,true);
  assert.equal(a.getStepRate('A21',45,10).rate,0.07968);
  const seg={ref:'A999',segName:'A999',km:10,rate:0,rawToll:0,free:false,unknown:true};
  const t=a.computeTollFromSegments([seg],'A',null,[]);
  assert.equal(t.incomplete,true);
  const p={isVerifiedComplete:true,km:10,min:10,segments:[seg],crossedBarriers:[],paidKm:10};
  assert.equal(a.validateRouteCandidate(p,'toll','A',null).tollStatus,'partial');
  assert.equal(a.validateRouteCandidate(p,'toll_free','A',null).valid,false);
});

test('una barriera vicina su un’altra strada non viene conteggiata', () => {
  const coords=[[7.7359,45.144],[7.7359,45.147]];
  const steps=[{ref:'A4',lat:45.1454,lon:7.7359,cumHwKm:1,hasTollSignal:true}];
  assert.equal(a.detectCrossedBarriers(coords,steps,new Set(['A4']),true).length,0);
  steps[0].ref='A55';
  assert.equal(a.detectCrossedBarriers(coords,steps,new Set(['A55']),true).length,1);
  steps[0].hasTollSignal=false;
  assert.equal(a.detectCrossedBarriers(coords,steps,new Set(['A55']),true).length,0);
});

test('pedaggio manuale associato alla geometria e alla classe', () => {
  const r={origin:{lat:45,lon:7},dest:{lat:45.2,lon:7.8},parsedHw:{geometry:[[7,45],[7.8,45.2]]}};
  a.state.tollClass='A'; a.state.tollOverrides={};
  const key=a.routeTollOverrideKey(r);
  a.state.tollOverrides[key]=6.7;
  assert.equal(a.getActiveTollOverride(r),6.7);
  const other={...r,parsedHw:{geometry:[[7,45],[7.2,45.3],[7.8,45.2]]}};
  assert.equal(a.getActiveTollOverride(other),null);
  a.state.tollClass='B';
  assert.equal(a.getActiveTollOverride(r),null);
});
