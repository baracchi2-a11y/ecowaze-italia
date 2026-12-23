# Versione 17 — Percorsi e temi personalizzati

Data · 2026-12-23

## Modifiche rispetto alla versione 16

- Validazione di geometria, estremi, distanza e durata. Se disponibile, selezione di una tratta con pedaggio plausibile.
- Tappe selezionate per distinguere percorsi diversi, lontano da svincoli e punti di ritorno. In assenza di alternative sicure è ammessa una sola tappa interna a un lungo tratto autostradale con pedaggio.
- Confronto manuale facoltativo con i dati mostrati da Google Maps, memorizzato sul dispositivo.
- Andata e ritorno sopra il pulsante di calcolo. Pressione pneumatici, carpooling e usura in Approfondimento dati.
- Cronologia dei percorsi calcolati al posto degli esempi. Menu unico per i temi e i colori personalizzati.

## Verifica e limiti

Su una prova Torino–Volpiano il motore Valhalla ha restituito 29,749 km e circa 37,7 minuti per la variante con pedaggio. Google Maps può scegliere un percorso differente. I link non forniscono all’app dati di ritorno. Per l’importazione automatica occorrono credenziali e fatturazione della Routes API. Il ritorno usa una stima ×2.

## File

index.html, sw.js, manifest.json e README.md sono copie di questa versione. layout.png mostra un’anteprima del layout. Le icone sono condivise nella cartella icons alla radice.
