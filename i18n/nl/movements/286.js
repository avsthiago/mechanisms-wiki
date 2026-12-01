M507.tr(286, {
  title: "Nok en lichter",
  lede: "Een as schommelt heen en weer. Een gebogen arm erop, de teen genoemd, duwt omhoog tegen een platte lichter die aan een rechtopstaande stang vastzit. De stang tilt een klep van een stoommachine op en laat hem vallen als de teen terugzwaait.",
  alt: "Een gebogen arm op een ronde as reikt naar links onder een lange platte lichter. De lichter zit vast aan een rechtopstaande stang rechts, met een kleine klep aan het onderste uiteinde.",
  parts: {
    toe: { name: "Teen en schommelende as", note: "Een gebogen arm op een as die heen en weer schommelt. Hij drijft aan. Zijn punt duwt de lichter omhoog." },
    lifter: { name: "Lichter", note: "Een lange arm met een platte onderkant, vast aan de stang. De teen duwt ertegen." },
    rod: { name: "Hefstang", note: "Een rechtopstaande stang in een geleider, dus hij kan alleen op en neer." },
    valve: { name: "Klep", note: "Een schijf aan het onderste uiteinde van de stang. Hij sluit de opening eronder. Kijk hoe hij loskomt." }
  },
  controls: { a: { label: "Zwaai van de schommelende as", unit: " graden", presets: { "8": "Klein", "13": "Middel", "18": "Groot" } } },
  speed: { label: "Schommelsnelheid", unit: " zwaaien/min" },
  readouts: { a: "Schommelende as", l: "Klep opgetild", s: "Teen glijdt" },
  how: [
    "De as draait een klein stukje en de gebogen teen draait mee. De punt van de teen stijgt en duwt tegen de platte onderkant van de lichter. De lichter, de stang en de klep gaan samen omhoog.",
    "De punt van de teen beweegt langs een bocht, maar de lichter kan alleen recht omhoog. Dus de punt glijdt tijdens het tillen ook een stukje zijwaarts langs de lichter. De geleider houdt de stang rechtop. Als de as terugzwaait, brengt het gewicht van de klep de lichter weer op de teen omlaag.",
    "Probeer een kleine zwaai van de schommelende as en dan een grote. Kijk hoe de klep van zijn zitting komt. Vergelijk hoe hoog hij gaat en hoe ver de teen glijdt."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown toont alleen de teen, de lichter en de stang. De klep en zijn zitting, de geleider, het lager, de voet en alle maten zijn verzonnen. Er wordt aangenomen dat het gewicht van de klep de lichter op de teen laat rusten.",
  values: { " mm": " mm" },
  text: "Teen en lichter voor het bedienen van tuimelkleppen in stoommachines. De gebogen teen op de tuimelas werkt op de lichter die aan de hefstang zit, om de klep op te tillen."
});
