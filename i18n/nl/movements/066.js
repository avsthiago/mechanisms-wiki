M507.tr(66, {
  title: "Springend gewicht",
  lede: "Een wormwiel draait langzaam en gelijkmatig. Een zware bol op een arm gaat mee omhoog, valt dan over de top en zwaait uit zichzelf omlaag. Een trage, gelijkmatige aandrijving geeft een plotselinge, snelle beweging.",
  alt: "Een tandwiel staat rechtop met een schroef op een horizontale as eronder. Ervoor steekt vanuit het midden een lange arm met een grote paarse bol aan het eind omhoog, een beetje naar rechts hellend.",
  parts: {
    worm: { name: "Worm", note: "Een schroef op de aandrijfas, ook wel schroef zonder einde genoemd. Elke omwenteling brengt het wiel één tand verder." },
    wheel: { name: "Wormwiel", note: "Draait langzaam en stopt nooit. Zijn as draagt aan het voorste eind een korte pen. Die pen tilt het gewicht op." },
    sleeve: { name: "Holle as", note: "Een buis die vrij om de as van het wiel draait. De helft van het voorste eind is weggesneden, zodat de pen een halve omwenteling ruimte heeft." },
    weight: { name: "Gewicht", note: "Een zware bol op een arm, vast op de holle as. Kijk hoe hij omhoog kruipt en dan valt." }
  },
  controls: {},
  readouts: { wheel: "Wiel", weight: "Gewicht", jumps: "Sprongen" },
  speed: { label: "Worm", unit: " tpm" },
  how: [
    "De worm draait het wiel langzaam rond, en de as van het wiel draait mee. Een pen op die as duwt tegen de rand van de holle as. Zo wordt het gewicht langzaam langs de rechterkant omhoog getild.",
    "Zodra de bol over de top gaat, trekt zijn eigen gewicht hem vooruit. Hij valt langs de linkerkant veel sneller omlaag dan de pen kan volgen. De uitsnijding in de holle as laat hem een halve omwenteling vallen, tot de verre rand van de uitsnijding hem onderaan stopt. Dan hangt hij stil tot de pen rondkomt en hem weer optilt.",
    "Zet de snelheid heel laag en kijk naar de pen: na elke val moet hij een halve omwenteling afleggen voordat hij de holle as weer raakt."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown zegt dat de arm vastzit in de as van het wormwiel. Daar vastgemaakt kon hij nooit vooruit vallen, dus hier zit hij vast op de holle as. De plaat, de lagers, de afmetingen en het aantal tanden zijn verzonnen. Het uitzwaaien sterft weg door een beetje verzonnen wrijving.",
  values: {},
  text: "Een wijziging van 64; een gewicht, D, vastgemaakt aan een arm die in de as van het wormwiel zit, wordt gebruikt in plaats van veer en nok."
});
