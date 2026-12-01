M507.tr(340, {
  title: "Parallelbeweging met een schommelende pilaar",
  lede: "Deze balans heeft geen vast draaipunt. Hij rust bovenop een pilaar die heen en weer schommelt op een pen aan zijn voet. Een korte straalstaaf houdt de balans vast en het uiteinde van de balans gaat bijna recht omhoog en omlaag, zodat de zuigerstang er recht aan kan hangen.",
  alt: "Een lange taps toelopende balans rust op de top van een hoge gele pilaar die op een pen op de vloer schommelt. Een korte oranje straalstaaf verbindt de balans met een beugel op een muur rechts. Een rode zuigerstang hangt aan het rechteruiteinde van de balans in een doorzichtige cilinder en een violette stang hangt aan het linkeruiteinde. Een donkere lijn toont de baan van de top van de zuigerstang.",
  parts: {
    beam: { name: "Balans", note: "Rust op de top van de pilaar. Hij kantelt omhoog en omlaag en de pilaar laat zijn midden een beetje zijwaarts glijden." },
    pillar: { name: "Schommelende pilaar", note: "Staat op een pen op de vloer en schommelt heen en weer. De top draagt de balans." },
    radius: { name: "Straalstaaf", note: "Zwaait om een vaste pen op de muurbeugel. Hij houdt de balans vast tussen het midden en het zuigeruiteinde." },
    piston: { name: "Zuigerstang", note: "Hangt aan het rechteruiteinde van de balans in de cilinder. Kijk naar de rode pen aan zijn top: de donkere lijn is zijn baan." },
    crankrod: { name: "Stang naar de kruk", note: "Hangt aan het linkeruiteinde van de balans. In een echte machine gaat hij omlaag naar de kruk." }
  },
  controls: { amp: { label: "Zwaai van de balans", presets: { 14: "Klein", 28: "Zoals getekend", 32: "Groot" } } },
  readouts: { off: "Afwijking van de lijn", y: "Zuiger" },
  closed: "Cilinder",
  how: [
    "De balans heeft geen vast draaipunt. Zijn midden rust op een pilaar die kan schommelen op een pen op de vloer. Als de balans kantelt, trekt de straalstaaf eraan en leunt de pilaar een beetje, zodat het midden van de balans zijwaarts kan bewegen.",
    "Als de balans een vast draaipunt had, zou zijn uiteinde langs een boog zwaaien en de zuigerstang zijwaarts trekken. Hier verschuiven de straalstaaf en de pilaar de hele balans zijwaarts met precies de juiste afstand, terwijl het uiteinde omhoog of omlaag gaat. Dus het zuigeruiteinde gaat bijna recht omhoog en omlaag, ook als de balans ver kantelt.",
    "Kijk hoe de top van de pilaar zijwaarts beweegt als de balans kantelt. Kijk dan naar de aanwijzing Afwijking van de lijn. Probeer Klein, dan Groot, en zie hoe weinig die verandert. Kies Gesloten om de cilinder te zien zoals hij er van buiten uitziet."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De cilinder, de muur, de lagers, de vloer en alle afmetingen zijn verzonnen. De balans wordt heen en weer bewogen alsof de kruk hem aandrijft, die is weggelaten, dus de stang aan het linkeruiteinde hangt gewoon. De straalstaaf is iets dichter bij de pilaar vastgepend dan getekend, waardoor de lijn rechter wordt.",
  text: "Nog een parallelbeweging. Balans, D, C, met een schommelende pilaarsteun, B, F, die trilt om het midden, F. De zuigerstang is bij C verbonden. De straalstaaf, E, A, zorgt voor de parallelbeweging."
});
