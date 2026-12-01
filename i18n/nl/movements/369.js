M507.tr(369, {
  title: "Cycloïdale slinger",
  lede: "Een slinger waarvan het koord tijdens het zwaaien tegen twee gebogen wangen legt. De wangen buigen de baan van het slingergewicht tot een kromme die een cycloïde heet. Dan duurt elke zwaai precies even lang, groot of klein, en dat heeft een klok nodig.",
  alt: "Een balk met twee gebogen wangen eronder, een aan elke kant van een koord. Een paars gewicht aan het koord zwaait langs een stippellijn, en het koord ligt aan elk eind van de zwaai tegen een wang. Een lichte slinger aan een recht koord zwaait ervoor ter vergelijking.",
  parts: {
    cheeks: { name: "Wangen", note: "Twee gebogen platen onder de balk. Hun randen zijn gesneden in een cycloïde, de kromme die een punt op de rand van een rollend wiel tekent." },
    cord: { name: "Koord", note: "Hangt aan de balk tussen de wangen. Als het gewicht uitzwaait, ligt het koord tegen een wang, zodat het deel dat zwaait korter wordt." },
    bob: { name: "Slingergewicht", note: "Het gewicht. Het volgt de stippellijn, ook een cycloïde. Kijk hoe elke zwaai even lang duurt." },
    ghost: { name: "Gewone slinger", note: "Een gewone slinger van dezelfde lengte aan een recht koord, hangend aan een pen ervoor. Hij is er om mee te vergelijken." }
  },
  controls: { amp: { label: "Grootte van de zwaai", options: { small: "Klein", mid: "Middel", large: "Groot" } } },
  readouts: { cyc: "Cycloïdale zwaai", circ: "Gewone zwaai" },
  how: [
    "Het slingergewicht zwaait heen en weer. Bij de uiteinden van zijn zwaai ligt het koord tegen een van de gebogen wangen. Alleen het deel onder de wang kan zwaaien, dus het gewicht klimt steiler dan aan een gewoon koord.",
    "Bij een gewone slinger duurt een grote zwaai iets langer dan een kleine. De wangen lossen dat op. Ze laten het gewicht over een cycloïde lopen, en op die kromme trekt de helling altijd terug in verhouding tot de afstand tot het midden. Een wijde zwaai gaat dus precies genoeg sneller, en elke zwaai duurt even lang.",
    "De twee getallen meten een hele zwaai, heen en terug. Probeer Klein, dan Groot. De cycloïdale tijd blijft gelijk. De gewone slinger wordt langzamer en raakt achter op het slingergewicht."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De pen en de lichte gewone slinger ervoor zijn toegevoegd om te vergelijken. De balk is los getoond, zonder de muur of klokkast waaraan hij zou hangen. De tijd van een zwaai is verzonnen. Lucht en wrijving zijn weggelaten, dus de zwaaien sterven nooit uit.",
  values: { "timing": "meting" },
  text: "Cycloïdale oppervlakken, die de slinger in een cycloïdale kromme laten bewegen, waardoor de uitwijkingen isochroon of even lang duren."
});
