M507.tr(304, {
  title: "Echappement met penwiel",
  lede: "Dit echappementswiel heeft geen tanden maar een kring van kleine pennen op zijn vlak. Twee paletten op een paar zwaaiende armen laten de pennen één voor één voorbij. Is een pen beschadigd, dan kun je een nieuwe zetten. Een gebroken tand zou een heel tandwiel bederven.",
  alt: "Een groot wiel met vijf spaken en een kring van kleine pennen die uit de rand steken. De pennen links zijn halfrond en de pennen rechts zijn dunne plakjes. Boven de rechterrand van het wiel zit een ronde naaf op een pen. Twee platte armen hangen naast elkaar van de naaf naar de rand van het wiel. Elke arm heeft achter zijn onderste uiteinde een klein blokje, en de pennen van het wiel gaan tussen de twee armen naar beneden. Aan de naaf hangt een slinger.",
  parts: {
    wheel: { name: "Penwiel", note: "Een gewicht, dat je niet ziet, probeert het met de klok mee te laten draaien. De pennen hebben twee vormen. De helft is halfrond en de helft is een dun plakje. Kijk hoe de rode pen tussen de armen naar beneden gaat." },
    arms: { name: "Paletarmen", note: "Twee armen vast aan één naaf die op de pen bovenaan zwaait. Een klein blokje achter het uiteinde van elke arm is een palet. De rechterarm draagt het bovenste palet en de linkerarm het onderste." },
    pend: { name: "Slinger", note: "Vast op de paletarmen en zwaait ermee mee. De lengte bepaalt hoe snel ze wippen." }
  },
  controls: { len: { label: "Lengte van de slinger", presets: { "220": "Kort", "280": "Gemiddeld", "340": "Lang" } } },
  readouts: { beat: "Slagen", swing: "Uitslag" },
  how: [
    "Het wiel probeert steeds te draaien, dus de pennen rechts bewegen omlaag. Een pen komt neer op het bovenvlak van het bovenste palet en blijft daar liggen. Het wiel kan niet verder.",
    "De paletten zwaaien met de slinger mee. Het bovenvlak van elk palet is een stuk van een cirkel rond de pen bovenaan. Het palet kan dus onder een rustende pen doorglijden zonder het wiel terug te duwen of vooruit te laten kruipen. Als het eind van het vlak onder de pen vandaan glijdt, loopt de pen langs het schuine uiteinde omlaag en duwt het palet opzij. Die duw houdt de slinger in beweging. Het wiel draait een stukje verder, tot een andere pen op het onderste palet landt. Bij de terugzwaai gebeurt daar hetzelfde.",
    "De slinger bepaalt het tempo. Een lange slinger zwaait langzamer, dus de slagen komen verder uit elkaar en het wiel draait langzamer. Probeer Kort, dan Lang en tel de slagen."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening en beschrijving. Brown zegt alleen dat de pennen twee vormen hebben en dat de vorm rechts de beste is. Hier loopt de ronde kant van elke pen voorop. De pennen links in zijn tekening zijn halfrond en de pennen rechts zijn dunne plakjes, die de paletten meer ruimte laten. De precieze vorm van de paletten, de slinger, de achterplaat en de maten zijn verzonnen. De paletten zijn kleine blokjes achter de armen, zodat de armen zelf voor de pennen langs gaan. De slinger hangt aan de voorkant, zodat je hem kunt zien. Het gewicht dat het wiel laat draaien is weggelaten en de trek ervan is steeds even groot. De pennen glijden zonder wrijving over de paletten, en alleen de slinger en het wiel worden een beetje afgeremd.",
  values: { " a min": " per min" },
  text: "Echappement met penwiel, enigszins gelijkend op het stiftechappement dat 292 laat zien. De pennen A en B van het echappementswiel hebben twee verschillende vormen, maar de vorm van die aan de rechterkant is de beste. Een voordeel van dit soort echappement is dat een beschadigde pen gemakkelijk vervangen kan worden, terwijl een beschadigde tand het hele wiel bederft."
});
