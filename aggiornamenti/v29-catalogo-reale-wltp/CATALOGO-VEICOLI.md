# Catalogo veicoli

Il catalogo è formato da `vehicle-catalog.js` e `vehicle-catalog-extra.js`. La versione 29 aggiunge 187 veicoli e 234 profili al catalogo già presente. Le date indicate nei nuovi dati sono quelle riportate come modello, se disponibili; non sono necessariamente l’anno di immatricolazione.

Le fonti indicate nel materiale comprendono alVolante, Motor1 Italia, Spritmonitor tramite Autohled, Carvago e altre prove o testimonianze. I dati non sono stati verificati indipendentemente. Le note distinguono rilevamenti parziali, campioni aggregati, autonomie e testimonianze. Le targhe personali non sono presenti nel materiale e si inseriscono manualmente.

## Consumi e alimentazioni

- I valori per ciclo sono urbano, extraurbano e autostrada. Se completi, EcoMove li pondera sulla distanza per tipo di strada.
- In assenza di un ciclo, il consumo medio indicato può essere usato come valore unico. Se manca anche la media, bisogna inserirla oppure completare i tre cicli.
- L’autonomia senza consumo non permette di ricavare kWh/100 km senza ulteriori dati. I valori espressi come limite sono conservati nelle note e richiedono un dato utilizzabile.
- Per il metano kg e m³ sono unità diverse. Il prezzo deve essere espresso nell’unità selezionata. Le emissioni per m³ usano un fattore volumetrico indicativo.
- Per i bifuel e i plug-in con dati separati si sceglie una modalità. Le stime delle modalità sono scenari separati. La ricarica elettrica non è aggiunta automaticamente al consumo di carburante della modalità plug-in.
- **Reale** identifica i consumi reali dichiarati nel materiale fornito; **Ideale WLTP** identifica un dato omologativo. La distinzione appare nella ricerca e nel dettaglio della modalità.
- Se il materiale riporta un intervallo o più valori per motorizzazioni aggregate, il dettaglio conserva l’intervallo e il calcolo usa la media aritmetica dei valori riportati. Per PHEV carica, scarica e WLTP sono profili distinti quando il testo fornisce i dati.
- I dati della versione 29 sono stati trascritti senza verifica indipendente. Alcune righe riuniscono più varianti; verifica che il profilo selezionato corrisponda al veicolo effettivo.
- Il costo dipende dal prezzo inserito. Nei mezzi con sola media aggregata il valore non descrive necessariamente il consumo del singolo percorso.

## Categoria pedaggio

Le classi A e B sono quelle a due assi già gestite da EcoMove. Per le voci A/B il catalogo propone A e segnala di verificare la classe. Verificare anche la categoria effettiva dei veicoli commerciali. I mezzi di classe superiore richiedono un calcolo dedicato.

## Manutenzione

Le righe del catalogo seguono l’ordine modello, riferimento, alimentazione, urbano, extraurbano, autostrada, medio, classe, gruppo opzionale e note. Il simbolo `-` indica un dato assente, `~` una stima e `<` un limite. Le righe con lo stesso gruppo rappresentano modalità dello stesso veicolo. Conservare l’ordine delle righe esistenti per mantenere stabili gli identificativi.

Eseguire `npm test` per verificare catalogo, unità, profili e calcoli.
