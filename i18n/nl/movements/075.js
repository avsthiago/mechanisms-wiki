M507.tr(75, {
  title: "Pal op een zwaaiende balk",
  lede: "Een stang gaat op en neer, en een getand wiel draait in stappen rond. Een balk op de as van het wiel zwaait heen en weer, en een vinger op zijn uiteinde duwt tegen de tanden. Het wiel draait altijd maar één kant op.",
  alt: "Een groot wiel met veel schuine tanden. Een balk draait om zijn midden, met een lange arm schuin naar linksboven en een korte arm naar rechtsonder. Een rechtopstaande stang hangt aan de korte arm. Een vinger op het eind van de lange arm rust in de tanden, en een tweede vinger op een vaste pen rust rechtsboven in de tanden.",
  parts: {
    rod: { name: "Stang en krukschijf", note: "Een kleine kruk onderaan beweegt de stang op en neer. De stang trekt en duwt aan de korte arm van de balk." },
    wheel: { name: "Palrad", note: "Een wiel met schuine tanden, een palrad genoemd. Kijk naar de rode tand om te zien hoe het stap voor stap rondgaat." },
    pawl: { name: "Pal", note: "Een vinger op het eind van de balk, een pal genoemd. Hij duwt een tand vooruit op de heenweg en glijdt over de tanden op de terugweg." },
    bar: { name: "Zwaaiende arm", note: "Draait los op de as van het wiel. De stang wiegt hem heen en weer." },
    click: { name: "Keerpal", note: "Een tweede vinger op een vaste pen, een keerpal genoemd. Hij laat het wiel vooruit draaien en houdt het tegen als het terug wil glippen." }
  },
  controls: { stroke: { label: "Slag van de stang", options: { short: "Kort", mid: "Gemiddeld", long: "Lang" } } },
  speed: { label: "Krukssnelheid", unit: " tpm" },
  readouts: { strokes: "Slagen", teeth: "Wiel" },
  how: [
    "De kruk onderaan beweegt de stang op en neer. De stang wiegt de balk op de as van het wiel. De lange arm van de balk zwaait heen en weer over de bovenkant van het wiel.",
    "Als de arm naar voren zwaait, duwt de pal op zijn uiteinde een tand en draait het wiel mee. Als de arm terugzwaait, glijdt de pal omhoog langs de schuine tanden en valt hij in een nieuwe opening. De keerpal op de vaste pen voorkomt dat het wiel terug wordt gesleept.",
    "Het wiel beweegt alleen op de voorwaartse zwaai, dus het draait in stappen. Probeer Kort. De pal komt nooit voorbij de volgende tand, dus het wiel stopt na één duw. Probeer dan Gemiddeld en Lang, en tel de tanden bij elke slag."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown tekent de stang onder het wiel afgekapt, dus er is een kleine kruk toegevoegd om hem te bewegen. De plaat, de voet, de pennen, de afmetingen en het aantal tanden zijn verzonnen. De pal en de keerpal zijn getekend als rechte vingers in plaats van Brown's gebogen.",
  values: { " tooth": " tand", " teeth": " tanden" },
  text: "De heen en weer gaande rechtlijnige beweging van de stang, C, brengt een onderbroken cirkelbeweging over op het wiel, A, door middel van de pal, B, aan het eind van de trillende balk, D."
});
