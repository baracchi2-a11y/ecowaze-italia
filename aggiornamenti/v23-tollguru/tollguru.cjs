// Conversione della risposta Complete Polyline di TollGuru per EcoMove.
const finiteMoney = value => typeof value === 'number' && Number.isFinite(value) && value >= 0 ? value : null;

function makePolylineRequest(geometry, vehicleClass) {
  if (vehicleClass !== 'A' || !Array.isArray(geometry) || geometry.length < 2) throw Error('Traccia o classe non supportata');
  const path = geometry.map(p => {
    if (!Array.isArray(p) || p.length < 2 || !Number.isFinite(p[0]) || !Number.isFinite(p[1]) ||
        Math.abs(p[0]) > 180 || Math.abs(p[1]) > 90) throw Error('Coordinate non valide');
    return p[1].toFixed(6) + ',' + p[0].toFixed(6);
  }).join('|');
  return { mapProvider: 'osm', path, vehicle: { type: '2AxlesAuto' } };
}

function normalizeQuote(raw) {
  if (!raw || String(raw.status).toLowerCase() !== 'ok' || !raw.route || raw.summary?.currency !== 'EUR')
    throw Error('Risposta TollGuru non utilizzabile in euro');
  const route = raw.route, costs = route.costs || {};
  const choices = [
    ['minimo', costs.minimumTollCost], ['tag', costs.tag], ['contanti', costs.cash],
    ['targa', costs.licensePlate]
  ];
  const choice = choices.find(([, v]) => finiteMoney(v) !== null);
  const tolls = Array.isArray(route.tolls) ? route.tolls : [];
  if (!choice && !(route.hasTolls === false && Array.isArray(route.tolls) && !tolls.length))
    throw Error('Importo del pedaggio non disponibile');
  const point = p => p && typeof p === 'object' ? {
    name: p.name || null, road: p.road || null,
    lat: Number.isFinite(p.lat) ? p.lat : null, lng: Number.isFinite(p.lng) ? p.lng : null
  } : null;
  return {
    provider: 'TollGuru', currency: 'EUR', amount: choice ? choice[1] : 0,
    payment: choice ? choice[0] : 'nessun pedaggio rilevato',
    costs: { tag: finiteMoney(costs.tag), cash: finiteMoney(costs.cash), licensePlate: finiteMoney(costs.licensePlate) },
    tolls: tolls.map(t => ({
      type: t.type || null, name: t.name || null, road: t.road || t.start?.road || t.end?.road || null,
      start: point(t.start), end: point(t.end), lat: Number.isFinite(t.lat) ? t.lat : null,
      lng: Number.isFinite(t.lng) ? t.lng : null, tag: finiteMoney(t.tagCost),
      cash: finiteMoney(t.cashCost), licensePlate: finiteMoney(t.licensePlateCost)
    }))
  };
}
module.exports = { makePolylineRequest, normalizeQuote };
