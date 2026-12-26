const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.join(__dirname,'..');
const catalog=require(path.join(root,'vehicle-catalog.js'));
const list=globalThis.ECOMOVE_CATALOG;
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const script=html.split('<script>')[1].split('</script>')[0].replace(
  "document.addEventListener('DOMContentLoaded', init);",
  'globalThis.api={state,vehicleMode,vehicleProfileKey,getActiveVehicle,getEnergyUnit,hasRoadConsumption,syncEnergyProfile,saveEnergyProfile,computeCost};'
);
const el={value:'',textContent:'',style:{},appendChild(){},classList:{add(){},remove(){},toggle(){}}};
const ctx=vm.createContext({document:{getElementById:()=>el,createElement:()=>({...el}),addEventListener(){}},
  window:{},navigator:{userAgent:''},localStorage:{getItem(){return null},setItem(){}},
  URL,URLSearchParams,Math,Date,Map,Set,Number,Array,Object,String,Boolean,JSON,setTimeout,clearTimeout});
vm.runInContext(script,ctx);
const a=ctx.api;

test('catalogo con identificativi unici, unità e valori validi',()=>{
  assert.ok(list.length>=200);
  assert.equal(new Set(list.map(v=>v.id)).size,list.length);
  for(const v of list)for(const m of v.modes){
    assert.ok(['L','kg','m³','kWh'].includes(m.energyUnit));
    for(const n of [m.urb,m.ext,m.aut,m.avg])assert.ok(n===null||(Number.isFinite(n)&&n>=0.1&&n<=100),v.name);
    assert.ok(m.source);
  }
});
test('bifuel e plug-in conservano modalità distinte',()=>{
  const d=list.find(v=>v.name==='Dacia Duster 1.0 TCe Eco-G');
  assert.deepEqual(d.modes.map(m=>m.fuel),['GPL','Benzina']);
  const p=list.find(v=>v.name.includes('Ford Kuga 2.5 Plug-in'));
  assert.deepEqual(p.modes.map(m=>m.energyUnit),['L','kWh']);
  const m=a.vehicleMode({...p,activeMode:1});
  assert.equal(a.getEnergyUnit(m),'kWh');
  assert.notEqual(a.vehicleProfileKey(m),a.vehicleProfileKey(a.vehicleMode(p)));
});
test('autonomia e limiti non diventano consumi misurati',()=>{
  const ev=list.find(v=>v.name==='Tesla Model Y Long Range').modes[0];
  assert.equal(ev.avg,null);assert.equal(a.hasRoadConsumption(ev),false);
  const np=list.find(v=>v.name.includes('Fiat Panda 0.9 TwinAir 80')).modes[0];
  assert.equal(np.energyUnit,'m³');assert.equal(np.urb,null);
  assert.match(np.note,/7.69/);
});
test('prezzi separati per alimentazione e consumi mancanti non inventati',()=>{
  const v={...list.find(v=>v.name.includes('Ford Kuga 2.5 Plug-in')),activeMode:0};
  Object.assign(a.state,{vehicles:[v],selectedVehicleId:v.id,energyProfiles:{},legacyFuelPrefs:{},legacyVehicleId:null});
  a.syncEnergyProfile();a.state.fuelPrice=1.8;a.saveEnergyProfile();
  v.activeMode=1;a.syncEnergyProfile();
  assert.equal(a.state.fuelPrice,null);
  assert.equal(a.state.fuelMode,'roads');assert.equal(a.state.fixedL100,24.39);
  a.state.fuelPrice=0.3;a.saveEnergyProfile();
  v.activeMode=0;a.syncEnergyProfile();assert.equal(a.state.fuelPrice,1.8);
  const ev=list.find(x=>x.name==='Tesla Model Y Long Range');
  a.state.vehicles=[ev];a.state.selectedVehicleId=ev.id;a.syncEnergyProfile();
  assert.equal(a.state.fuelMode,'fixed');assert.equal(a.state.fixedL100,0);
});
test('metano volumetrico usa prezzo per metro cubo',()=>{
  const v={fuel:'Metano',energyUnit:'m³',urb:8,ext:8,aut:8};
  Object.assign(a.state,{fuelPrice:1.2,fuelMode:'roads',roundTrip:false,includeWear:false,passengers:1,accessCost:null,tireMode:'standard'});
  const c=a.computeCost(v,{km:100,min:60,toll:0,urbPct:0,extPct:0,autPct:100});
  assert.equal(c.unit,'m³');assert.ok(Math.abs(c.fuelCost-9.6)<1e-8);
});
test('vecchi dati elettrici senza unità non sono trattati come kWh',()=>{
  assert.equal(a.hasRoadConsumption({fuel:'Elettrico',urb:6,ext:5,aut:7}),false);
});
