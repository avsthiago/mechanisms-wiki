M507.tr(81, {
  title: "Tandwiel met gedeeltelijke tanden en veertandheugel",
  lede: "Een tandwiel met tanden op maar een deel van zijn rand tilt een getande stang op en laat hem dan los. Een veer trekt de stang weer omlaag, klaar voor de volgende lift. Een gelijkmatige draaiing wordt een langzame lift en een snelle val.",
  alt: "Een rechtopstaande stang met tanden over een deel van zijn lengte, vastgehouden in twee geleiders. Een tandwiel rechts heeft tanden op maar een deel van zijn rand. Boven de stang verbindt een spiraalveer de bovenste geleider met een plaat op het bovenste eind van de stang.",
  parts: {
    gear: { name: "Aandrijvend tandwiel", note: "Een tandwiel met tanden op maar een deel van zijn rand, de rest glad. Kijk naar de rode streep om zijn omwentelingen te tellen." },
    rod: { name: "Getande stang", note: "Een rechte balk met tanden, een tandheugel genoemd. Hij schuift op en neer in twee vaste geleiders." },
    spring: { name: "Veer", note: "Gehaakt tussen de bovenste geleider en de plaat boven op de stang. Hij rekt uit als de stang omhoog gaat en trekt hem weer omlaag." }
  },
  controls: { k: { label: "Tanden op het tandwiel", options: { "3": "3 tanden", "5": "5 tanden", "7": "7 tanden" } } },
  readouts: { h: "Stang", n: "Liften" },
  how: [
    "Het tandwiel draait de hele tijd met de klok mee. Terwijl zijn tanden langs de stang gaan, haken ze in de tanden van de stang en duwen ze de stang omhoog. De veer erboven rekt uit als de stang stijgt.",
    "Dan verlaat de laatste tand de stang. Het gladde deel van de rand is te klein om de tanden van de stang te raken, dus niets houdt de stang meer omhoog. De veer trekt hem recht terug omlaag tegen zijn stop. Daar wacht hij tot de eerste tand weer rondkomt en in dezelfde opening valt als eerst.",
    "Hoe meer tanden het tandwiel heeft, hoe hoger de stang komt en hoe korter hij rust. Probeer 3 tanden, dan 7, en kijk hoe hoog de stang klimt."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown's veer duwt de stang omlaag; hier hangt hij aan de bovenste geleider en trekt hij, wat dezelfde paar onderdelen vraagt. De plaat erachter, de geleiders, de stop onder de stang, de afmetingen en het aantal tanden zijn verzonnen. De keuze van 3 of 5 tanden is toegevoegd ter vergelijking.",
  values: { "lifting": "omhoog", "falling": "vallend", "resting": "rustend" },
  text: "Afwisselende rechtlijnige beweging wordt gegeven aan de tandheugelstang, B, door de ononderbroken omwenteling van het verminkte rechte tandwiel, A, waarbij de spiraalveer, C, de stang terugdrijft naar haar oorspronkelijke stand op de tanden van het tandwiel A, dat de tandheugel verlaat."
});
