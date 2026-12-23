# EcoWaze Italia — versione nazionale

Ricerca in Italia con filtro regionale facoltativo per tutte le 20 regioni. Il filtro suggerisce una regione al geocoder e può essere disattivato per viaggi tra regioni diverse.

## Navigazione Google Maps
Il pianificatore ricava punti dalla geometria restituita dal motore, suddivide la traccia e prepara collegamenti con al massimo tre tappe intermedie per tratto. Il menu mostra il tratto selezionato e la sua posizione nello schema. Aprire i tratti in ordine. Il passaggio al tratto successivo richiede un’azione dell’utente.

Lo schema non è una carta stradale. Google Maps può ricalcolare tra le tappe o ignorarle su prodotti che non le supportano. Waze apre la destinazione e può ricalcolare il percorso.

## Dati e limiti
Routing Valhalla con fallback OSRM. La copertura dipende dai dati cartografici e dalla disponibilità dei servizi. I server pubblici usati dal progetto richiedono verifica delle condizioni e della capacità prima di un rilascio pubblico. Per i pedaggi restano le stime e le regole del progetto originale, da verificare con tariffe ufficiali su tutte le regioni. Non è garantita la copertura di ogni strada.

## Avvio
Servire i file su localhost o HTTPS. Per GitHub Pages pubblicare il contenuto della cartella nella radice configurata. Il service worker usa la cache v12.

## Verifiche
La sintassi JavaScript e il pianificatore sono stati verificati con una traccia sintetica lunga. Sono ancora da provare percorsi reali, geocodifica, tariffe, dispositivi mobili e collegamenti nell’app Google Maps.