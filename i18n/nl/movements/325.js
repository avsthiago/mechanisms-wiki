M507.tr(325, {
  title: "Evenwijdige liniaal met zwaaiarmen",
  lede: "Twee linialen zijn verbonden door twee even lange armen die zwaaien als hekken. De linialen kunnen openen of sluiten, maar hun randen blijven altijd evenwijdig. Een potlood langs de rand trekt lijnen die elkaar nooit ontmoeten.",
  alt: "Twee lange platte linialen boven elkaar op een vel papier, verbonden door twee schuine armen met aan elk uiteinde een pen. Een potlood trekt lijnen langs de bovenrand van de bovenste liniaal.",
  parts: {
    held: { name: "Onderste liniaal", note: "Op het papier gedrukt en stilgehouden." },
    moving: { name: "Bovenste liniaal", note: "Zwaait omhoog en opzij als de armen draaien, maar kantelt nooit." },
    arms: { name: "Zwaaiarmen", note: "Twee even lange armen, aan beide uiteinden vastgepend. Ze blijven altijd evenwijdig aan elkaar." },
    pencil: { name: "Potlood", note: "Tekent langs de bovenrand van de bovenste liniaal. Kijk hoe de lijnen zich opstapelen." }
  },
  controls: { step: { label: "Ruimte tussen de lijnen", presets: { "6": "Klein", "12": "Gemiddeld", "16": "Groot" } } },
  speed: { label: "Snelheid", unit: " cycli/min" },
  readouts: { g: "Opening", n: "Lijnen" },
  how: [
    "Elke liniaal heeft twee pennen, en de twee armen verbinden ze in paren. De afstand tussen de pennen is op beide linialen hetzelfde, en de armen zijn even lang. Die vier pennen en twee linialen vormen altijd een scheve doos, een parallellogram.",
    "In een parallellogram blijven tegenover elkaar liggende zijden evenwijdig, hoe scheef het ook staat. Dus de bovenste liniaal schuift omhoog en een beetje opzij, en draait nooit. Het potlood trekt evenwijdige lijnen.",
    "Probeer Klein, dan Groot. Kijk hoe de armen steiler gaan staan en de bovenste liniaal opzij schuift."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Het vel papier en het potlood zijn toegevoegd om de lijnen te laten zien. De lengte van de armen, de plaats van de pennen en de diktes zijn verzonnen. In het echt houd je de ene liniaal vast en duw je de andere; hier blijft de onderste stil.",
  values: { "of": "van" },
  text: "Evenwijdige liniaal, bestaande uit twee eenvoudige linialen A, B, verbonden door twee scharnierende zwaaiarmen C, C."
});
