# EcoWaze Italia — PWA

Progressive Web App installabile per calcolare e confrontare consumi reali, costo carburante e pedaggi autostradali in Italia, con apertura diretta su Waze.

## Struttura

```text
ecowaze-pwa/
├── index.html                # App principale (da ecowaze_italia (1).html)
├── manifest.json             # Web App Manifest installabile
├── sw.js                     # Service Worker (offline app-shell + fallback API)
├── README.md
└── icons/
    ├── favicon-64.png        # 64×64 (icona browser)
    ├── apple-touch-icon.png  # 180×180 (iOS Safari + header app)
    ├── icon-192.png          # 192×192 (any)
    ├── icon-512.png          # 512×512 (any)
    ├── icon-maskable-192.png # 192×192 (maskable, Android)
    └── icon-maskable-512.png # 512×512 (maskable, Android)
```

## Cosa è stato aggiunto

- **Manifest reale (`manifest.json`)** al posto del data-URI inline, con `id`, `start_url`, `scope`, `display: "standalone"`, descrizione italiana, categorie e icone `any` + `maskable`.
- **Icone PNG ad alta risoluzione** generate dal logo personalizzato (`64×64`, `180×180`, `192×192`, `512×512` e varianti `maskable` full-bleed).
- **Service Worker (`sw.js`)**:
  - Precache dell'app shell (`index.html`, `manifest.json`, icone) per funzionamento offline.
  - Strategia *network-first* per navigazione HTML e API esterne (`nominatim.openstreetmap.org`, `router.project-osrm.org`) con cache di fallback.
  - Pulizia automatica delle cache obsolete al cambio di versione (`APP_CACHE` / `API_CACHE`).
- **Meta `theme-color` dinamico** sincronizzato con tema chiaro/scuro e colore del veicolo selezionato.

## Test locale

Il Service Worker richiede `http://localhost` o `https://` (non funziona aprendo il file via `file://`).

```bash
cd ecowaze-pwa
python3 -m http.server 8080
```

Poi apri `http://localhost:8080` nel browser.

## Pubblicazione & Installazione

Carica l'intera cartella `ecowaze-pwa/` su qualsiasi hosting statico con HTTPS:
- **GitHub Pages** (branch `main`, cartella root)
- **Netlify** (drag & drop della cartella)
- **Vercel** (deploy statico senza build command)

Una volta online:
- **Android (Chrome)**: menu `⋮` → *Installa app* / *Aggiungi a schermata Home*.
- **iOS (Safari)**: *Condividi* → *Aggiungi alla schermata Home*.

> Nota: dopo modifiche future a `index.html`, `manifest.json` o `icons/`, incrementa il suffisso di `APP_CACHE` in `sw.js` (es. `ecowaze-italia-app-v2`).
