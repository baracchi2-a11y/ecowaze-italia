# EcoWaze Italia — navigazione

La ricerca copre le regioni italiane disponibili ai servizi cartografici utilizzati. Il calcolo economico resta quello del progetto originale.

## Google Maps
- Link unico: fino a 9 tappe intermedie selezionate dalla geometria, dove supportate.
- Tratti dettagliati: suddivisione con fino a 9 tappe per link.
- Tratti mobili: suddivisione con fino a 3 tappe per link.

Google Maps può ricalcolare tra le tappe o ignorarle su prodotti che non le supportano. Non è possibile imporre una geometria arbitraria tramite URL. I tratti successivi si aprono dalla scheda EcoWaze.

## Traccia completa
Scaricare il file KML dalla scheda e importarlo in Google My Maps da un computer. Il file contiene la geometria restituita dal motore. My Maps la visualizza come linea e non fornisce navigazione turn-by-turn.

## Verifiche
Testate sintassi e generazione dei collegamenti su una traccia sintetica lunga. Da verificare sul campo i risultati dei servizi, la navigazione sui dispositivi e le tariffe. I server pubblici di routing sono dimostrativi e richiedono una valutazione prima dell’uso in produzione.

## Pubblicazione
Servire i file tramite HTTPS o localhost. La cache PWA è aggiornata alla versione 14.

## Luoghi recenti
Le ultime 20 località selezionate o usate in un calcolo sono conservate nel browser. I risultati recenti corrispondenti appaiono per primi. Il comando Cancella elimina la cronologia dei luoghi.