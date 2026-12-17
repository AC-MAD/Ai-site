## JSON-Format (Import/Export)

```json
{
  "format": "klausur-engine/v1",
  "sets": [{
    "title": "Mein Set", "description": "", "timeLimit": 30,
    "questions": [
      { "type": "mc", "prompt": "Frage?", "options": ["A", "B", "C"], "correct": [1], "points": 1, "explanation": "optional" },
      { "type": "open", "prompt": "Erkläre …", "solution": "Musterlösung", "keywords": ["Begriff"], "points": 2 }
    ]
  }]
}
```

Bewertung: MC volle Punkte nur bei exakt richtiger Auswahl; offene Fragen per Selbstbewertung (0 / ½ / voll). Orientierungsnote nach eigener linearer Skala (50 % = 4,0), nicht offiziell. Das Beispielset enthält nur selbst formulierte, generische Fragen.

