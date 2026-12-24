# EcoMove 25 — Pedaggi e consumi

Data 24 dicembre 2026

## Modifiche rispetto alla versione 24

- Profili di prezzo e consumo separati per veicolo, con migrazione delle preferenze precedenti.
- Consumi in L, kg o kWh per 100 km secondo l'alimentazione.
- Ponderazione dei consumi per distanza effettiva nelle tre categorie stradali.
- Rilevamento delle barriere limitato a strade compatibili e vicine alla traccia.
- Tariffe A21 distinte fra ITP e Autovia Padana, usando la posizione stimata del cambio gestore.
- Tariffe assenti evidenziate come parziali. Gli importi manuali sono legati alla geometria e alla classe.
- Cache PWA v25 e nuovi test in tests/precisione.cjs.

## Limiti

Non è disponibile una matrice completa nazionale. Le stime dipendono dalla geometria e dai dati tariffari disponibili. I valori manuali delle versioni precedenti vanno riconfermati. Il ritorno è stimato come identico all'andata. Google Maps non fornisce all'app i propri dati di costo.

Fonti tariffarie A21 e A7 in DATI-PEDAGGI.md. Test eseguiti con Node tramite npm test.
