M507.tr(306, {
  title: "Echappement met drie benen",
  lede: "Een gewicht probeert een wiel met maar drie tanden te laten draaien. Het wiel zit in een opening in een plaat aan de slinger. Twee treden in de rand van de opening houden om beurten een tand tegen, zodat het wiel bij elke zwaai een zesde slag draait.",
  alt: "Een brede platte plaat met een lange opening, breder linksboven en rechtsonder. In de opening zit een klein wiel met drie gebogen benen. De punt van één been raakt een kleine trede in de bovenrand van de opening. De plaat zit dwars over twee rechtopstaande staven van een slinger die aan een pen erboven hangt.",
  parts: {
    wheel: { name: "Echappementswiel", note: "Een gewicht, dat je niet ziet, probeert het met de klok mee te laten draaien. Het heeft drie benen met scherpe punten. Kijk naar het rode been." },
    plate: { name: "Plaat met paletten", note: "Een plaat die aan de slinger is geschroefd. De rand van de opening heeft bovenaan een kleine trede en onderaan nog een. Die treden zijn de paletten. De benen van het wiel rusten erop en duwen ertegen." },
    pend: { name: "Slinger", note: "Twee staven die aan een pen hangen en de plaat dragen, met onderaan een zwaar gewicht. De lengte bepaalt hoe snel hij zwaait." }
  },
  controls: { len: { label: "Lengte van de slinger", presets: { "345": "Kort", "385": "Gemiddeld", "425": "Lang" } } },
  readouts: { beat: "Slagen", swing: "Uitslag" },
  how: [
    "Het wiel probeert met de klok mee te draaien. Een been komt links omhoog en zijn punt raakt van onderaf de gebogen rand van het bovenste palet. Daar rust het en het wiel staat stil. Die rand is een stuk van een cirkel rond de pen van de slinger, dus de plaat kan langs de punt glijden zonder het wiel te bewegen.",
    "Als de slinger naar rechts zwaait, glijdt de hoek van het palet van de punt af. Het been is vrij en loopt tegen de rechtopstaande kant van de trede. Nu duwt het de plaat naar rechts, de kant waarop de slinger al gaat. Die duw houdt de slinger in beweging. Als de punt onder de hoek wegglipt, landt het volgende been op het onderste palet. Bij de terugzwaai gebeurt hetzelfde onderaan, met de duw naar links.",
    "De slinger bepaalt het tempo. Een lange slinger zwaait langzamer, dus de slagen komen verder uit elkaar. Probeer Kort, dan Lang en tel de slagen."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De bovenkant van de slinger, het gewicht, de achterplaat en de maten zijn verzonnen. De slinger is hier veel korter dan een echte zou zijn, dus de rustranden van de opening zijn duidelijk gebogen en de zwaai is groot. In de tekening lijken ze recht. Het gewicht dat het wiel laat draaien is weggelaten en de trek ervan is steeds even groot. De benen glijden zonder wrijving over de paletten, en alleen de slinger en het wiel worden een beetje afgeremd.",
  values: { " a min": " per min" },
  text: "Slingerechappement met drie benen. De paletten zijn gevormd in een opening in een plaat die aan de slinger vastzit, en de drie tanden van het echappementswiel werken afwisselend op het bovenste en het onderste palet. Eén tand is getoond terwijl hij op het bovenste palet werkt."
});
