M507.tr(473, {
  title: "Waterluchtpomp",
  lede: "Een simpele pomp om slechte lucht uit een diepe put te zuigen. Een ton hangt ondersteboven in een grotere ton water en twee hefbomen tillen hem op en laten hem zakken. Twee klepjes die alleen omhoog openen sturen de lucht één kant op.",
  alt: "Een houten frame met bovenop twee lange hefbomen. Touwen van de hefbomen kruisen elkaar en houden een vat omhoog dat ondersteboven in een grotere ton water staat. Beide tonnen zijn middendoor opengesneden. Een pijp komt door de bodem van de grote ton omhoog tot net boven het water.",
  parts: {
    vat: { name: "Watertoon", note: "De grote ton, bijna tot de rand gevuld met water. Het water dicht de onderkant van de bovenste ton af, zodat er geen lucht van onderen naar binnen kan sluipen." },
    bell: { name: "Bovenste ton", note: "Staat ondersteboven in het water. Hij heeft bovenop een korte pijp met een klepje. Als je hem optilt, komt er ruimte vrij voor lucht erin. Als je hem laat zakken, wordt de lucht eruit geperst." },
    pipe: { name: "Zuigpijp", note: "Komt uit de put en stijgt door het water tot net boven het oppervlak. Hij eindigt in een klepje." },
    flaps: { name: "Klepjes", note: "Twee kleine deksels die alleen omhoog kunnen openen. Kijk hoe ze om de beurt werken: het onderste gaat open als de ton stijgt, het bovenste als hij daalt." },
    levers: { name: "Hefbomen", note: "Twee lange staven op pennen bovenaan het frame. Door aan de hangende handvatten te trekken gaat de bovenste ton omhoog aan zijn gekruiste touwen." }
  },
  controls: { stroke: { label: "Slag", options: { short: "Kort", full: "Volledig" } } },
  speed: { label: "Pompen", unit: " per min" },
  readouts: { p: "Binnenin", v: "Afgezogen gas" },
  closed: "Tonnen",
  how: [
    "Kijk hoe de bovenste ton in het water op en neer gaat. Als hij stijgt, gaat het klepje op de pijp open en stroomt er gas uit de put omhoog in de ton. Als hij daalt, sluit dat klepje, gaat het klepje bovenop open en wordt het gas de open lucht in geduwd.",
    "Het water werkt als een afdichting. Er kan geen lucht onder de rand van de bovenste ton door naar binnen, dus de enige wegen in en uit zijn de twee klepjes. Als je de ton optilt, komt er meer ruimte binnenin, dus de lucht erin wordt ijler en het gas uit de put wordt naar binnen geduwd om haar te vullen. Als je de ton laat zakken, wordt dat gas samengeperst en kan het alleen bovenaan ontsnappen. Brown zegt dat deze pomp werd gebruikt om een zwaar, verstikkend gas uit een diepe schacht te halen.",
    "Probeer een korte slag, dan een volledige. Tel hoeveel gas elke slag afzuigt. Kies Gesloten om de tonnen te zien zoals ze van buiten eruitzien."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Beide tonnen zijn middendoor opengesneden, zodat je de binnenkant ziet. Het frame is getekend met twee bovenbalken, zodat de touwen ertussendoor kunnen, en het plankje onder de ton, de manier waarop de pijp de ton verlaat en alle maten zijn verzonnen. De stippen laten het gas zien. Het water in de bovenste ton zakt en stijgt een beetje met de druk. Dit is groter gemaakt, zodat je het kunt zien.",
  values: { " kPa": " kPa", " L": " L" },
  keep: ["kPa"],
  text: "Luchtpomp van eenvoudige constructie. Een kleinere ton ondersteboven in een grotere. De laatste bevat water tot de bovenste stippellijn, en de pijp uit de schacht of de ruimte die leeg gezogen moet worden loopt erdoorheen tot een paar inch boven het water en eindigt met een klep die naar boven opent. De bovenste ton heeft bovenaan een korte pijp en een naar boven openende klep, en hangt met touwen aan hefbomen. Als de bovenste ton daalt, wordt een groot deel van de lucht erin door de bovenste klep uitgedreven, zodat, als hij daarna wordt opgetild, de ijling erin gas of lucht door de onderste klep doet opstijgen. Deze pomp werd met succes gebruikt om koolzuur af te voeren uit een grote en diepe schacht."
});
