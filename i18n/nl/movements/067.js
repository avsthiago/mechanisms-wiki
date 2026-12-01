M507.tr(67, {
  title: "Springende tuimelaar",
  lede: "Een wormwiel draait langzaam en gelijkmatig. Een zwaar gebogen gewicht, een tuimelaar, wordt mee omhoog gerold, kantelt dan en valt uit zichzelf naar voren. Een trage, gelijkmatige aandrijving geeft een plotselinge, snelle beweging.",
  alt: "Een tandwiel staat rechtop met een schroef op een horizontale as eronder. Ervoor hangt een groot paars gewicht in de vorm van een dikke wassende maan, met zijn twee punten aan weerszijden van het midden omlaag.",
  parts: {
    worm: { name: "Worm", note: "Een schroef op de aandrijfas, ook wel schroef zonder einde genoemd. Elke omwenteling brengt het wiel één tand verder." },
    wheel: { name: "Wormwiel", note: "Draait langzaam en stopt nooit. Zijn as draagt aan het voorste eind een korte pen. Die pen rolt de tuimelaar omhoog." },
    sleeve: { name: "Holle as", note: "Een buis die vrij om de as van het wiel draait. De helft van het voorste eind is weggesneden, zodat de pen een halve omwenteling ruimte heeft." },
    tumbler: { name: "Tuimelaar", note: "Een zwaar gebogen gewicht, vast op de holle as. Het grootste deel ligt aan één kant van de as. Kijk hoe hij kantelt en valt." }
  },
  controls: {},
  readouts: { wheel: "Wiel", tumbler: "Tuimelaar", jumps: "Sprongen" },
  speed: { label: "Worm", unit: " tpm" },
  how: [
    "De worm draait het wiel langzaam rond, en de as van het wiel draait mee. Een pen op die as duwt tegen de rand van de holle as. Zo wordt het zware deel van de tuimelaar langzaam langs de rechterkant omhoog gerold.",
    "Zodra het zware deel over de top gaat, trekt zijn eigen gewicht het vooruit. Het kantelt en valt veel sneller dan de pen kan volgen. De uitsnijding in de holle as laat het een halve omwenteling vallen, tot de verre rand van de uitsnijding het stopt met het zware deel onderaan. Dan wacht het tot de pen rondkomt en het weer omhoog rolt.",
    "Zet de snelheid heel laag en kijk naar de pen: na elke val moet hij een halve omwenteling afleggen voordat hij de holle as weer raakt."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De plaat, de lagers, de afmetingen en het aantal tanden zijn verzonnen. De omtrek van de tuimelaar volgt de tekening. Het uitzwaaien sterft weg door een beetje verzonnen wrijving.",
  values: {},
  text: "Een andere wijziging van 64; een gewicht of tuimelaar, E, vastgemaakt op de holle as, wordt gebruikt in plaats van veer en nok, en werkt samen met de pen, C, in de as van het wormwiel."
});
