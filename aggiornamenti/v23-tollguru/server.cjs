// Avvio opzionale EcoMove con preventivi TollGuru sulla stessa origine.
const http = require('node:http');
const fs = require('node:fs/promises');
const path = require('node:path');
const { makePolylineRequest, normalizeQuote } = require('./tollguru.cjs');

function createServer({ apiKey = process.env.TOLLGURU_API_KEY, fetchImpl = globalThis.fetch } = {}) {
  const json = (res, status, data) => {
    res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(data));
  };
  const files = new Map([
    ['/', ['index.html', 'text/html; charset=utf-8']],
    ['/index.html', ['index.html', 'text/html; charset=utf-8']],
    ['/sw.js', ['sw.js', 'text/javascript; charset=utf-8']],
    ['/manifest.json', ['manifest.json', 'application/manifest+json']]
  ]);
  return http.createServer(async (req, res) => {
    const url = new URL(req.url, 'http://localhost');
    if (req.method === 'GET' && url.pathname === '/api/tollguru/status')
      return json(res, 200, { available: Boolean(apiKey) });
    if (req.method === 'POST' && url.pathname === '/api/tollguru/quote') {
      if (!apiKey) return json(res, 503, { error: 'TollGuru non configurato' });
      let body = '';
      try {
        for await (const chunk of req) {
          body += chunk;
          if (body.length > 2000000) return json(res, 413, { error: 'Traccia troppo grande' });
        }
        const input = JSON.parse(body);
        const payload = makePolylineRequest(input.geometry, input.vehicleClass);
        const response = await fetchImpl('https://apis.tollguru.com/toll/v2/complete-polyline-from-mapping-service', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'x-api-key': apiKey },
          body: JSON.stringify(payload),
          signal: AbortSignal.timeout(30000)
        });
        if (!response.ok) return json(res, 502, { error: 'TollGuru non ha restituito un preventivo' });
        return json(res, 200, normalizeQuote(await response.json()));
      } catch (error) {
        return json(res, 502, { error: 'Traccia o risposta TollGuru non utilizzabile' });
      }
    }
    let file = files.get(url.pathname);
    if (!file && /^\/icons\/[a-zA-Z0-9-]+\.png$/.test(url.pathname))
      file = [url.pathname.slice(1), 'image/png'];
    if (req.method !== 'GET' || !file) return json(res, 404, { error: 'Pagina non trovata' });
    try {
      const content = await fs.readFile(path.join(__dirname, file[0]));
      res.writeHead(200, { 'Content-Type': file[1] });
      res.end(content);
    } catch { json(res, 404, { error: 'File non trovato' }); }
  });
}
if (require.main === module) {
  const port = Number(process.env.PORT) || 3000;
  createServer().listen(port, '127.0.0.1', () => console.log('EcoMove disponibile su http://localhost:' + port));
}
module.exports = { createServer };
