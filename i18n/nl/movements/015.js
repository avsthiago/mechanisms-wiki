M507.tr(15, {
  title: "White's katrollen",
  lede: "Twee blokken, elk met één wiel met drie groeven van verschillende grootte. Eén touw loopt heen en weer ertussen, zodat zes touwen het gewicht delen. De groeven hebben zo'n grootte dat elk wiel als één stuk draait en het touw nooit schuurt.",
  alt: "Twee katrolblokken, een aan een balk gehangen en een met een gewicht. Elk houdt een wiel met drie groeven die in grootte afnemen. Eén touw loopt heen en weer tussen de groeven en omlaag naar een kleine lier.",
  parts: {
    upper: { name: "Bovenste blok", note: "Hangt aan de balk en beweegt niet. Het uiteinde van het touw zit onderaan vast." },
    lower: { name: "Onderste blok", note: "Draagt het gewicht en gaat ermee omhoog." },
    sheaves: { name: "Groefwielen", note: "Elk wiel heeft drie groeven. Het onderste heeft de groottes 1, 3 en 5, het bovenste 2, 4 en 6. De donkere streep laat zien dat ze draaien." },
    rope: { name: "Touw", note: "Eén lang touw van het vaste uiteinde naar de lier. Elk deel heeft een rood merkteken: hoe dichter bij de lier, hoe sneller het loopt." },
    weight: { name: "Gewicht", note: "100 kg, gedeeld door de zes touwen die het onderste blok omhooghouden." },
    winch: { name: "Lier", note: "Haalt het touw op. Ze doet het werk van een hand die trekt." }
  },
  controls: { k: { label: "Elk blok heeft", options: { solid: "Eén groefwiel", loose: "Losse katrollen" } } },
  readouts: { r: "Touw getrokken", l: "Gewicht omhoog" },
  how: [
    "Tel de touwen tussen de twee blokken. Het zijn er zes, en alle zes houden het onderste blok omhoog. De lier hoeft dus maar een zesde van het gewicht te trekken.",
    "Til het gewicht nu een klein stukje op, zeg 1 cm. Elk touw tussen de blokken moet 1 cm korter worden. Begin bij het vaste uiteinde. Het eerste touw heeft 1 cm nodig, dus 1 cm touw loopt rond de eerste onderste groef. Het volgende touw heeft ook zijn eigen 1 cm nodig, dus 2 cm loopt over de eerste bovenste groef. Dan 3, 4, 5 en 6 cm. Daarom haalt de lier 6 cm op.",
    "Een groef die twee keer zo groot is, voert in één draai twee keer zoveel touw mee. Groeven van de groottes 1, 3 en 5 onderaan en 2, 4 en 6 bovenaan laten dus elk wiel als één massief stuk draaien zonder te schuren. Probeer losse katrollen: ze zijn allemaal even groot, dus elk moet met zijn eigen snelheid draaien."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown geeft de kracht als 1 tot 7. Tel je de touwen in zijn tekening, dan houden er zes het onderste blok omhoog, wat 1 tot 6 geeft, en dat toont het model. Brown laat het uiteinde van het touw los hangen; er is een kleine lier toegevoegd om eraan te trekken. Het gewicht, de groottes en de plek waar het touw vastzit zijn verzonnen. Echte wielen schuren nog steeds een beetje op hun pennen.",
  text: "Stelt voor wat bekend staat als White's katrollen, die kunnen worden gemaakt met afzonderlijke losse katrollen, of waarbij een reeks groeven in een massief blok kan worden gesneden, met doorsneden die in verhouding staan tot de snelheid van het touw; dat wil zeggen 1, 3 en 5 voor het ene blok, en 2, 4 en 6 voor het andere. Kracht als 1 tot 7."
});
