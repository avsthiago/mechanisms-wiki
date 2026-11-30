M507.tr(297, {
  title: "Lantaarnwiel-echappement",
  lede: "Dit echappementswiel heeft ronde pennen die uit zijn vlak steken in plaats van tanden. Een zwaaiende arm draagt twee schuine staven die om beurten een pen vangen. Elke zwaai van de slinger laat het wiel een halve afstand tussen twee pennen verder gaan.",
  alt: "Een ronde schijf met acht pennen die in een ring uit zijn vlak steken. Boven de rechterkant hangt een arm aan een pen die voor de schijf omlaag reikt. De arm draagt twee platte staven die staan als een open letter V die op zijn zij ligt: de bovenste staaf loopt schuin omhoog naar rechts en de onderste schuin omlaag naar rechts. Een slinger hangt aan dezelfde pen.",
  parts: {
    wheel: { name: "Pennenwiel", note: "Een gewicht, niet getoond, probeert het steeds rechtsom te draaien. Kijk naar de rode pen. Hij glijdt langs de bovenste staaf, valt op de onderste, glijdt daarlangs en valt eraf." },
    pallets: { name: "Paletten", note: "Twee platte staven die aan de arm vastzitten. De bovenste staaf vangt een pen op zijn bovenvlak. De onderste vangt de pen nadat hij voorbij het eind van de bovenste is geglipt." },
    arm: { name: "Arm", note: "Zwaait op de pen bovenaan en draagt de twee paletten. Hij is doorzichtig getoond, zodat je de pennen erachter kunt zien." },
    pend: { name: "Slinger", note: "Vast aan de arm en zwaait ermee mee. Zijn lengte bepaalt hoe snel de arm schommelt." }
  },
  controls: { len: { label: "Lengte van de slinger", presets: { "290": "Kort", "330": "Middel", "370": "Lang" } } },
  readouts: { beat: "Slagen", swing: "Zwaai", rec: "Teruggeduwd" },
  how: [
    "Het gewicht probeert het wiel rechtsom te draaien, dus de pennen rechts gaan omlaag. Een pen komt omlaag op het bovenvlak van de bovenste staaf en stopt. Het wiel kan niet bewegen.",
    "De pen drukt op de hellende staaf en duwt hem naar rechts. Terwijl de slinger die kant op zwaait, glijdt de pen langs de staaf en glipt van zijn onderste eind. Hij valt een klein stukje op de onderste staaf. Nu duwt de pen deze staaf naar links en terwijl de slinger terugzwaait, glijdt de pen eroverheen en valt van het eind. Dan landt de volgende pen op de bovenste staaf. Deze duwen houden de slinger gaande. Aan het eind van elke zwaai duwt de staaf de pen een beetje terug voor hij loslaat. Het getal bij Teruggeduwd laat zien hoe ver.",
    "De slinger bepaalt het tempo. Een lange slinger zwaait langzamer, dus de slagen liggen verder uit elkaar. Probeer Kort en dan Lang, en tel de slagen."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown zegt alleen dat een arm de twee paletten draagt, dus hoe ze werken is uit de tekening afgeleid. Zijn pijl laat het wiel de andere kant op draaien, maar met de staven zoals getekend kunnen de pennen alleen een slinger gaande houden als het wiel rechtsom draait, dus dat doet het hier. Het onderste eind van de bovenste staaf is korter afgesneden dan getekend, want zoals getekend kan een pen net niet tussen de twee staven door. De slinger, de achterplaat en de maten zijn verzonnen. De arm is voor de pennen en doorzichtig getekend, waar Brown hem als een stippellijn toont. Het gewicht dat het wiel laat draaien is weggelaten en zijn trek wordt als constant genomen. De pennen glijden zonder wrijving over de staven en alleen de slinger en het wiel worden een beetje afgeremd.",
  values: { " a min": " per min" },
  text: "Een echappement met een lantaarnwiel. Een arm A draagt de twee paletten B en C."
});
