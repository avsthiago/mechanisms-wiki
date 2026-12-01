M507.tr(450, {
  title: "Perspomp",
  lede: "Een pomp die water naar buiten perst in plaats van het op te tillen. De zuiger is massief, dus hij zuigt water aan op weg omhoog en perst het eruit op weg omlaag. Hij kan water door een pijp sturen zo hoog als je kunt duwen.",
  alt: "Een pomp die in het midden is opengesneden. Een massieve zuiger glijdt in een buis met open bovenkant en wordt bediend door een zwengel aan een korte zwaaiende schakel. Een scharnierende klep bedekt het gat in de bodem. Een zijgang verlaat de onderkant van de buis, gaat naar links en omhoog naar een klepdeksel en verder omhoog door een hoge pijp. Blauwe stippen laten het water zien.",
  parts: {
    handle: { name: "Zwengel en stang", note: "De zwengel hangt links aan een korte zwaaiende schakel, zodat de stang recht op en neer kan." },
    piston: { name: "Zuiger", note: "Massief, met een leren band eromheen. Er kan geen water langs." },
    valves: { name: "Kleppen", note: "Een scharnierende klep in de bodem laat water binnen. Een deksel onder de koepel laat het eruit. Kijk naar de rode merktekens: ze gaan nooit tegelijk open." },
    body: { name: "Pomplichaam", note: "De buis waarin de zuiger glijdt, de pijp van de put eronder en de gang naar de hoge uitlaatpijp." }
  },
  closed: "Pomp",
  speed: { label: "Slagen", unit: " per min" },
  readouts: { q: "Opgepompt", s: "Slag" },
  how: [
    "Kijk naar de zuiger terwijl hij stijgt. Hij laat een lege ruimte eronder achter en water uit de put perst omhoog door de klep in de bodem om die te vullen. Het deksel onder de koepel blijft dicht, dus er komt niets terug door de uitlaatpijp.",
    "Nu komt de zuiger omlaag. De klep in de bodem valt dicht, dus het water kan niet terug naar de put. Het heeft maar één weg naar buiten: langs de gang, omhoog voorbij het deksel en in de hoge pijp. Het water verlaat de pomp alleen bij deze slag, in stoten.",
    "Hoe harder je duwt, hoe hoger het water kan gaan. Probeer een lage snelheid, dan een hoge, en kijk naar de stoten bovenin de pijp. Kies Gesloten om de pomp te zien zoals hij er van buiten uitziet."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening, die een opengewerkte tekening is. De voorste helft van de pomp is weggelaten, zodat je erin kunt kijken. De gang van de buis naar de koepel is getekend als één eenvoudige pijp. De maten, de vorm van de kleppen en de verzonnen maat voor de liters komen niet uit het boek. De uitlaatpijp is afgekort en het model begint met de pomp vol water.",
  values: { "Up": "Omhoog", "Down": "Omlaag", "Stopped": "Gestopt" },
  text: "Gewone perspomp met twee kleppen. De cilinder staat boven het water en is voorzien van een massieve zuiger. Eén klep sluit de uitlaatpijp en de andere sluit de zuigpijp. Als de zuiger stijgt, is de zuigklep open en stroomt water in de cilinder, terwijl de uitlaatklep gesloten is. Bij de daling van de zuiger sluit de zuigklep en wordt het water door de uitlaatklep omhoog geperst, tot elke afstand of hoogte."
});
