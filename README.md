# EcoMove

**Versione corrente · 29 — Catalogo consumi reali e WLTP**

PWA per confrontare percorsi, consumi e costi di viaggio in Italia.

## Novità della versione 29 · 26 dicembre 2026

- Aggiunti 187 veicoli e 234 profili di consumo dall’ultimo elenco fornito: 192 profili **Reale** e 42 **Ideale WLTP**.
- La qualità del dato compare nei risultati del catalogo, nella modalità selezionabile e nelle informazioni del veicolo.
- Per le plug-in sono separati, quando presenti, partenza con batteria carica, batteria scarica e dato WLTP. Sono profili distinti: il costo carburante non include automaticamente il costo della ricarica elettrica.
- Gli intervalli forniti sono conservati nelle note; per poter calcolare una cifra singola EcoMove usa il punto medio dell’intervallo. Il valore WLTP resta una stima omologativa e non viene presentato come consumo reale.
- I dati sono stati trascritti dall’elenco dell’utente e non verificati indipendentemente. Alcune righe raggruppano più motori/versioni: controlla le note e scegli un profilo coerente con l’auto effettiva.
- Aggiornata la cache PWA. Archivio in [aggiornamenti/v29-catalogo-reale-wltp](aggiornamenti/v29-catalogo-reale-wltp/VERSIONE.md).

## Novità della versione 28 · 26 dicembre 2026

- Il costo dell’energia usa consumo in L, kg, m³ o kWh per 100 km e il prezzo inserito nella stessa unità.
- Con un mix di strada rilevato dal motore, i consumi urbano, extraurbano e autostrada sono ponderati sui chilometri della tratta.
- Se il motore non distingue i tipi di strada, EcoMove ripiega sul consumo medio del veicolo e non applica la correzione di pressione basata su una composizione stradale sconosciuta.
- Pedaggi, energia, usura e accessi restano componenti distinte del totale. Prezzi e accessi devono essere inseriti o confermati dall’utente.
- Aggiornata la cache PWA.

L’automazione che legge i pedaggi da Waze senza avviare l’app non è supportata dalle interfacce pubblicate. La fattibilità e i limiti di precisione sono descritti in chat. L’analisi Waze non è aggiunta all’interfaccia EcoMove. Archivio in [aggiornamenti/v28-stima-energia](aggiornamenti/v28-stima-energia/VERSIONE.md).

## Novità della versione 27 · 24 dicembre 2026

- In **Aggiungi veicolo** trovi un catalogo ricercabile di 201 modelli e 210 modalità di alimentazione, ricavati dai dati forniti. Sono disponibili nome, data della prova, consumi e classe pedaggio indicata.
- Restano disponibili **Modifica auto** e l’inserimento manuale di nome, targa, anno, alimentazione, classe e consumi.
- In **Prezzo energia** puoi modificare alimentazione e consumi. Per i modelli bifuel e plug-in puoi cambiare modalità e conservare un prezzo distinto per ciascuna.
- Le unità sono L/100 km, kg/100 km, m³/100 km o kWh/100 km. Il prezzo usa la stessa unità. È disponibile anche l’inserimento in km/L per i carburanti liquidi.
- I consumi assenti restano vuoti. Quando manca un ciclo, si usa il consumo medio disponibile. Se manca anche quello, occorre inserirlo prima di calcolare. Le sole autonomie elettriche non sono convertite in consumi.
- La spiegazione della raccomandazione è ora nell’info cliccabile.
- Catalogo disponibile anche nella cache dell’app. I veicoli personali già salvati restano disponibili.

Le fonti e le note del catalogo sono descritte in [CATALOGO-VEICOLI.md](CATALOGO-VEICOLI.md). I dati sono stati trascritti dal materiale fornito, senza verifica indipendente. La targa va inserita dall’utente. Archivio in [aggiornamenti/v27-catalogo-veicoli](aggiornamenti/v27-catalogo-veicoli/VERSIONE.md).

## Novità della versione 26 · 24 dicembre 2026

- Confronto dei risultati con Google Maps e ViaMichelin. Nei dettagli di ogni percorso puoi registrare distanza, durata, pedaggi, energia e accessi indicati dalla fonte. Le differenze sono calcolate per la tratta di sola andata, quando applicabile.
- Per la A4 sono distinte le tariffe indicative dei gestori tra Torino, Novara Est, Milano, Brescia e Padova. Oltre la copertura disponibile il pedaggio resta parziale.
- Gli step sono ripartiti lungo la geometria per attribuire i chilometri ai gestori. OSRM non certifica l’assenza di pedaggi.
- Gli accessi urbani confermati si possono aggiungere separatamente per l’intero viaggio. A Milano è disponibile il collegamento al Comune per verificare Area C.
- La raccomandazione confronta costo e durata usando un valore convenzionale di 13,20 €/ora. Esclude i pedaggi parziali dalla scelta economica.
- I collegamenti a Google Maps privilegiano punti intermedi coerenti con la traccia disponibile. Maps può comunque ricalcolare il percorso.
- Aggiornata la cache PWA. Esegui `npm test` per i test automatici.

Il confronto e i limiti sono documentati in [CONFRONTO-STIME.md](CONFRONTO-STIME.md). EcoMove non legge automaticamente i dati privati o i risultati di Google Maps e ViaMichelin. I tempi dei motori pubblici non includono il traffico in tempo reale. Le tariffe geometriche restano stime, anche quando derivano da listini ufficiali.

Archivio del rilascio in [aggiornamenti/v26-confronto-percorsi](aggiornamenti/v26-confronto-percorsi/VERSIONE.md).

## Novità della versione 25 · 24 dicembre 2026

- Prezzo e consumo medio misurato sono salvati separatamente per ogni veicolo. Nei dettagli avanzati puoi scegliere il consumo misurato oppure i valori per tipo di strada.
- Per elettrico e metano si usano rispettivamente kWh e kg. Configura i consumi del veicolo e il prezzo della relativa unità prima di calcolare.
- Il calcolo pondera i consumi sulle distanze per tipo di strada. Il modello di pressione resta una stima e non sostituisce misurazioni reali.
- Il rilevamento delle barriere richiede una strada compatibile e uno step vicino. Le tariffe mancanti sono indicate come parziali.
- Per la A21 sono distinte le tariffe ITP e Autovia Padana. Il confine viene stimato dalla posizione della traccia.
- Un importo manuale è associato alla traccia e alla classe del veicolo. Gli importi salvati nelle versioni precedenti richiedono una nuova conferma.
- La cache PWA è aggiornata. I test automatici coprono consumi, unità, barriere, tariffe mancanti e importi manuali.

I pedaggi restano stime quando non sono disponibili importi ufficiali per il transito effettivo. Il calcolo non riceve prezzi o tempi da Google Maps. Il ritorno usa il doppio dell'andata e può differire dalla tariffa effettiva nella direzione opposta.

Esegui i test con `npm test`. La copia di questa versione è in [aggiornamenti/v25-pedaggi-consumi](aggiornamenti/v25-pedaggi-consumi/VERSIONE.md).

## Novità della versione 24 · 24 dicembre 2026

- Aggiunti package.json e il file render.yaml per avviare EcoMove come servizio Node su Render.
- Il server usa la porta fornita dall'hosting. TollGuru resta disattivato finché non è configurato un account API.
- La configurazione è pronta nel repository. Nessun servizio Render è stato creato e nessun preventivo a pagamento è stato richiesto.
- Il piano gratuito Render è indicato per prove e progetti personali. L'uso continuativo pubblico richiede la valutazione di capacità e costi.

Vedere [TOLLGURU.md](TOLLGURU.md) per i dettagli e [documentazione Render](https://render.com/docs/free) per i limiti del piano.

## Novità della versione 23 · 24 dicembre 2026

- Integrazione opzionale con TollGuru sulla geometria del percorso, per veicoli di classe A.
- Il server Node locale permette di richiedere una seconda stima e ripristinare il calcolo locale. La richiesta è avviata esplicitamente dall'utente.
- Il parser usa la risposta `route` della API Complete Polyline e gestisce gli importi mancanti senza trasformarli automaticamente in zero.
- GitHub Pages continua a utilizzare il calcolo locale. Il servizio esterno richiede un account, un piano API e un server. Non sono state eseguite chiamate reali con credenziali.
- I test automatici includono risposte simulate del fornitore.

Istruzioni in [TOLLGURU.md](TOLLGURU.md). Test con `node --test tests/*.cjs`.

## Novità della versione 22 · 24 dicembre 2026

- Integrata la matrice Milano Serravalle A7 del 1° gennaio 2026 per le classi A, B, 3, 4 e 5. Il calcolo del veicolo nell'app usa attualmente A e B.
- Quando il percorso principale rileva solo pedaggi A7, in Statistiche Nerd è disponibile la consultazione dei caselli. Selezionare ingresso e uscita effettivi, calcolare la tariffa e confermare con Salva €.
- La tariffa della matrice si riferisce alla A7. Le percorrenze interconnesse possono avere arrotondamenti diversi. La scelta dei caselli è manuale e va verificata.
- La delibera ART 91/2024, misura 3.2, prevede dati aperti sui pedaggi per ingresso, uscita e classe. Non è stata individuata una singola matrice nazionale completa e aggiornata.

Fonti [Matrice A7 2026](https://www.serravalle.it/uploads/pagine/MATRICE_OD_A7_-_2026-2022_Pedaggi_Delibera_ART.pdf) e [delibera ART 91/2024](https://www.autorita-trasporti.it/wp-content/uploads/2024/06/All.-A-delibera-n.-91_2024_signed.pdf).

Per la raccolta delle altre matrici e i criteri di verifica vedere [Dati pedaggi](DATI-PEDAGGI.md).

## Novità della versione 21 · 24 dicembre 2026

- In Approfondimento dati si può impostare il consumo medio misurato in L/100 km. In questa modalità il costo è distanza × consumo / 100 × prezzo al litro, senza ulteriori correzioni.
- Il dettaglio di consumo e pedaggi è raccolto sotto Riferimenti del percorso.
- Aggiornata la tariffa chilometrica indicativa A21 ITP Torino–Piacenza in pianura per le classi A e B. La classe non viene più dedotta dal nome del veicolo.
- I tempi provengono dal motore di routing e possono differire da quelli di ViaMichelin o Google Maps, specialmente per traffico, punto di partenza e percorso scelto.
- I pedaggi restano stime salvo i transiti documentati esplicitamente. La rete nazionale comprende sistemi aperti, chiusi e tariffe diverse per concessionario. Non è disponibile una matrice completa casello–casello per tutte le tratte e classi.

Fonti per le tariffe e il metodo

- [ITP A21, tariffe unitarie](https://www.itpspa.it/en/section-a21/toll-info/) e [comunicato 2026](https://www.itpspa.it/news-a21/comunicato-allutenza-tariffe-2026/).
- [Autostrade per l’Italia, calcolo del pedaggio](https://www.autostrade.it/it/servizi-al-cliente/pedaggio/come-si-calcola-il-pedaggio).

I chilometri della geometria stradale possono differire da quelli fatturati, che includono anche raccordi e bretelle. Verificare il prezzo finale presso il concessionario. Le classi con più di due assi non sono ancora modellate.

Esempio indicativo per il carburante, 88 km a 4,2 L/100 km e 1,80 €/L danno circa 6,65 €. Il prezzo al litro è modificabile nell'app.

Test automatici con `node --test tests/toll-regression.cjs`. Archivio del rilascio in `aggiornamenti/v21-costi-percorsi/`.

## Novità della versione 20

- Quattro indicatori separati e più leggibili per pedaggio, carburante, distanza e tempo.
- Rimossa la media dei consumi dalla testata. I riferimenti del percorso sono discreti e chiusi sotto il confronto Google Maps.
- Riconoscimento della A6 anche quando il motore usa E717. Continuità dei segnali di pedaggio sui tratti consecutivi della stessa autostrada.
- Riferimento documentato per Torino–Castelletto Stura, classe A, quando la traccia corrisponde ai caselli e non contiene altri pedaggi rilevati.
- Le indicazioni geografiche del corridoio non azzerano più un pedaggio calcolato. Le altre tratte restano stime basate sui dati disponibili.

La [Carta dei Servizi Asti-Cuneo 2026](https://www.asticuneo.it/wp-content/uploads/2026/04/Asti-Cuneo_Carta-dei-Servizi-2026_EN.pdf#page=21) riporta il transito Torino 351–Castelletto Stura 181 a 10,10 € in classe A. Le coordinate dei caselli sono approssimate. Il riferimento non viene applicato alla classe B o ad altre uscite.

Per eseguire i test usa node --test tests/toll-regression.cjs. Non è stato aggiunto un servizio AI esterno.

## Novità della versione 19

- Copertine EcoMove dedicate alla schermata Home, con icone per iPhone, Android e PWA.
- Immagine di anteprima per i collegamenti condivisi.
- I vecchi segnalibri possono conservare l’icona in cache. Dopo la pubblicazione, rimuovi il vecchio collegamento dalla Home e aggiungilo di nuovo dal browser.

## Novità della versione 18

- Nuovo nome EcoMove in interfaccia, condivisione, manifest e documentazione.
- Logo fornito integrato nella testata, nella finestra Info e nelle icone PWA, favicon e Apple Touch.
- Migrazione automatica delle preferenze e della cronologia già salvate sul dispositivo.
- Indirizzo GitHub Pages invariato.

## Novità della versione 17

- Controlli di coerenza su geometria, distanza, durata ed estremi dei percorsi. Se disponibili, preferenza per una tratta con pedaggio plausibile.
- Tappe Google Maps selezionate sui tratti che distinguono le alternative, lontano da svincoli e ritorni ravvicinati. Un solo punto autostradale come ultima possibilità, in un tratto lungo e con pedaggio. Maps può ricalcolare il percorso.
- Confronto facoltativo con chilometri e minuti inseriti da Google Maps. I dati restano sul dispositivo e non modificano le stime.
- Andata e ritorno sopra il calcolo, con usura, carpooling e pressione pneumatici in Approfondimento dati.
- Percorsi recenti al posto degli esempi predefiniti. Un unico menu per tema automatico, chiaro, scuro, festività, colori predefiniti e personalizzati.

## Archivio aggiornamenti

- [20 · Pedaggi e risultati](aggiornamenti/v20-pedaggi-risultati/VERSIONE.md) · 2026-12-24 · Indicatori e stime dei pedaggi.

- [19 · Copertina Home](aggiornamenti/v19-copertina-home/VERSIONE.md) · 2026-12-23 · Icone Home e anteprima.

- [18 · Identità EcoMove](aggiornamenti/v18-identita-ecomove/VERSIONE.md) · 2026-12-23 · Nuovo nome e logo.

- [17 · Percorsi e temi personalizzati](aggiornamenti/v17-precisione-temi/VERSIONE.md) · 2026-12-23 · Controlli dei percorsi, cronologia e temi.

- [16 · Tappe affidabili](aggiornamenti/v16-riferimenti-tappe/VERSIONE.md) · 2026-12-23 · Dettagli richiudibili e selezione delle tappe.

- [10 · Base](aggiornamenti/v10-base/VERSIONE.md) · 2026-12-22 · Versione di partenza del repository.
- [11 · Piemonte](aggiornamenti/v11-piemonte/VERSIONE.md) · 2026-12-22 · Prima revisione del motore viaggio.
- [12 · Italia nazionale](aggiornamenti/v12-nazionale/VERSIONE.md) · 2026-12-22 · Estensione del pianificatore.
- [13 · Google Maps Precisione](aggiornamenti/v13-google-maps/VERSIONE.md) · 2026-12-23 · Navigazione con più tappe.
- [14 · Luoghi recenti](aggiornamenti/v14-cronologia/VERSIONE.md) · 2026-12-23 · Ricerca più rapida.
- [15 · Festività](aggiornamenti/v15-festivita/VERSIONE.md) · 2026-12-23 · Ritorno al layout essenziale.

Ogni cartella contiene il codice della versione, la descrizione delle modifiche e un’anteprima del layout. Le icone sono condivise nella cartella icons. Le date delle versioni locali indicano il giorno di preparazione.

## Avvio

Servi la cartella tramite HTTPS o localhost. Per GitHub Pages pubblica la radice del repository. Il service worker usa la cache v20.

## Limiti dei dati

Le distanze e le durate provengono dai servizi di routing disponibili. I pedaggi restano stime basate sulle regole esistenti. I servizi pubblici richiedono verifica di disponibilità e condizioni prima dell’uso in produzione.

Google Maps non restituisce i dati di navigazione attraverso i normali link. Per un’integrazione automatica occorre un progetto Google Maps Platform con Routes API, credenziali e fatturazione configurate. Il confronto manuale funziona senza queste credenziali. Il tempo di andata e ritorno è una stima del doppio dell’andata.

## Aggiornamenti futuri

Per ogni modifica aggiorna il numero di versione e questo riepilogo. Salva codice, data, descrizione e, quando possibile, screenshot in una nuova cartella sotto aggiornamenti.
