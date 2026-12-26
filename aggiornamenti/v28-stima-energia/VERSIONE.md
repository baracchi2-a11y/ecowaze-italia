# Versione 28 · Stima energia

Data di rilascio 26 dicembre 2026.

## Modifiche

- Il costo energia usa l’unità propria della modalità del veicolo e il prezzo corrispondente inserito dall’utente.
- I consumi per strada sono ponderati con la composizione del percorso restituita dal motore.
- Se tale composizione manca, si usa il consumo medio disponibile del veicolo e si omette la correzione di pressione.
- Componenti del costo tenute separate per evitare di includere accessi o energia senza dati.
- Nuova cache PWA.

Questa versione non aggiunge una funzione di lettura dei dati Waze. Il motivo e i limiti di stima sono spiegati all’utente fuori dall’interfaccia.
