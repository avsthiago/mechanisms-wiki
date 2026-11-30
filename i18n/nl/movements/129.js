M507.tr(129, {
  title: "Chinese windas",
  lede: "Een touw wordt op het dikke deel van een trommel gewonden terwijl het van het dunne deel afrolt. In de lus touw ertussen hangt een katrol met een haak. De haak stijgt bij elke draai van de zwengel maar een klein stukje, dus hij kan een zeer zware last optillen.",
  alt: "Een trommel met een dikke helft en een dunne helft draait tussen twee rechtopstaande palen. Eén touw loopt van de dikke helft omlaag onder een katrol met een haak door en weer omhoog naar de dunne helft.",
  parts: {
    handle: { name: "Zwengel", note: "Een kruk aan het eind van de trommel. Draai eraan en de hele trommel draait." },
    barrel: { name: "Trommel", note: "Een dikke helft en een dunne helft op dezelfde as, dus beide draaien samen. Op beide is touw gewonden." },
    rope: { name: "Touw", note: "Eén touw. Het wordt op de dikke helft gewonden en van de dunne helft afgerold, en de lus ertussen draagt de katrol." },
    pulley: { name: "Katrol", note: "Een wiel dat in de lus hangt. Het draait langzaam omdat de twee kanten van het touw in tegengestelde richting bewegen." },
    block: { name: "Haak", note: "Het frame onder de katrol, met een haak voor de last. Kijk hoe langzaam hij stijgt." }
  },
  controls: { small: { label: "Dunne helft van de trommel", options: { "27": "Bijna even dik", "22": "Iets dunner", "18": "Dunner", "12": "Veel dunner" } } },
  readouts: { t: "Zwengel", h: "Stijging van de haak" },
  how: [
    "Draai aan de zwengel. De trommel draait en het touw wordt op de dikke helft gewonden. Op hetzelfde moment rolt het van de dunne helft af. De katrol hangt in de lus ertussen, dus hij wordt omhoog getrokken.",
    "De dikke helft neemt meer touw op dan de dunne helft laat afrollen. De lus wordt korter met het verschil, en die verkorting wordt gedeeld door de twee kanten. De haak stijgt dus per omwenteling met de helft van het verschil tussen de twee stukken touw.",
    "Een kleine stijging per omwenteling betekent dat een kleine kracht van de hand een grote last kan optillen. Probeer de dunne helft Bijna even dik, dan Veel dunner, en kijk naar de stijging van de haak en het aantal keer draaien."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De twee palen, de voet, de kruk en de maten zijn verzonnen. Brown laat geen zwengel zien. De touwwindingen op de trommel blijven hetzelfde terwijl hij draait; alleen de lengtes touw die naar beneden hangen worden berekend. Het touw loopt een beetje schuin van de trommel naar het midden van de katrol. De getoonde omwentelingen zijn zo gekozen dat de haak vrij blijft van de trommel.",
  values: { " turns": " keer" },
  text: "Chinese windas. Dit berust op dezelfde beginselen als de micrometerschroef 111. De beweging van de katrol bij elke omwenteling van de windas is gelijk aan de helft van het verschil tussen de grotere en de kleinere omtrek van de windastrommel."
});
