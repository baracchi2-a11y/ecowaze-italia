# EcoMove e TollGuru

EcoMove mantiene il calcolo locale come impostazione predefinita. Il servizio opzionale richiede un account TollGuru e un piano API. La copertura e la precisione vanno confermate con transiti reali.

## Funzionamento

Il server Node locale riceve la geometria del percorso scelto e la invia all'endpoint Complete Polyline di TollGuru. La richiesta parte solo quando l'utente seleziona Richiedi stima. Il preventivo in euro sostituisce temporaneamente il pedaggio di quella alternativa. È possibile ripristinare la stima locale. Il carburante continua a essere calcolato da EcoMove.

La modalità è disponibile per la classe A. Le classi B e superiori richiedono una mappatura dei parametri del veicolo verificata con il fornitore. Il valore scelto è il minimo indicato da TollGuru oppure, se assente, il primo importo disponibile tra tag, contanti e targa. Il metodo può differire dalla tariffa effettivamente pagata.

## Avvio locale

Occorre Node.js 20 o successivo. Configurare la variabile di ambiente `TOLLGURU_API_KEY` con il valore fornito dal servizio, quindi eseguire dalla cartella del progetto

```text
node server.cjs
```

Aprire http://localhost:3000. Il server è predisposto per l'uso locale. GitHub Pages continua a usare le stime locali perché non esegue Node.js. Per rendere il servizio disponibile a tutti serve un'ulteriore scelta di hosting e un piano con capacità adeguata.

## Verifica

```text
node --test tests/*.cjs
```

I test usano risposte simulate. Non è stato eseguito un preventivo reale con credenziali TollGuru. Prima dell'uso confrontare le stesse geometrie e classi con le tariffe dei concessionari, includendo tratte interconnesse e sistemi aperti.

Fonti [documentazione API](https://tollguru.com/toll-api-docs) e [piani e prezzi](https://tollguru.com/toll-api-pricing-plans).
