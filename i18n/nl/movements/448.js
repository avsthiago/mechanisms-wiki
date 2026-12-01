M507.tr(448, {
  title: "Gewone zuigpomp",
  lede: "De pomp die je met de hand bedient op een oud boerenerf. Elke keer dat de zwengel omlaag gaat, tilt een zuiger in de buis het water erboven op en een deel stroomt uit de tuit. Twee kleine kleppen zorgen dat het water alleen omhoog gaat.",
  alt: "Een pomp die in het midden is opengesneden. Een smalle buis verbreedt zich bovenin tot een kom met links een tuit. Een zwengel op een scharnier rechtsboven beweegt een stang die omlaag loopt naar een zuiger in de buis. De zuiger heeft bovenop een klein klepdeksel en onderin de buis zit nog een klepdeksel. Blauwe stippen laten het water zien.",
  parts: {
    handle: { name: "Zwengel en stang", note: "Duw het lange uiteinde van de zwengel omlaag en het korte uiteinde tilt de stang en de zuiger omhoog." },
    piston: { name: "Zuiger", note: "Een ring met een leren band die strak in de buis past. Hij is in het midden hol, met bovenop een klep, zodat water er op weg naar beneden doorheen kan." },
    valves: { name: "Kleppen", note: "Twee deksels die omhoog gaan om water door te laten en vallen om te voorkomen dat het terugstroomt. Kijk naar de rode knoppen: de ene klep gaat open terwijl de andere sluit." },
    body: { name: "Pomplichaam", note: "De buis, de brede kom bovenin en de tuit. De pijp eronder reikt omlaag in de put." }
  },
  controls: { d: { label: "Diepte tot het water", presets: { 4: "4 m", 9: "9 m", 12: "12 m" } } },
  closed: "Pomp",
  speed: { label: "Slagen", unit: " per min" },
  readouts: { q: "Opgepompt", s: "Slag" },
  how: [
    "Kijk naar de zuiger terwijl hij stijgt. Het deksel bovenop wordt dichtgedrukt, dus hij tilt al het water erboven op. Eronder gaat de onderste klep open en water uit de put stroomt omhoog om de ruimte te vullen. Als het water erboven de tuit bereikt, stroomt het eruit.",
    "Op weg omlaag valt de onderste klep dicht, dus er gaat geen water terug naar de put. Het deksel op de zuiger gaat juist omhoog en de zuiger glijdt omlaag door het water. Bij deze slag stroomt er niets uit. Het water blijft waar het is, klaar om weer opgetild te worden.",
    "Het water eronder wordt omhoog geduwd door de lucht die op de put drukt, niet getrokken. Die duw kan maar ongeveer 10 m water omhoog houden. Probeer 4 m, dan 12 m, en kijk hoe de buis leeg blijft. Kies Gesloten om de pomp te zien zoals hij er van buiten uitziet."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening, die een opengewerkte tekening is. De voorste helft van de pomp is weggelaten, zodat je erin kunt kijken. De maten, de vorm van de kleppen en de verzonnen maat voor de liters komen niet uit het boek. De pijp naar de put is afgekort en het model begint met de pijp al vol water.",
  values: { "Up": "Omhoog", "Down": "Omlaag", "Stopped": "Gestopt" },
  text: "Gewone zuigpomp. Bij de opwaartse slag van de zuiger of emmer gaat de onderste klep open en sluit de klep in de zuiger. De lucht wordt uit de zuigpijp gezogen en het water stroomt omhoog om de leegte te vullen. Bij de neerwaartse slag is de onderste klep gesloten en gaat de klep in de zuiger open, en het water gaat eenvoudig door de zuiger heen. Het water boven de zuiger wordt opgetild en stroomt bij elke opwaartse slag uit de tuit. Deze pomp kan water niet hoger dan dertig voet opvoeren."
});
