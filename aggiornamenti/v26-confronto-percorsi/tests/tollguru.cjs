const test = require('node:test');
const assert = require('node:assert/strict');
const { makePolylineRequest, normalizeQuote } = require('../tollguru.cjs');
const { createServer } = require('../server.cjs');

test('traccia OSM in ordine latitudine, longitudine', () => {
  const p = makePolylineRequest([[7.6,45.0],[7.7,45.1]], 'A');
  assert.equal(p.path, '45.000000,7.600000|45.100000,7.700000');
  assert.equal(p.mapProvider, 'osm');
  assert.throws(() => makePolylineRequest([[7,45],[8,46]], 'B'));
  assert.throws(() => makePolylineRequest([[7,45],[8,100]], 'A'));
});
test('risposta polyline con route singolare e caselli', () => {
  const q = normalizeQuote({status:'OK',summary:{currency:'EUR'},route:{
    hasTolls:true, costs:{minimumTollCost:6.7,tag:6.7,cash:null},
    tolls:[{type:'ticketSystem1',start:{name:'A'},end:{name:'B'},tagCost:6.7}]
  }});
  assert.equal(q.amount, 6.7);
  assert.equal(q.tolls[0].start.name, 'A');
  assert.equal(q.costs.cash, null);
});
test('importi mancanti o valuta diversa non diventano zero', () => {
  assert.throws(() => normalizeQuote({status:'OK',summary:{currency:'USD'},route:{}}));
  assert.throws(() => normalizeQuote({status:'OK',summary:{currency:'EUR'},route:{hasTolls:true,tolls:[]}}));
  assert.equal(normalizeQuote({status:'OK',summary:{currency:'EUR'},route:{hasTolls:false,tolls:[]}}).amount,0);
});
test('richiesta al fornitore simulata', async () => {
  let sent;
  const server = createServer({apiKey:'test',fetchImpl:async (url, opts) => {
    sent = JSON.parse(opts.body);
    return {ok:true,json:async()=>({status:'OK',summary:{currency:'EUR'},route:{
      hasTolls:true,costs:{minimumTollCost:8.4},tolls:[]
    }})};
  }});
  await new Promise(resolve => server.listen(0,'127.0.0.1',resolve));
  try {
    const response = await fetch('http://127.0.0.1:'+server.address().port+'/api/tollguru/quote',{
      method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({geometry:[[7.6,45],[7.7,45.1]],vehicleClass:'A'})
    });
    assert.equal(response.status,200);
    assert.equal((await response.json()).amount,8.4);
    assert.equal(sent.vehicle.type,'2AxlesAuto');
  } finally { await new Promise(resolve => server.close(resolve)); }
});
