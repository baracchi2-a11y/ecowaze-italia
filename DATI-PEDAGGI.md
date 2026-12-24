# Raccolta dati pedaggi per EcoMove

Obiettivo — costruire un archivio verificabile per i pedaggi italiani, aggiornato per data e classe. La misura 3.2 della delibera ART 91/2024 prevede la disponibilità in formato open data delle informazioni sui pedaggi per percorsi tra punti di ingresso e uscita e classi veicolari.

Fonte normativa: https://www.autorita-trasporti.it/wp-content/uploads/2024/06/All.-A-delibera-n.-91_2024_signed.pdf

## Richiesta da consegnare a chi raccoglie i dati

1. Cerca presso ogni concessionario le matrici origine–destinazione ufficiali, gli elenchi dei caselli e le tariffe delle barriere. Per ciascun dato conserva URL originale, data di validità, data di acquisizione, eventuale licenza e pagina del documento.
2. Esporta CSV UTF-8 o JSON con identificativi stabili di ingresso e uscita, concessionario, autostrada, classe A/B/3/4/5, importo in centesimi, data di validità e fonte. Specifica se il valore è riferito a un tratto singolo o a un percorso interconnesso.
3. Fornisci un secondo archivio dei caselli con identificativo, nome, coordinate, direzione, concessionario e fonte. Distingui accessi, uscite, barriere aperte e portali free flow.
4. Documenta arrotondamenti, tariffe fisse, eventuali tunnel e regole per i cambi di concessionario. Non sommare due volte tratti interconnessi. Segnala esplicitamente dati assenti o ambigui e non inventare valori.
5. Allegare un riepilogo della copertura per concessionario, coppie mancanti, esempi verificati con fonte e test riproducibili. Includere file originali solo se la licenza lo consente.

## Formato suggerito

```json
{
  "entry_id": "id_stabile_ingresso",
  "exit_id": "id_stabile_uscita",
  "vehicle_class": "A",
  "amount_cents": 670,
  "valid_from": "2026-01-01",
  "valid_to": null,
  "scope": "single_operator",
  "operator": "nome_concessionario",
  "source_url": "https://esempio.it/documento",
  "source_page": 1,
  "license": null
}
```

L'esempio illustra lo schema e non costituisce una tariffa verificata.

## Verifica prima dell'uso

Controllare unità monetarie, duplicati, date, direzione e classe. Una coppia senza dato resta sconosciuta. Collegare i caselli alla geometria effettiva del percorso e richiedere conferma se esistono alternative plausibili. Usare tariffe documentate per l'intero transito quando disponibili. Per i casi mancanti mostrare una stima esplicita con la fonte e la data. Verificare anche percorsi tra più gestori e barriere aperte.

La matrice A7 attualmente inclusa deriva dalla pubblicazione Milano Serravalle 2026:
https://www.serravalle.it/uploads/pagine/MATRICE_OD_A7_-_2026-2022_Pedaggi_Delibera_ART.pdf

## Tariffe A21 utilizzate nella versione 25

ITP Torino–Piacenza pubblica 0,08703 €/km per la classe A e 0,08912 €/km per la classe B in pianura. La pagina riporta variazione 2026 dello 0%.
https://www.itpspa.it/en/section-a21/toll-info/

Autovia Padana pubblica per Piacenza–Brescia e diramazione di Fiorenzuola 0,07968 €/km per A e 0,08156 €/km per B nel 2026.
https://www.autoviapadana.it/info-pedaggio/

La separazione dei gestori usa la longitudine della traccia vicino a Piacenza. I chilometri geometrici possono differire dai chilometri convenzionali tariffati. Per questo gli importi rimangono stimati. Altri tratti utilizzano i dati disponibili nel codice e non costituiscono una matrice nazionale completa.
