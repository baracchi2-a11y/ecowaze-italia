# Confronto delle stime · versione 26

## Prova Torino–Milano del 24 dicembre 2026

Le letture dei pianificatori pubblici sono indicative. Sono stati usati i centri di Torino e Milano, con indirizzi e punti agganciati alla rete che possono differire tra servizi. Traffico, veicolo e percorso selezionato possono cambiare i risultati.

| Sistema | Distanza | Durata | Note |
| --- | ---: | ---: | --- |
| Google Maps | circa 142 km | 1 h 54 min | Lettura dal pianificatore pubblico con traffico |
| ViaMichelin | circa 142,9 km | 1 h 48 min | 88,8 miglia convertite in km, veicolo Clio V benzina a 1,96 €/L |
| Valhalla, percorso principale | 145,53 km | 123,25 min | Risposta del motore pubblico, senza traffico live |
| Valhalla, evita pedaggi | 154,36 km | 198,37 min | Risposta del motore pubblico, senza traffico live |
| OSRM | 142,24 km | 102,31 min | Risposta del motore pubblico, senza verifica dei pedaggi |

Nel dettaglio ViaMichelin il costo mostrato era 17,84 € di carburante, 19,40 € di pedaggi e 7,50 € di accesso urbano a Milano, per 44,74 € complessivi. I 26,90 € della voce pedaggi e accessi non corrispondevano ai soli pedaggi autostradali. L’accesso urbano dipende da orari, veicolo ed esenzioni.

Per la richiesta Valhalla il calcolo locale stimava 16,90 € di pedaggi, con un esempio di consumi che produceva 19,27 € di carburante. Le differenze rispetto a ViaMichelin non costituiscono una misura di errore a percorso identico. Il calcolo locale non dispone delle distanze convenzionali e delle matrici complete di tutti i gestori.

## Come funziona EcoMove

- Distanza e durata provengono dal motore di instradamento disponibile. Le risposte pubbliche usate non forniscono il traffico in tempo reale di Google.
- I consumi dipendono da veicolo, prezzo dell’energia, tipo di strada o consumo medio misurato. Il valore per tipo di strada è un modello. La pressione è una correzione indicativa.
- I pedaggi possono provenire da una matrice documentata, da un importo confermato dall’utente o da una stima per tratte. Una copertura insufficiente produce un costo parziale.
- Gli accessi urbani sono separati e vengono aggiunti solo quando inseriti. In caso di andata e ritorno l’importo di accesso deve comprendere l’intero viaggio.
- La raccomandazione usa costo più 0,22 € per minuto. È una preferenza convenzionale, non una tariffa del servizio. I costi parziali sono esclusi dalla raccomandazione.
- Nel confronto manuale seleziona la fonte e inserisci i valori della stessa tratta. Il confronto non trasferisce dati da Google o ViaMichelin e non garantisce che i percorsi coincidano.
- I punti intermedi per Google Maps sono selezionati dalla traccia. Google può ricalcolare il percorso e supporta un numero limitato di punti nei link.

## Fonti

- [Google Maps URLs](https://developers.google.com/maps/documentation/urls/get-started) e [Google Routes, traffico](https://developers.google.com/maps/documentation/routes/config_trade_offs)
- [ViaMichelin, pianificatore](https://www.viamichelin.com/routes)
- [Valhalla, API](https://valhalla.github.io/valhalla/api/turn-by-turn/api-reference/) e [OSRM, API](https://project-osrm.org/docs/v5.24.0/api/)
- [SATAP, A4](https://www.satapweb.it/info-pedaggio-a4/), [Autostrade per l’Italia, carta dei servizi](https://www.autostrade.it/documents/10279/42590885/0163BV6_Carta_servizi_Settembre15_1_82.pdf?item=emergenze) e [A4 Brescia–Padova](https://www.autobspd.it/documents/d/a4-brescia-padova/a4_carta_servizi26_brochure_ita_dgt_lr-pdf)
- [Comune di Milano, Area C](https://www.comune.milano.it/argomenti/mobilita/area-c)

Le richieste di prova ai motori pubblici hanno usato origine 45.068375, 7.683066 e destinazione 45.463618, 9.188116. Sono coordinate indicative dei centri. I risultati possono variare con gli aggiornamenti della rete.
