/* Dati aggiuntivi trascritti dall’elenco fornito dall’utente. Gli intervalli sono conservati nelle note; per una stima numerica viene usato il punto medio. */
(function(root){
  const extra = [
  {
    "id": "user-v29-001",
    "name": "ALFA ROMEO · Tonale 1.3 AT6 Q4 PHEV 270CV (Mod. 2026)",
    "date": "2026",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Reale · batteria carica",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 5,
        "quality": "Reale · batteria carica",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 5.0 L/100 km; il costo usa la media dei valori riportati. Scenario con partenza a batteria carica; il costo include il solo carburante riportato, non l’energia di ricarica.",
        "source": "Elenco veicoli fornito dall’utente"
      },
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Reale · batteria scarica",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 7.25,
        "quality": "Reale · batteria scarica",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 6.8–7.7 L/100 km; il costo usa la media dei valori riportati. Scenario a batteria scarica/ibrido, come descritto nell’elenco.",
        "source": "Elenco veicoli fornito dall’utente"
      },
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Ideale WLTP",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 3.4,
        "quality": "Ideale WLTP",
        "note": "Dato ideale wltp riportato nell’elenco fornito. Valore/i indicato/i: 3.4 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-002",
    "name": "Audi · A3 Allstreet / SPB 1.5 TFSI e (204 / 272CV)",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Reale · batteria carica",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 2.3,
        "quality": "Reale · batteria carica",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 2.3 L/100 km; il costo usa la media dei valori riportati. Scenario con partenza a batteria carica; il costo include il solo carburante riportato, non l’energia di ricarica.",
        "source": "Elenco veicoli fornito dall’utente"
      },
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Reale · batteria scarica",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 5.3,
        "quality": "Reale · batteria scarica",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 4.9–5.7 L/100 km; il costo usa la media dei valori riportati. Scenario a batteria scarica/ibrido, come descritto nell’elenco.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-003",
    "name": "Audi · A5 2.0 TFSI e-Hybrid (299 / 367CV)",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Ideale WLTP",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 2.3,
        "quality": "Ideale WLTP",
        "note": "Dato ideale wltp riportato nell’elenco fornito. Valore/i indicato/i: 2.0–2.6 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-004",
    "name": "Audi · A6 / Allroad e-Hybrid (299 / 367CV)",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Ideale WLTP",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 2.45,
        "quality": "Ideale WLTP",
        "note": "Dato ideale wltp riportato nell’elenco fornito. Valore/i indicato/i: 2.1–2.8 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-005",
    "name": "Audi · A8 60 TFSI-e 3.0 Quattro 450CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Reale · batteria scarica",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 9.75,
        "quality": "Reale · batteria scarica",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 9.0–10.5 L/100 km; il costo usa la media dei valori riportati. Scenario a batteria scarica/ibrido, come descritto nell’elenco.",
        "source": "Elenco veicoli fornito dall’utente"
      },
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Ideale WLTP",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 2.05,
        "quality": "Ideale WLTP",
        "note": "Dato ideale wltp riportato nell’elenco fornito. Valore/i indicato/i: 1.9–2.2 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-006",
    "name": "Audi · Q3 1.5 e-Hybrid (204 / 272CV)",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Ideale WLTP",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 1.85,
        "quality": "Ideale WLTP",
        "note": "Dato ideale wltp riportato nell’elenco fornito. Valore/i indicato/i: 1.6–2.1 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-007",
    "name": "Audi · Q5 2.0 e-Hybrid (299 / 367CV)",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Ideale WLTP",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 2.55,
        "quality": "Ideale WLTP",
        "note": "Dato ideale wltp riportato nell’elenco fornito. Valore/i indicato/i: 2.4–2.7 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-008",
    "name": "Audi · Q8 e-Hybrid (394 / 489CV)",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Reale · batteria scarica",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 10.25,
        "quality": "Reale · batteria scarica",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 9.5–11.0 L/100 km; il costo usa la media dei valori riportati. Scenario a batteria scarica/ibrido, come descritto nell’elenco.",
        "source": "Elenco veicoli fornito dall’utente"
      },
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Ideale WLTP",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 1.45,
        "quality": "Ideale WLTP",
        "note": "Dato ideale wltp riportato nell’elenco fornito. Valore/i indicato/i: 1.3–1.6 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-009",
    "name": "Audi · RS5 e-Hybrid Quattro 639CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Ideale WLTP",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 3.8,
        "quality": "Ideale WLTP",
        "note": "Dato ideale wltp riportato nell’elenco fornito. Valore/i indicato/i: 3.8 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-010",
    "name": "Audi · A3 Sedan/SPB: 1.0 116CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 5.8,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 5.8 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      },
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 6.35,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 6.2–6.5 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      },
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 7.5,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 7.5 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-011",
    "name": "Audi · A4 / Avant / Allroad: 1.4 TFSI 150–190CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 7.05,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 6.8–7.3 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      },
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 8.4,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 7.8–9.0 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-012",
    "name": "Audi · A5 / Cabrio / Coupé / SPB: 1.8 177CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 7.8,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 7.8 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      },
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 8.5,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 7.8–9.2 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-013",
    "name": "Audi · A6 / Avant / Allroad: 2.0 252CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 9,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 9.0 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      },
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 10.8,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 10.8 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-014",
    "name": "Audi · A7 SPB 3.0 333CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 10.8,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 10.8 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-015",
    "name": "Audi · A8 55 TFSI 3.0 340CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 10.5,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 10.5 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-016",
    "name": "Audi · Q2: 1.0 110–116CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 6.2,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 6.2 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      },
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 6.8,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 6.8 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      },
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 8.2,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 8.2 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-017",
    "name": "Audi · Q3 / RS Q3: 1.5 150CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 7.3,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 7.3 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      },
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 9.2,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 8.8–9.6 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      },
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 11.5,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 11.5 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-018",
    "name": "Audi · R8 Spyder 5.2 540CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 15.25,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 14.5–16.0 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-019",
    "name": "Audi · RS3 2.5 400CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 10.8,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 10.8 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-020",
    "name": "Audi · RS4 3.0 450CV / RS5 2.9 450CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 11.75,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 11.5–12.0 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-021",
    "name": "Audi · RS7 4.0 V8 560CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 13.5,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 13.5 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-022",
    "name": "Audi · S1 2.0 231CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 8.8,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 8.8 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-023",
    "name": "Audi · S3 2.0 (300–310CV)",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 9.5,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 9.5 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-024",
    "name": "Audi · S4 Avant 3.0 353CV / S5 3.0 (350–353CV)",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 10.4,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 10.2–10.6 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-025",
    "name": "Audi · S7 SPB 4.0 V8 450CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 12.5,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 12.5 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-026",
    "name": "Audi · SQ2 2.0 300CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 9.6,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 9.6 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-027",
    "name": "Audi · SQ5 3.0 353CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 11,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 11.0 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-028",
    "name": "Audi · SQ7 / SQ8 4.0 V8 507CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 14.5,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 14.0–15.0 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-029",
    "name": "Audi · TT / Roadster: 1.8 180CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 7.5,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 7.5 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      },
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 9,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 8.0–10.0 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-030",
    "name": "Audi · 225e / 230e xDrive 1.5 Active Tourer (245 / 326CV)",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Reale · batteria scarica",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 6.4,
        "quality": "Reale · batteria scarica",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 6.0–6.8 L/100 km; il costo usa la media dei valori riportati. Scenario a batteria scarica/ibrido, come descritto nell’elenco.",
        "source": "Elenco veicoli fornito dall’utente"
      },
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Ideale WLTP",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 0.7,
        "quality": "Ideale WLTP",
        "note": "Dato ideale wltp riportato nell’elenco fornito. Valore/i indicato/i: 0.6–0.8 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-031",
    "name": "Audi · 330e / xDrive 2.0 292CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Reale · batteria carica",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 4.75,
        "quality": "Reale · batteria carica",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 4.8 L/100 km; il costo usa la media dei valori riportati. Scenario con partenza a batteria carica; il costo include il solo carburante riportato, non l’energia di ricarica.",
        "source": "Elenco veicoli fornito dall’utente"
      },
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Reale · batteria scarica",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 6.75,
        "quality": "Reale · batteria scarica",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 6.0–7.5 L/100 km; il costo usa la media dei valori riportati. Scenario a batteria scarica/ibrido, come descritto nell’elenco.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-032",
    "name": "Audi · 530e / xDrive 2.0 (299–300CV)",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Reale · batteria scarica",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 7.3,
        "quality": "Reale · batteria scarica",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 6.8–7.8 L/100 km; il costo usa la media dei valori riportati. Scenario a batteria scarica/ibrido, come descritto nell’elenco.",
        "source": "Elenco veicoli fornito dall’utente"
      },
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Ideale WLTP",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 0.75,
        "quality": "Ideale WLTP",
        "note": "Dato ideale wltp riportato nell’elenco fornito. Valore/i indicato/i: 0.6–0.9 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-033",
    "name": "Audi · 550e 3.0 xDrive 489CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Reale · batteria scarica",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 9,
        "quality": "Reale · batteria scarica",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 8.5–9.5 L/100 km; il costo usa la media dei valori riportati. Scenario a batteria scarica/ibrido, come descritto nell’elenco.",
        "source": "Elenco veicoli fornito dall’utente"
      },
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Ideale WLTP",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 0.9,
        "quality": "Ideale WLTP",
        "note": "Dato ideale wltp riportato nell’elenco fornito. Valore/i indicato/i: 0.8–1.0 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-034",
    "name": "Audi · 750e xDrive 3.0 489CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Reale · batteria scarica",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 9.5,
        "quality": "Reale · batteria scarica",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 9.0–10.0 L/100 km; il costo usa la media dei valori riportati. Scenario a batteria scarica/ibrido, come descritto nell’elenco.",
        "source": "Elenco veicoli fornito dall’utente"
      },
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Ideale WLTP",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 1.15,
        "quality": "Ideale WLTP",
        "note": "Dato ideale wltp riportato nell’elenco fornito. Valore/i indicato/i: 1.0–1.3 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-035",
    "name": "Audi · M5 4.4 727CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Ideale WLTP",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 4.6,
        "quality": "Ideale WLTP",
        "note": "Dato ideale wltp riportato nell’elenco fornito. Valore/i indicato/i: 4.6 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-036",
    "name": "Audi · X1 xDrive 25e / 30e 1.5 (245 / 326CV)",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Reale · batteria scarica",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 6.6,
        "quality": "Reale · batteria scarica",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 6.2–7.0 L/100 km; il costo usa la media dei valori riportati. Scenario a batteria scarica/ibrido, come descritto nell’elenco.",
        "source": "Elenco veicoli fornito dall’utente"
      },
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Ideale WLTP",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 0.85,
        "quality": "Ideale WLTP",
        "note": "Dato ideale wltp riportato nell’elenco fornito. Valore/i indicato/i: 0.7–1.0 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-037",
    "name": "Audi · X3 xDrive 30e 2.0 292CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Reale · batteria scarica",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 8,
        "quality": "Reale · batteria scarica",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 7.5–8.5 L/100 km; il costo usa la media dei valori riportati. Scenario a batteria scarica/ibrido, come descritto nell’elenco.",
        "source": "Elenco veicoli fornito dall’utente"
      },
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Ideale WLTP",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 1,
        "quality": "Ideale WLTP",
        "note": "Dato ideale wltp riportato nell’elenco fornito. Valore/i indicato/i: 0.9–1.1 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-038",
    "name": "Audi · X5 xDrive 50e 3.0 489CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Reale · batteria scarica",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 9.75,
        "quality": "Reale · batteria scarica",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 9.0–10.5 L/100 km; il costo usa la media dei valori riportati. Scenario a batteria scarica/ibrido, come descritto nell’elenco.",
        "source": "Elenco veicoli fornito dall’utente"
      },
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Ideale WLTP",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 0.95,
        "quality": "Ideale WLTP",
        "note": "Dato ideale wltp riportato nell’elenco fornito. Valore/i indicato/i: 0.8–1.1 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-039",
    "name": "Audi · XM 50e 3.0 476CV / XM Label 4.4 748CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Reale · batteria scarica",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 11.5,
        "quality": "Reale · batteria scarica",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 10.5–12.5 L/100 km; il costo usa la media dei valori riportati. Scenario a batteria scarica/ibrido, come descritto nell’elenco.",
        "source": "Elenco veicoli fornito dall’utente"
      },
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Ideale WLTP",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 1.5,
        "quality": "Ideale WLTP",
        "note": "Dato ideale wltp riportato nell’elenco fornito. Valore/i indicato/i: 1.3–1.7 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-040",
    "name": "Audi · Serie 1: 116i 109CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 6.4,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 6.4 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      },
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 6.7,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 6.7 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      },
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 7.5,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 7.5 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      },
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 8.2,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 8.2 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      },
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 8.6,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 8.6 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-041",
    "name": "Audi · Serie 2 (Active/Gran Tourer, Cabrio, Coupé, Gran Coupé): 216i 109CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 6.6,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 6.6 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      },
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 6.8,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 6.8 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      },
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 7.6,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 7.6 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      },
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 8.5,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 8.3–8.7 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      },
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 10,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 10.0 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-042",
    "name": "Audi · Serie 3 (318i 2.0 156CV)",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 6.9,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 6.9 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-043",
    "name": "Audi · Atto 2 1.5 DM-i PHEV (165 / 212CV)",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 5.8,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 5.8 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      },
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Ideale WLTP",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 5.1,
        "quality": "Ideale WLTP",
        "note": "Dato ideale wltp riportato nell’elenco fornito. Valore/i indicato/i: 5.1 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-044",
    "name": "Audi · Dolphin 1.5 G DM-i (175 / 212CV)",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Ideale WLTP",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 2,
        "quality": "Ideale WLTP",
        "note": "Dato ideale wltp riportato nell’elenco fornito. Valore/i indicato/i: 1.4–2.6 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-045",
    "name": "Audi · Seal 6 DM-i 1.5 PHEV (184 / 212CV)",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Ideale WLTP",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 1.75,
        "quality": "Ideale WLTP",
        "note": "Dato ideale wltp riportato nell’elenco fornito. Valore/i indicato/i: 1.5–2.0 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-046",
    "name": "Audi · Seal U DM-i 1.5 T PHEV (238 / 374CV 4WD)",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Reale · batteria carica",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 3.8,
        "quality": "Reale · batteria carica",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 3.8 L/100 km; il costo usa la media dei valori riportati. Scenario con partenza a batteria carica; il costo include il solo carburante riportato, non l’energia di ricarica.",
        "source": "Elenco veicoli fornito dall’utente"
      },
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Reale · batteria scarica",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 7.1,
        "quality": "Reale · batteria scarica",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 6.0–8.2 L/100 km; il costo usa la media dei valori riportati. Scenario a batteria scarica/ibrido, come descritto nell’elenco.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-047",
    "name": "Changan · Deepal S05 1.5 PHEV 258CV (Mod. 2026)",
    "date": "2026",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Ideale WLTP",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 2,
        "quality": "Ideale WLTP",
        "note": "Dato ideale wltp riportato nell’elenco fornito. Valore/i indicato/i: 2.0 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-048",
    "name": "Changan · Cirelli 4 1.5T 177CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Ideale WLTP",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 8.8,
        "quality": "Ideale WLTP",
        "note": "Dato ideale wltp riportato nell’elenco fornito. Valore/i indicato/i: 8.8 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-049",
    "name": "Cirelli Motor · Superb 2.0 TDI DSG 150CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Diesel",
        "energyUnit": "L",
        "label": "Diesel · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 5.4,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 5.2–5.6 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-050",
    "name": "Cirelli Motor · Superb SW 2.0 TDI 4X4 193CV (Mod. 2024)",
    "date": "2024",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Diesel",
        "energyUnit": "L",
        "label": "Diesel · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 6.25,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 6.0–6.5 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-051",
    "name": "Citroën · C5 Aircross 1.6 PHEV 226CV (Mod. 2026)",
    "date": "2026",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Ideale WLTP",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 1.4,
        "quality": "Ideale WLTP",
        "note": "Dato ideale wltp riportato nell’elenco fornito. Valore/i indicato/i: 1.4 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-052",
    "name": "Cupra · Formentor 1.5 e-Hybrid (204 / 272CV)",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Reale · batteria scarica",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 6.5,
        "quality": "Reale · batteria scarica",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 6.0–7.0 L/100 km; il costo usa la media dei valori riportati. Scenario a batteria scarica/ibrido, come descritto nell’elenco.",
        "source": "Elenco veicoli fornito dall’utente"
      },
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Ideale WLTP",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 1.55,
        "quality": "Ideale WLTP",
        "note": "Dato ideale wltp riportato nell’elenco fornito. Valore/i indicato/i: 1.5–1.6 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-053",
    "name": "Cupra · Leon 1.5 e-Hybrid (204 / 272CV)",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Reale · batteria scarica",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 6,
        "quality": "Reale · batteria scarica",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 5.5–6.5 L/100 km; il costo usa la media dei valori riportati. Scenario a batteria scarica/ibrido, come descritto nell’elenco.",
        "source": "Elenco veicoli fornito dall’utente"
      },
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Ideale WLTP",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 0.95,
        "quality": "Ideale WLTP",
        "note": "Dato ideale wltp riportato nell’elenco fornito. Valore/i indicato/i: 0.4–1.5 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-054",
    "name": "Cupra · Terramar 1.5 e-Hybrid (204 / 272CV)",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Reale · batteria carica",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 4.3,
        "quality": "Reale · batteria carica",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 4.3 L/100 km; il costo usa la media dei valori riportati. Scenario con partenza a batteria carica; il costo include il solo carburante riportato, non l’energia di ricarica.",
        "source": "Elenco veicoli fornito dall’utente"
      },
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Reale · batteria scarica",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 7.9,
        "quality": "Reale · batteria scarica",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 7.3–8.5 L/100 km; il costo usa la media dei valori riportati. Scenario a batteria scarica/ibrido, come descritto nell’elenco.",
        "source": "Elenco veicoli fornito dall’utente"
      },
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 5.7,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 5.7 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      },
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 1.6,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 1.6 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-055",
    "name": "DFSK · E5 1.5 PHEV 184CV (Mod. 2025)",
    "date": "2025",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Ideale WLTP",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 1.2,
        "quality": "Ideale WLTP",
        "note": "Dato ideale wltp riportato nell’elenco fornito. Valore/i indicato/i: 1.2 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-056",
    "name": "Dongfeng · Mage 1.5T PHEV 360CV (Mod. 2026)",
    "date": "2026",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Ideale WLTP",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 1.25,
        "quality": "Ideale WLTP",
        "note": "Dato ideale wltp riportato nell’elenco fornito. Valore/i indicato/i: 1.0–1.5 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-057",
    "name": "DR AUTOMOBILES · DR 6.0 1.5 PHEV 317CV (Mod. 2024)",
    "date": "2024",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Ideale WLTP",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 1.75,
        "quality": "Ideale WLTP",
        "note": "Dato ideale wltp riportato nell’elenco fornito. Valore/i indicato/i: 1.5–2.0 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-058",
    "name": "DR AUTOMOBILES · DR6 1.5 Superhybrid 204CV (Mod. 2026)",
    "date": "2026",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Ideale WLTP",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 6,
        "quality": "Ideale WLTP",
        "note": "Dato ideale wltp riportato nell’elenco fornito. Valore/i indicato/i: 6.0 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-059",
    "name": "DR AUTOMOBILES · DS N°4 1.6 Plug-in Hybrid 240CV (Mod. 2026)",
    "date": "2026",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Ideale WLTP",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 1.35,
        "quality": "Ideale WLTP",
        "note": "Dato ideale wltp riportato nell’elenco fornito. Valore/i indicato/i: 1.2–1.5 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-060",
    "name": "Ferrari · 296 GTS 3.0 Plug-in 830CV (Mod. 2024)",
    "date": "2024",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Ideale WLTP",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 6.5,
        "quality": "Ideale WLTP",
        "note": "Dato ideale wltp riportato nell’elenco fornito. Valore/i indicato/i: 6.5 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-061",
    "name": "Ford · Kuga 2024 2.5 PHEV 243CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Reale · batteria carica",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 4.75,
        "quality": "Reale · batteria carica",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 4.5–5.0 L/100 km; il costo usa la media dei valori riportati. Scenario con partenza a batteria carica; il costo include il solo carburante riportato, non l’energia di ricarica.",
        "source": "Elenco veicoli fornito dall’utente"
      },
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Reale · batteria scarica",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 6.15,
        "quality": "Reale · batteria scarica",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 5.8–6.5 L/100 km; il costo usa la media dei valori riportati. Scenario a batteria scarica/ibrido, come descritto nell’elenco.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-062",
    "name": "Ford · Tourneo Connect 1.5 PHEV 150CV (Mod. 2025)",
    "date": "2025",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Ideale WLTP",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 2,
        "quality": "Ideale WLTP",
        "note": "Dato ideale wltp riportato nell’elenco fornito. Valore/i indicato/i: 1.8–2.2 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-063",
    "name": "Ford · Tourneo Custom 2.5L PHEV 241CV / Transit Custom 2.5 PHEV 233CV (Mod. 2025)",
    "date": "2025",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Ideale WLTP",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 2.3,
        "quality": "Ideale WLTP",
        "note": "Dato ideale wltp riportato nell’elenco fornito. Valore/i indicato/i: 1.7–2.9 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-064",
    "name": "Geely · Starray 1.5L EM-i Plug-in 260CV (Mod. 2025)",
    "date": "2025",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Reale · batteria carica",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 3.45,
        "quality": "Reale · batteria carica",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 3.5 L/100 km; il costo usa la media dei valori riportati. Scenario con partenza a batteria carica; il costo include il solo carburante riportato, non l’energia di ricarica.",
        "source": "Elenco veicoli fornito dall’utente"
      },
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Reale · batteria scarica",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 6.9,
        "quality": "Reale · batteria scarica",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 6.2–7.6 L/100 km; il costo usa la media dei valori riportati. Scenario a batteria scarica/ibrido, come descritto nell’elenco.",
        "source": "Elenco veicoli fornito dall’utente"
      },
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Ideale WLTP",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 2.4,
        "quality": "Ideale WLTP",
        "note": "Dato ideale wltp riportato nell’elenco fornito. Valore/i indicato/i: 2.4 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-065",
    "name": "GWM · H7 1.5T Plug-in Hi2 326CV (Mod. 2026)",
    "date": "2026",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Ideale WLTP",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 1.5,
        "quality": "Ideale WLTP",
        "note": "Dato ideale wltp riportato nell’elenco fornito. Valore/i indicato/i: 1.5 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-066",
    "name": "Honda · CR-V 2.0 PHEV 184CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Reale · batteria carica",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 4.9,
        "quality": "Reale · batteria carica",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 4.9 L/100 km; il costo usa la media dei valori riportati. Scenario con partenza a batteria carica; il costo include il solo carburante riportato, non l’energia di ricarica.",
        "source": "Elenco veicoli fornito dall’utente"
      },
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Reale · batteria scarica",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 6.4,
        "quality": "Reale · batteria scarica",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 6.0–6.8 L/100 km; il costo usa la media dei valori riportati. Scenario a batteria scarica/ibrido, come descritto nell’elenco.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-067",
    "name": "Hyundai · Santa Fe 1.6 PHEV Aut. 4WD 253CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Reale · batteria carica",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 4.45,
        "quality": "Reale · batteria carica",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 4.5 L/100 km; il costo usa la media dei valori riportati. Scenario con partenza a batteria carica; il costo include il solo carburante riportato, non l’energia di ricarica.",
        "source": "Elenco veicoli fornito dall’utente"
      },
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Reale · batteria scarica",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 8,
        "quality": "Reale · batteria scarica",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 7.5–8.5 L/100 km; il costo usa la media dei valori riportati. Scenario a batteria scarica/ibrido, come descritto nell’elenco.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-068",
    "name": "Hyundai · Tucson 1.6 PHEV Aut. 253CV (Mod. 2024)",
    "date": "2024",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Reale · batteria scarica",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 7.15,
        "quality": "Reale · batteria scarica",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 6.8–7.5 L/100 km; il costo usa la media dei valori riportati. Scenario a batteria scarica/ibrido, come descritto nell’elenco.",
        "source": "Elenco veicoli fornito dall’utente"
      },
      {
        "fuel": "Plug-in (Benzina)",
        "energyUnit": "L",
        "label": "Plug-in (Benzina) · Ideale WLTP",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 1.2,
        "quality": "Ideale WLTP",
        "note": "Dato ideale wltp riportato nell’elenco fornito. Valore/i indicato/i: 1.0–1.4 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-069",
    "name": "Land Rover · Defender 90: 2.0 Si4 300CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 14,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 12.0 L/100 km, 16.0 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-070",
    "name": "Land Rover · Discovery: 2.0 Si4 300CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 12,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 11.5 L/100 km, 12.5 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-071",
    "name": "Land Rover · Discovery Sport 2019 2.0 Si4 240CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 10.2,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 10.2 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-072",
    "name": "Land Rover · Range Rover: 4.4 V8 530CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 14.5,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 13.5 L/100 km, 15.5 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-073",
    "name": "Land Rover · Range Rover Evoque / Cabrio 2.0 Si4 240CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 10.25,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 10.0–10.5 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-074",
    "name": "Land Rover · Range Rover Sport: 2.0 Si4 300CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Diesel",
        "energyUnit": "L",
        "label": "Diesel · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 12.28,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 11.2 L/100 km, 12.0 L/100 km, 9.2 L/100 km, 13.5 L/100 km, 15.0–16.0 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-075",
    "name": "Land Rover · Range Rover Velar: 2.0 Si4 250/300CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 12.37,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 10.0–10.8 L/100 km, 12.2 L/100 km, 14.5 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-076",
    "name": "Lexus · LC 5.0 V8 (464 / 477CV, Coupé/Cabrio)",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 13,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 12.5–13.5 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-077",
    "name": "Lexus · RC F 5.0 V8 464CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 12.5,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 12.5 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-078",
    "name": "Lotus · Elise Sport 1.6 136CV Cabriolet",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 7.2,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 7.2 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-079",
    "name": "Mahindra · KUV100 1.2 (83 / 87CV)",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 7,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 6.8–7.2 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-080",
    "name": "Maserati · Ghibli: 3.0 V6 (350 / 430CV / Q4)",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 13.32,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 11.5–12.8 L/100 km, 14.5 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-081",
    "name": "Maserati · GranCabrio / GranTurismo: 3.0 V6 550CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 14.25,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 12.5 L/100 km, 15.5–16.5 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-082",
    "name": "Maserati · Levante 3.0 V6 AWD (350 / 430CV)",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 13.5,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 13.0–14.0 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-083",
    "name": "Maserati · Quattroporte: 3.0 V6 (410 / 430CV / SQ4)",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 13.5,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 12.5 L/100 km, 14.5 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-084",
    "name": "Mazda · Mazda 2 (1.5 75 / 90CV)",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 5.4,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 5.3–5.5 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-085",
    "name": "Mazda · Mazda 3: 1.5 100CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 6.4,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 6.0 L/100 km, 6.8 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-086",
    "name": "Mazda · Mazda 6 / Wagon: 2.0L 165CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 7.45,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 7.0 L/100 km, 7.9 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-087",
    "name": "Cx-3 · CX-5: 2.0L 160–165CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 8.18,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 7.5–8.0 L/100 km, 8.6 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-088",
    "name": "Cx-3 · MX-5: 1.5 131CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 6.5,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 6.2 L/100 km, 6.8 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-089",
    "name": "Mercedes · Classe A: A160/A180/A200 1.3 (109–163CV)",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 8.75,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 6.3–6.7 L/100 km, 7.8–8.2 L/100 km, 9.5 L/100 km, 11.0 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-090",
    "name": "Mercedes · GLA: 250 2.0 211CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 9.65,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 8.5 L/100 km, 10.8 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-091",
    "name": "Mercedes · GLB: 180/200 1.3 (136–163CV)",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 8.88,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 7.2–7.5 L/100 km, 8.8 L/100 km, 10.5 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-092",
    "name": "Mercedes · GLC: 250 2.0 211CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 11.85,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 9.2 L/100 km, 14.5 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-093",
    "name": "Mercedes · GLE: 400 / 43 AMG / 450 AMG 3.0 (333–367CV)",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 14,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 11.5–12.5 L/100 km, 14.0 L/100 km, 15.5–16.5 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-094",
    "name": "Mercedes · GLK: 200/250 2.0 (184–211CV)",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 10.45,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 9.2–9.6 L/100 km, 11.5 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-095",
    "name": "Mercedes · GLS: 400 3.0 333CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 13.5,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 12.5 L/100 km, 14.5 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-096",
    "name": "Mercedes · GT AMG 4.0 (462 / 510CV)",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 13.5,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 13.0–14.0 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-097",
    "name": "Mercedes · ML: 400 3.0 333CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 13,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 12.0 L/100 km, 14.0 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-098",
    "name": "Mercedes · Classe S / Coupé / Cabrio: 400/450 3.0 (333–367CV)",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 13.41,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 10.5–11.2 L/100 km, 12.5–13.5 L/100 km, 14.8 L/100 km, 14.5–15.5 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-099",
    "name": "Mercedes · SL: 400 3.0 367CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 11.43,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 10.5 L/100 km, 10.8 L/100 km, 12.5–13.5 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-100",
    "name": "Mercedes · SLC: 180 1.6 156CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 8.53,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 7.2 L/100 km, 7.8–8.6 L/100 km, 10.2 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-101",
    "name": "Mercedes · HS 1.5 T-GDI (160 / 170CV)",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 8.4,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 8.2–8.6 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-102",
    "name": "Mercedes · ZS: 1.0 T-GDI 111CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 7.3,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 7.4 L/100 km, 7.2 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-103",
    "name": "Mini · One 1.5 (75 / 102CV)",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 5.95,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 5.8–6.1 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-104",
    "name": "Mini · Cooper / Cabrio / Clubman / Countryman / Paceman: 1.5 136CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 6.85,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 6.3–7.0 L/100 km, 6.8–7.3 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-105",
    "name": "Mini · Cooper S 2.0 (178 / 192CV)",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 7.65,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 7.4–7.9 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-106",
    "name": "Mini · JCW / John Cooper Works: 1.6 218CV / 2.0 231CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 9,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 8.2–8.8 L/100 km, 9.5 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-107",
    "name": "Mitsubishi · ASX: 1.0L 90CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 6.95,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 6.0 L/100 km, 6.8 L/100 km, 7.8–8.3 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-108",
    "name": "Mitsubishi · Colt 2024 (1.0L 65CV / 1.0L Turbo 90CV)",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 5.6,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 5.4–5.8 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-109",
    "name": "Mitsubishi · Eclipse Cross 1.5 T 163CV (2WD / 4WD)",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 8.4,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 8.0–8.8 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-110",
    "name": "Mitsubishi · Outlander 2.0 150CV 4WD",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 8.8,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 8.8 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-111",
    "name": "Mitsubishi · Space Star (1.0 70–71CV / 1.2 70–80CV)",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 5.15,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 5.0–5.3 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-112",
    "name": "Nissan · 370Z Roadster 3.7 V6 328CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 11.8,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 11.8 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-113",
    "name": "Nissan · Juke: 1.0 115CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 7.28,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 6.4 L/100 km, 7.0 L/100 km, 7.2 L/100 km, 8.5 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-114",
    "name": "Nissan · Micra (0.9 IG-T 90–100CV / 1.0 70–117CV)",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 5.85,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 5.6–6.1 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-115",
    "name": "Nissan · Note 1.2 (80 / 98CV)",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 5.75,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 5.6–5.9 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-116",
    "name": "Nissan · Pulsar 1.2 DIG-T 116CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 6.5,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 6.5 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-117",
    "name": "Nissan · Qashqai: 1.2 116CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 7.23,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 7.1 L/100 km, 6.9–7.3 L/100 km, 7.5 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-118",
    "name": "Nissan · X-Trail (1.3 160CV / 1.6 163CV)",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 8,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 7.8–8.2 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-119",
    "name": "Opel · Adam: 1.0 90–115CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 6.32,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 5.8 L/100 km, 6.1 L/100 km, 6.5–7.6 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-120",
    "name": "Opel · Astra: 1.0T 90CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 6.64,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 5.8 L/100 km, 6.0–6.4 L/100 km, 6.5–7.0 L/100 km, 7.8 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-121",
    "name": "Peugeot · 3008: 1.2 130CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 7.2,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 6.8 L/100 km, 7.6 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-122",
    "name": "Peugeot · 308: 1.2 110–130CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 6.88,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 6.0–6.3 L/100 km, 7.6 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-123",
    "name": "Peugeot · 408 1.2 130CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 6.5,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 6.5 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-124",
    "name": "Peugeot · 5008: 1.2 130CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 7.45,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 7.1 L/100 km, 7.8 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-125",
    "name": "Peugeot · 508 / SW: 1.2 130CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 7.05,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 6.4 L/100 km, 7.4–8.0 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-126",
    "name": "Peugeot · Partner Tepee 1.6 98CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 7.6,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 7.6 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-127",
    "name": "Peugeot · Rifter 1.2 130CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 7.2,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 7.2 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-128",
    "name": "Porsche · 718 Boxster / Cayman: 2.0 300CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 10.13,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 9.2 L/100 km, 10.0 L/100 km, 11.2 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-129",
    "name": "Porsche · 911 Carrera / S / 4S / T 3.0 (370–450CV)",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 11.3,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 10.8–11.8 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-130",
    "name": "Porsche · Cayenne / Coupé: 3.0 V6 340CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 13.13,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 11.8 L/100 km, 12.8 L/100 km, 14.8 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-131",
    "name": "Porsche · Macan: 2.0 245–265CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 11.47,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 10.2 L/100 km, 11.6 L/100 km, 12.2–13.0 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-132",
    "name": "Porsche · Panamera: 2.9 / 3.0 (330–440CV)",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 12.25,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 10.5–11.5 L/100 km, 13.0–14.0 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-133",
    "name": "Renault · Captur: 0.9 / 1.0 TCe (90–100CV)",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 6.45,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 6.3 L/100 km, 6.6 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-134",
    "name": "Renault · Clio / Sporter: 0.9 / 1.0 SCe/TCe (65–100CV)",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 6.72,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 5.6–6.0 L/100 km, 6.4 L/100 km, 6.2 L/100 km, 8.5 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-135",
    "name": "Renault · Espace 1.8 TCe 225CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 8.8,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 8.8 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-136",
    "name": "Renault · Grand Scenic / Scenic: 1.2 TCe (115–130CV)",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 7.1,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 7.3 L/100 km, 6.9 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-137",
    "name": "Renault · Kadjar 1.3 TCe (140 / 160CV)",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 7.05,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 6.9–7.2 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-138",
    "name": "Renault · Koleos 1.3 TCe 160CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 7.8,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 7.8 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-139",
    "name": "Renault · Megane / Sporter / Grand Coupé: 1.3 TCe (115–160CV)",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 8,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 6.4 L/100 km, 8.0 L/100 km, 9.6 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-140",
    "name": "Renault · Talisman / Sporter: 1.3 TCe 160CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 7.6,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 6.9 L/100 km, 7.5 L/100 km, 8.4 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-141",
    "name": "Renault · Twingo: 0.9 TCe (90–110CV)",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 5.7,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 5.8–6.2 L/100 km, 5.4 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-142",
    "name": "Seat · Arona: 1.0 TSI (95–115CV)",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 6.28,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 5.9–6.2 L/100 km, 6.5 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-143",
    "name": "Seat · Ateca: 1.0 TSI (110–116CV)",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 7.4,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 6.6 L/100 km, 7.0 L/100 km, 8.6 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-144",
    "name": "Seat · Kodiaq 2024 2.0 TDI 4X4 193CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Diesel",
        "energyUnit": "L",
        "label": "Diesel · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 6.6,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 6.6 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      },
      {
        "fuel": "Diesel",
        "energyUnit": "L",
        "label": "Diesel · Ideale WLTP",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 6,
        "quality": "Ideale WLTP",
        "note": "Dato ideale wltp riportato nell’elenco fornito. Valore/i indicato/i: 6.0 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-145",
    "name": "Seat · Octavia / Wagon 2.0 TDI (115 / 150CV Mod. 2024)",
    "date": "2024",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Diesel",
        "energyUnit": "L",
        "label": "Diesel · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 4.85,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 4.6–5.1 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-146",
    "name": "Smart · Forfour (1.0 60 / 70CV)",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 5.7,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 5.7 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-147",
    "name": "Smart · Fortwo Coupé / Cabrio: 1.0 (60–70CV)",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 6.13,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 5.6 L/100 km, 6.0 L/100 km, 6.8 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-148",
    "name": "X K2 · Sportequipe 5 (1.5 154CV)",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Ideale WLTP",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 8,
        "quality": "Ideale WLTP",
        "note": "Dato ideale wltp riportato nell’elenco fornito. Valore/i indicato/i: 7.8–8.2 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-149",
    "name": "X K2 · Sportequipe 6 (1.5 154CV / 6 GT 1.5T 155CV)",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Ideale WLTP",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 7.8,
        "quality": "Ideale WLTP",
        "note": "Dato ideale wltp riportato nell’elenco fornito. Valore/i indicato/i: 7.6–8.0 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-150",
    "name": "X K2 · Sportequipe 7 (1.5 160CV / 7 GTW 1.5T 155–185CV)",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Ideale WLTP",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 8.05,
        "quality": "Ideale WLTP",
        "note": "Dato ideale wltp riportato nell’elenco fornito. Valore/i indicato/i: 8.0–8.1 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-151",
    "name": "Ssangyong · Korando: 1.5 GDI Turbo 163CV (2WD/AWD)",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 8.75,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 8.2–8.8 L/100 km, 9.0 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-152",
    "name": "Ssangyong · Tivoli: 1.2 GDI T 130CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 7.53,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 7.2 L/100 km, 7.8 L/100 km, 7.6 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-153",
    "name": "Ssangyong · XLV 1.6 128CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 7.8,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 7.8 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-154",
    "name": "Subaru · BRZ 2.0 200CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 8.2,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 8.2 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-155",
    "name": "Subaru · Forester 2.0i 150CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 8.5,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 8.5 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-156",
    "name": "Subaru · Impreza 1.6i 114CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 7.4,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 7.4 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-157",
    "name": "Subaru · Levorg: 1.6 GT 170CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 8.5,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 8.6 L/100 km, 8.4 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-158",
    "name": "Subaru · Outback 2.5i 175CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 8.8,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 8.8 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-159",
    "name": "Subaru · WRX STI 2.5 300CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 12,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 12.0 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-160",
    "name": "Subaru · XV (1.6i 114CV / 2.0i 156CV)",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 7.75,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 7.5–8.0 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-161",
    "name": "Suzuki · Baleno (1.0 110CV / 1.2 90CV)",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 5.25,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 5.1–5.4 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-162",
    "name": "Suzuki · Celerio 1.0 68CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 4.8,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 4.8 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-163",
    "name": "Suzuki · Ignis 1.2 90CV (2WD / 4WD)",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 5.4,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 5.2–5.6 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-164",
    "name": "Suzuki · Jimny 1.5 102CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 7.8,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 7.8 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-165",
    "name": "Suzuki · S-Cross (1.0 112CV / 1.4 4WD 140CV)",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 6.55,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 6.2–6.9 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-166",
    "name": "Suzuki · Swift: 1.0 110CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 5.7,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 5.5 L/100 km, 5.2 L/100 km, 6.4 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-167",
    "name": "Suzuki · Vitara (1.0 110–111CV / 1.4 140CV, 2WD/4WD)",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 6.7,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 6.4–7.0 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-168",
    "name": "Toyota · Land Cruiser 2.8 D4D 205CV (Mod. 2024)",
    "date": "2024",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Diesel",
        "energyUnit": "L",
        "label": "Diesel · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 9.8,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 9.8 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      },
      {
        "fuel": "Diesel",
        "energyUnit": "L",
        "label": "Diesel · Ideale WLTP",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 10.6,
        "quality": "Ideale WLTP",
        "note": "Dato ideale wltp riportato nell’elenco fornito. Valore/i indicato/i: 10.6 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-169",
    "name": "Toyota · Proace City Verso 1.5D 102CV (Mod. 2024)",
    "date": "2024",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 6,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 5.8–6.2 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-170",
    "name": "Toyota · Proace Verso 2.2 D (150CV / A/T 179CV Mod. 2025)",
    "date": "2025",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 7.9,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 7.5–8.3 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-171",
    "name": "Toyota · Auris 1.2 T 116CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 6.4,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 6.4 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-172",
    "name": "Toyota · Aygo / Aygo X 1.0 72CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 5.2,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 5.1–5.3 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-173",
    "name": "Toyota · C-HR 1.2 Turbo 115CV (2WD / 4WD)",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 7.1,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 6.8–7.4 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-174",
    "name": "Toyota · GR86 2.4 Sport 234CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 9,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 9.0 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-175",
    "name": "Toyota · GT86 2.0 200CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 8.2,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 8.2 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-176",
    "name": "Toyota · Supra (2.0 258CV / 3.0 340CV)",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 8.6,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 8.0–9.2 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-177",
    "name": "Toyota · Verso (1.6 132CV / 1.8 CVT 147CV)",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 7.75,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 7.5–8.0 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-178",
    "name": "Toyota · Yaris (1.0 69–72CV / 1.5 110CV)",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Benzina",
        "energyUnit": "L",
        "label": "Benzina · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 5.6,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 5.4–5.8 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-179",
    "name": "Volkswagen · Caddy 2.0 TDI DSG 122CV (Mod. 2024)",
    "date": "2024",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Diesel",
        "energyUnit": "L",
        "label": "Diesel · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 6,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 5.8–6.2 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-180",
    "name": "Volkswagen · California 2.0 TDI 204CV (Mod. 2024)",
    "date": "2024",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Diesel",
        "energyUnit": "L",
        "label": "Diesel · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 8.85,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 8.5–9.2 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-181",
    "name": "Volkswagen · Golf VIII 2.0 TDI (115 / 150CV)",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Diesel",
        "energyUnit": "L",
        "label": "Diesel · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 4.17,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 4.6–5.1 L/100 km, 3.5 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-182",
    "name": "Volkswagen · Multivan 2.0 TDI DSG 150CV (Mod. 2024)",
    "date": "2024",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Diesel",
        "energyUnit": "L",
        "label": "Diesel · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 7.5,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 7.2–7.8 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-183",
    "name": "Volkswagen · Passat Station 2024 2.0 TDI: 122 / 150CV",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Diesel",
        "energyUnit": "L",
        "label": "Diesel · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 5.75,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 5.0–5.5 L/100 km, 6.0–6.5 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-184",
    "name": "Volkswagen · Tayron 2.0 TDI (150CV / 4Motion 193CV Mod. 2024)",
    "date": "2024",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Diesel",
        "energyUnit": "L",
        "label": "Diesel · Ideale WLTP",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 5.5,
        "quality": "Ideale WLTP",
        "note": "Dato ideale wltp riportato nell’elenco fornito. Valore/i indicato/i: 5.5 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-185",
    "name": "Volkswagen · Tiguan 2024 2.0 TDI (150 / 193CV)",
    "date": "",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Diesel",
        "energyUnit": "L",
        "label": "Diesel · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 6.2,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 5.8–6.6 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-186",
    "name": "Volkswagen · Touareg 3.0 TDI 231CV (Mod. 2023)",
    "date": "2023",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Diesel",
        "energyUnit": "L",
        "label": "Diesel · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 8.5,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 8.2–8.8 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  },
  {
    "id": "user-v29-187",
    "name": "Volkswagen · Touran 2.0 TDI 122CV (Mod. 2024)",
    "date": "2024",
    "tollClass": "A",
    "classHint": "A",
    "source": "Elenco veicoli fornito dall’utente",
    "modes": [
      {
        "fuel": "Diesel",
        "energyUnit": "L",
        "label": "Diesel · Reale",
        "urb": null,
        "ext": null,
        "aut": null,
        "avg": 5.8,
        "quality": "Reale",
        "note": "Dato reale riportato nell’elenco fornito. Valore/i indicato/i: 5.6–6.0 L/100 km; il costo usa la media dei valori riportati.",
        "source": "Elenco veicoli fornito dall’utente"
      }
    ]
  }
];
  root.ECOMOVE_CATALOG = (root.ECOMOVE_CATALOG || []).concat(extra);
})(globalThis);
