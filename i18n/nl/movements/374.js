M507.tr(374, {
  title: "Trapper, riem en excentriek",
  lede: "Een voetpedaal, een trapper, wipt op en neer. Een riem verbindt hem met een schijf buiten het midden, een excentriek, op een as. De as draait rond en rond. Een zwaar wiel op de as houdt hem draaiende over de dode punten heen.",
  alt: "Een lange taps toelopende trapper draait om zijn rechter eind. Een kleine rol erop is met een eindeloze riem verbonden met een grote schijf die buiten het midden op een as erboven zit. Een stippellijncirkel toont waar de schijf een halve omwenteling later is. Een zwaar vliegwiel zit achter de schijf.",
  parts: {
    shaft: { name: "As en vliegwiel", note: "De as draait rond. Het zware vliegwiel erop voert de draaiing voorbij de punten waar de trapper niet trekt." },
    ecc: { name: "Excentriek", note: "Een grote schijf die buiten zijn middelpunt op de as vastzit. De rode streep toont hem draaiend. De stippellijncirkel is waar de schijf een halve omwenteling later zal zijn." },
    band: { name: "Eindeloze riem", note: "Een gesloten lus om de schijf en de rol. Hij is altijd strak, dus altijd even lang." },
    treadle: { name: "Trapper", note: "Het voetpedaal. Het zwaait om een pen aan zijn rechter eind." },
    roller: { name: "Rol", note: "Een klein wiel op de trapper dat het onderste eind van de riem vasthoudt." }
  },
  controls: { throw: { label: "Hoe ver de schijf uit het midden zit", presets: { "15": "Weinig", "33": "Zoals getekend", "50": "Veel" } } },
  readouts: { a: "Trapper", y: "Voeteneind" },
  speed: { label: "Snelheid van de as" },
  how: [
    "Kijk naar de grote schijf. Hij zit buiten zijn midden op de as vast, dus als de as draait, gaat het midden van de schijf rond in een cirkel. De stippellijncirkel toont de schijf een halve omwenteling later.",
    "De riem is een gesloten lus met vaste lengte. Hij blijft strak om de schijf en de rol. Als de schijf omhoog zwaait, wordt de rol omhoog getrokken. Als de schijf omlaag zwaait, wordt de rol omlaag geduwd. Daarom wipt de trapper.",
    "In een echte werkplaats werkt het andersom: een voet duwt de trapper en de riem draait de as. Waar de trapper en de riem op een lijn liggen, heeft de duw geen draaiend effect, dus het vliegwiel draait door. Probeer een kleine verschuiving, dan een grote, en kijk hoe ver de trapper zwaait."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Hier wordt de as gedraaid en volgt de trapper, wat dezelfde beweging geeft als een voet die duwt. Het vliegwiel, de steunen en de maten zijn verzonnen. De riem is strak getoond en slipt niet.",
  values: {},
  text: "Draaiende beweging van een as vanaf een trapper door middel van een eindeloze band die loopt van een rol op de trapper naar een excentriek op de as."
});
