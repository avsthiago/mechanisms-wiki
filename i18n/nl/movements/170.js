M507.tr(170, {
  title: "Regulateur met gekruiste armen",
  lede: "Twee zware ballen zwaaien naar buiten als de spil sneller draait. Hun armen kruisen bovenaan en trekken een stang omlaag. De stang sluit de stoomklep, zodat de machine niet op hol slaat.",
  alt: "Een opstaande spil met twee ronde ballen aan armen die elkaar kruisen bij een scharnier op de spil. De armen reiken omhoog voorbij het scharnier. Twee korte schakels verbinden hun bovenuiteinden met een stang erboven. Onderaan laat een paar kegeltandwielen de spil draaien vanaf een zijwaartse as.",
  parts: {
    drive: { name: "Spil en tandwielen", note: "De machine draait de zijwaartse as. Een paar kegeltandwielen laat de opstaande spil draaien. De armen scharnieren eraan." },
    arms: { name: "Gekruiste armen", note: "Elke arm heeft aan het ene uiteinde een bal. De armen kruisen bij het scharnier. Het lange uiteinde van elke arm reikt erboven omhoog." },
    balls: { name: "Ballen", note: "Zware ballen. Ze vliegen naar buiten als de snelheid stijgt. Kijk hoe ver ze zwaaien." },
    links: { name: "Schakels", note: "Twee korte staven. Ze verbinden de bovenuiteinden van de armen met de stang." },
    rod: { name: "Klepstang", note: "Hij draait niet. Hij schuift op en neer. De rode band laat zien hoe ver hij is bewogen. Hij gaat naar de stoomklep." }
  },
  controls: { spring: { label: "Veer op de klepstang", options: { none: "Geen", light: "Licht", strong: "Sterk" } } },
  readouts: { ang: "Ballen naar buiten", rod: "Stang omlaag" },
  speed: { label: "Snelheid van de machine", unit: " tpm" },
  how: [
    "De machine draait de spil via twee kegeltandwielen. De twee ballen draaien mee. Draaiende ballen willen naar buiten vliegen, en ze zwaaien weg van de spil.",
    "De armen kruisen bij het scharnier. Als de ballen naar buiten zwaaien, zwaaien de andere uiteinden van de armen dus naar binnen. Twee korte schakels verbinden die uiteinden met de stang. De stang wordt omlaag getrokken en de stoomklep sluit een beetje. Als de machine langzamer gaat, zakken de ballen, stijgt de stang en gaat de klep open.",
    "Schuif de snelheidsregelaar omhoog en kijk naar de ballen en de stang. Onder een bepaalde snelheid hangen de ballen gewoon. Probeer dan een sterkere veer op de stang. De ballen hebben meer snelheid nodig om hem te bewegen."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Het frame, de lagers, de maten van de tandwielen, het gewicht van de ballen, de veer van de stang en het bovenuiteinde van de stang zijn verzonnen. Aanslagen voorkomen dat de ballen elkaar raken en dat ze te hoog gaan. De gebogen staaf in de tekening is gemaakt als twee helften die langs elkaar schuiven. De klep is niet getoond. De draaiing is vier keer langzamer getekend dan de getoonde snelheid, zodat je oog hem kan volgen. De ballen zwaaien naar buiten zoals ze bij de echte snelheid zouden doen.",
  values: {},
  text: "Een andere vorm van regulateur voor een stoommachine. In plaats van dat de armen met een geleider op een spil zijn verbonden, kruisen ze elkaar en zijn ze naar boven toe verlengd voorbij de top ervan en met de klepstang verbonden door twee korte schakels."
});
