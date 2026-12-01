M507.tr(133, {
  title: "Sectorpers",
  lede: "Een klein tandwiel draait. Zijn tanden drijven een groter getand wiel aan, een sector, dat om zijn as zwaait. Een lange stang verbindt de sector met een plat blok erboven, de persplaat, en duwt die op en neer. Zo'n pers klemt met grote kracht.",
  alt: "Twee hoge palen staan onder een kap, met een plat blok ertussen. Onderaan het frame draait een waaiervormig getand wiel op een as. Een klein tandwiel grijpt in zijn tanden en een lange stang verbindt de waaier met het blok.",
  parts: {
    crank: { name: "Rondsel", note: "Een klein tandwiel. Zijn tanden duwen tegen de tanden van de sector." },
    sector: { name: "Getande sector", note: "Een groot wiel met tanden op maar een deel van zijn rand. Het zwaait heen en weer en draagt het onderste uiteinde van de stang." },
    rod: { name: "Drijfstang", note: "Een lange staaf. Zijn voet zit met een pen aan de sector en zijn top met een pen aan de persplaat, dus hij duwt de persplaat omhoog en trekt hem omlaag." },
    platen: { name: "Persplaat", note: "Het platte blok dat het persen doet. Het schuift recht op en neer tussen de palen. Kijk ernaar." }
  },
  controls: { pin: { label: "Rondsel", options: { small: "Klein", mid: "Middel", large: "Groot" } } },
  readouts: { c: "Rondsel", p: "Persplaat" },
  how: [
    "Het kleine tandwiel, het rondsel, zwaait heen en weer en zijn tanden duwen tegen de tanden van de sector. De sector zwaait om zijn as. De stang zit met een pen vlak bij de rand van de sector, dus hij gaat op en neer terwijl de sector zwaait.",
    "De stang tilt de persplaat op als de sector de ene kant op zwaait en laat hem zakken als hij terugzwaait. De sector is veel groter dan het rondsel, dus het rondsel draait vaak voor één zwaai van de sector. Een lange, lichte draai aan het rondsel geeft een korte, sterke duw.",
    "Probeer Klein, dan Middel, dan Groot. De sector zwaait elke keer evenveel. Kijk hoe ver het rondsel moet draaien."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Het frame, de achterplaat en de voet, de maten en het aantal tanden zijn verzonnen. Brown tekent geen werkstuk onder de persplaat, dus er is er geen getoond. Brown laat een handkruk op de as van het rondsel zien; die is hier weggelaten. Het rondsel zwaait heen en weer zodat de sector kan zwaaien. De keuze van de grootte van het rondsel is toegevoegd om te laten zien wat die verandert.",
  text: "Een eenvoudige persbeweging wordt gegeven door de handkruk op de rondselas; het rondsel geeft beweging aan de getande sector, die op de persplaat werkt door middel van de stang die haar ermee verbindt."
});
