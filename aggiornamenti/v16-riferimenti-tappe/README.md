# EcoWaze Italia

**Versione corrente · 16 — Tappe affidabili**

PWA per confrontare percorsi, consumi e costi di viaggio in Italia.

## Novità della versione 16

- Decorazione natalizia con albero e neve sul pulsante di calcolo.
- Riferimenti del percorso richiudibili, nascosti all’apertura.
- Dettagli dei pedaggi disponibili tramite Info pedaggio.
- Google Maps riceve tappe selezionate con maggiore prudenza. Per tragitti brevi o punti ambigui viene preferito il collegamento diretto.
- Esclusione delle rampe e dei tratti autostradali dalla selezione delle tappe Valhalla. Google Maps può comunque ricalcolare il percorso.

## Archivio aggiornamenti

- [16 · Tappe affidabili](aggiornamenti/v16-riferimenti-tappe/VERSIONE.md) · 2026-12-23 · Dettagli richiudibili e selezione delle tappe.

- [10 · Base](aggiornamenti/v10-base/VERSIONE.md) · 2026-12-22 · Versione di partenza del repository.
- [11 · Piemonte](aggiornamenti/v11-piemonte/VERSIONE.md) · 2026-12-22 · Prima revisione del motore viaggio.
- [12 · Italia nazionale](aggiornamenti/v12-nazionale/VERSIONE.md) · 2026-12-22 · Estensione del pianificatore.
- [13 · Google Maps Precisione](aggiornamenti/v13-google-maps/VERSIONE.md) · 2026-12-23 · Navigazione con più tappe.
- [14 · Luoghi recenti](aggiornamenti/v14-cronologia/VERSIONE.md) · 2026-12-23 · Ricerca più rapida.
- [15 · Festività](aggiornamenti/v15-festivita/VERSIONE.md) · 2026-12-23 · Ritorno al layout essenziale.

Ogni cartella contiene il codice della versione, la descrizione delle modifiche e un’anteprima del layout. Le icone sono condivise nella cartella icons. Le date delle versioni locali indicano il giorno di preparazione.

## Avvio

Servi la cartella tramite HTTPS o localhost. Per GitHub Pages pubblica la radice del repository. Il service worker usa la cache v16.

## Limiti dei dati

Le distanze e le durate provengono dai servizi di routing disponibili. I pedaggi restano stime basate sulle regole esistenti. I servizi pubblici richiedono verifica di disponibilità e condizioni prima dell’uso in produzione.

## Aggiornamenti futuri

Per ogni modifica aggiorna il numero di versione e questo riepilogo. Salva codice, data, descrizione e, quando possibile, screenshot in una nuova cartella sotto aggiornamenti.
