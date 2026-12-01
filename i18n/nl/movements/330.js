M507.tr(330, {
  title: "Gevorkte drijfstang",
  lede: "De zuigerstang is langer gemaakt, en zijn bovenuiteinde schuift in een vaste geleider boven de kruiskop. De geleider houdt de stang recht. De drijfstang splitst zich onderaan in een vork, zodat de zuigerstang tussen de twee poten door kan.",
  alt: "Een rechtopstaande zuigerstang komt uit een cilinder omhoog door een vaste geleider. Een drijfstang van een kleine kruk op een zijas eindigt in een vork waarvan de twee poten aan weerszijden van de zuigerstang gaan.",
  parts: {
    crank: { name: "Kruk", note: "Een plaat aan het eind van de as met een pen vlak bij de rand. De pen gaat in een cirkel rond." },
    rod: { name: "Gevorkte stang", note: "Eén staaf bovenaan. Onderaan splitst hij zich in twee poten die aan weerszijden van de zuigerstang gaan." },
    head: { name: "Kruiskop", note: "Een klein blok op de zuigerstang. Een pen erdoor houdt de twee poten van de vork vast." },
    pistonrod: { name: "Zuigerstang", note: "Loopt van de zuiger omhoog door de geleider. Kijk hoe hij rechtop blijft terwijl de gevorkte stang erboven zwaait." },
    piston: { name: "Zuiger", note: "Een schijf in de cilinder. Stoom duwt hem op en neer." }
  },
  controls: { r: { label: "Slag van de kruk", presets: { "14": "Kort", "26": "Gemiddeld", "36": "Lang" } } },
  readouts: { p: "Zuigerstang", t: "Vork helt", s: "Slag" },
  closed: "Cilinder",
  how: [
    "De krukpen gaat rond en trekt de gevorkte stang op en neer. De stang zwaait ook heen en weer, naar je toe en van je af. Zonder iets daartegen zou die zwaai de zuigerstang opzij duwen.",
    "De zuigerstang loopt door een geleider die aan het frame vastzit, boven de vork. De geleider houdt de bovenkant van de stang in lijn met de cilinder, dus de stang kan alleen op en neer. De twee poten van de vork gaan aan weerszijden van de geleider, dus niets raakt elkaar.",
    "Probeer een korte slag, dan een lange. Bij de lange slag zwaait de vork verder, maar de zuigerstang blijft rechtop. Kies Dicht om de cilinder te zien zoals hij van buiten eruitziet."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De kruk draait dwars op het beeld, dus de stang zwaait naar je toe en van je af. Brown laat ook een cilinder rechts hangen zien; die doet hier niets en is weggelaten. De cilinder, zijn deksel, de basis, de arm die de geleider vasthoudt en alle maten zijn verzonnen. De arm loopt achter de vork langs, zodat de poten erlangs kunnen zwaaien. De cilinder is doorzichtig, zodat je de zuiger kunt zien.",
  text: "De zuigerstang is verlengd en werkt in een geleider A, die in lijn ligt met het midden van de cilinder. Het onderste deel van de drijfstang is gevorkt, zodat het bovenste deel van de zuigerstang er doorheen kan."
});
