M507.tr(324, {
  title: "Evenwijdige liniaal met kruisarmen",
  lede: "Twee linialen zijn verbonden door twee armen die kruisen als een schaar. Als de linialen opengaan of dichtgaan, blijven hun randen evenwijdig en hun uiteinden op één lijn. Een potlood langs de rand trekt lijnen die elkaar nooit ontmoeten.",
  alt: "Twee lange platte linialen boven elkaar op een vel papier, verbonden door twee gekruiste armen met een pen waar ze kruisen. De armen eindigen in pennen die in een sleuf links in elke liniaal schuiven. Een potlood trekt lijnen langs de bovenrand van de bovenste liniaal.",
  parts: {
    held: { name: "Onderste liniaal", note: "Op het papier gedrukt en stilgehouden. Hij heeft een sleuf vlak bij zijn linkeruiteinde." },
    moving: { name: "Bovenste liniaal", note: "Beweegt recht omhoog en omlaag over de pagina. Zijn uiteinden blijven op één lijn met de onderste liniaal." },
    arms: { name: "Kruisarmen", note: "Twee even lange armen met een pen waar ze kruisen. Het ene uiteinde van elke arm zit met een pen vast aan een liniaal. Het andere uiteinde heeft een pen die in een sleuf schuift." },
    pencil: { name: "Potlood", note: "Tekent langs de bovenrand van de bovenste liniaal. Kijk hoe de lijnen zich opstapelen." }
  },
  controls: { step: { label: "Ruimte tussen de lijnen", presets: { "6": "Klein", "12": "Gemiddeld", "16": "Groot" } } },
  speed: { label: "Snelheid", unit: " cycli/min" },
  readouts: { g: "Opening", n: "Lijnen" },
  how: [
    "De twee armen zijn even lang en kruisen in hun midden. Als de linialen uit elkaar gaan, openen de armen zich gelijkmatig aan beide kanten van het kruispunt. Zo gaat de bovenste liniaal recht omhoog en kantelt nooit.",
    "Het uiteinde van elke arm dat niet vastzit schuift in een sleuf. Als de armen opengaan, staan ze steiler, dus ze reiken minder ver opzij. De pennen schuiven langs de sleuven om dat mogelijk te maken.",
    "Probeer Klein, dan Groot. Kijk hoe de pennen in de sleuven schuiven terwijl de potloodlijnen evenwijdig blijven."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Het vel papier en het potlood zijn toegevoegd om de lijnen te laten zien. De lengtes van de sleuven, de lengtes van de armen en de diktes zijn verzonnen. In het echt houd je de ene liniaal vast en duw je de andere; hier blijft de onderste stil.",
  values: { "of": "van" },
  text: "Samengestelde evenwijdige liniaal, bestaande uit twee eenvoudige linialen A, A, verbonden door twee gekruiste armen die in het midden van hun lengte met elkaar scharnieren, elk aan het ene uiteinde scharnierend aan een van de linialen, en met de andere verbonden door een sleuf en een glijdende pen, zoals bij B getoond. Hierbij blijven zowel de uiteinden als de randen evenwijdig. Het bouwprincipe van de verschillende afgebeelde linialen wordt benut bij de vorming van sommige onderdelen van machines."
});
