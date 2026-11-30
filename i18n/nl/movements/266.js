M507.tr(266, {
  title: "Differentiële schroef",
  lede: "Eén as draagt twee schroeven met een verschillende draadafstand. Als je de as draait, beweegt een schuivend lager maar het kleine verschil ertussen. Het geeft een heel fijne, langzame en sterke duw met een gewone kruk.",
  alt: "Een horizontale as met een kruk op het linkeruiteinde. Een schroef links loopt door een hoog lager dat aan een voet vastzit. Een tweede schroef rechts loopt door een kleiner lager dat los op de voet staat en kan schuiven.",
  parts: {
    shaft: { name: "As en schroeven", note: "Eén as met twee schroeven erop. De linkerdraad heeft een iets grotere afstand dan de rechter. De donkere streep laat zien dat hij draait." },
    fixed: { name: "Vast lager", note: "Een moer die aan de voet vastzit. Terwijl de as erin draait, schroeft de hele as zich vooruit." },
    slide: { name: "Schuivend lager", note: "Een moer die op de voet kan schuiven maar niet kan draaien. Kijk hoe de rode lijn op zijn voet verder kruipt." },
    crank: { name: "Kruk", note: "De handgreep die de as draait." }
  },
  controls: { p2: { label: "Rechterschroef", options: { "14": "Dezelfde draad", "12": "Iets fijner", "8": "Veel fijner" } } },
  readouts: { s: "As verschoven", b: "Lager verschoven", t: "Per omwenteling" },
  how: [
    "Draai aan de kruk en de as schroeft zich door het vaste lager, dus de hele as schuift verder. De rechterschroef draait tegelijk in het schuivende lager. Het schuivende lager beweegt ook, maar veel minder dan de as.",
    "Bij elke omwenteling brengt de linkerschroef de as één brede draadafstand vooruit. In dezelfde omwenteling trekt de rechterschroef het schuivende lager één smalle draadafstand terug. Wat overblijft is het kleine verschil tussen de twee, dus het lager kruipt.",
    "Probeer Dezelfde draad en het schuivende lager blijft stil terwijl de as beweegt. Probeer dan Iets fijner en Veel fijner, en kijk naar de rode lijn."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De draadafstanden en maten zijn verzonnen. Brown laat niet zien hoe het schuivende lager niet kan draaien; hier rust het gewoon op de voet. Een echte as kan maar een beperkt stuk schroeven, dus draait het model de kruk aan elk uiteinde van zijn weg de andere kant op.",
  values: {},
  text: "De as heeft twee schroeven met verschillende spoed erin gesneden, de ene schroeft in een vast lager en de andere in een lager dat vrij heen en weer kan bewegen. Draaiende beweging van de as geeft rechtlijnige beweging aan het beweegbare lager, over een afstand gelijk aan het verschil in spoed, bij elke omwenteling."
});
