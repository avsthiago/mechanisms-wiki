M507.tr(308, {
  title: "Losgekoppeld slingerechappement",
  lede: "Hier zwaait de slinger bijna vrij. Een hefboom houdt het echappementswiel stil. Eén keer per zwaai naar links tikt een klein vingertje aan de slinger, een pal, de hefboom los, en één tand geeft de slinger een enkele duw.",
  alt: "Een klein wiel met vijf gebogen tanden, vastgehouden op een vaste beugel. Een brede slingerframe hangt eromheen, met een platte balk onder het wiel. Op de balk zitten een klein blokje vlak onder het wiel en lager een klein scharnierend vingertje. Een lange hefboom hangt aan een pen boven en rechts van het wiel. De korte arm reikt naar de bovenkant van het wiel en de lange staart hangt omlaag naar het vingertje.",
  parts: {
    wheel: { name: "Echappementswiel", note: "Een gewicht, dat je niet ziet, probeert het met de klok mee te laten draaien. De tanden zijn gebogen bladen. Kijk hoe de rode tand bij elke twee slagen één plaats opschuift." },
    lever: { name: "Blokkeerhefboom", note: "Hij wipt op een vaste pen. De stop op zijn korte arm valt voor een tand bovenaan het wiel en houdt die vast. De lange staart hangt omlaag naar de pal." },
    pallet: { name: "Palet", note: "Een blokje aan de slinger, vlak onder het wiel. Het is het enige onderdeel waar het wiel ooit tegen duwt. Kijk hoe een tand tegen het rechteruiteinde slaat." },
    click: { name: "Pal", note: "Een klein vingertje dat aan de slinger scharniert. Naar links is het stijf en duwt het de staart van de hefboom weg. Naar rechts kantelt het om en glipt het onder de staart door." },
    pend: { name: "Slinger", note: "Een breed frame dat aan een pen hangt en het palet en de pal draagt, met onderaan een zwaar gewicht. De lengte bepaalt hoe snel hij zwaait." }
  },
  controls: { len: { label: "Lengte van de slinger", presets: { "340": "Kort", "375": "Gemiddeld", "410": "Lang" } } },
  readouts: { beat: "Slagen", swing: "Uitslag" },
  how: [
    "Het wiel probeert met de klok mee te draaien, maar de stop op de hefboom zit voor de bovenste tand en houdt die vast. De slinger zwaait eronder heen en weer en raakt het grootste deel van de tijd niets aan.",
    "Als de slinger naar links zwaait, ontmoet de pal de staart van de hefboom en duwt die opzij. Daardoor gaat de stop omhoog en komt het wiel los. Een tand onderaan het wiel loopt tegen het rechteruiteinde van het palet en duwt de slinger naar links, de kant waarop hij al gaat. Dan glipt de pal onder de staart vandaan, valt de hefboom terug en vangt de stop de volgende tand op.",
    "Bij de terugzwaai naar rechts kantelt de pal alleen om en gaat onder de staart door. Er komt niets los, dus de slinger krijgt één duw per twee slagen. De lengte bepaalt het tempo. Probeer Kort, dan Lang en tel de slagen."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening en beschrijving. De bovenkant van de slinger, het gewicht, de achterplaat, de pen waar de hefboom op rust en de maten zijn verzonnen. De precieze vorm van de korte arm en de stop van de hefboom is een gok, want de tekening is daar moeilijk te lezen. Van de twee kleine pennen naast de pal in de tekening is alleen die getoond waar de pal op rust. De pal is zo licht dat de slinger er niets van merkt als hij hem meedraagt. Het gewicht dat het wiel laat draaien is weggelaten en de trek ervan is steeds even groot. De onderdelen glijden zonder wrijving over elkaar, en alleen de slinger en het wiel worden een beetje afgeremd.",
  values: { " a min": " per min" },
  text: "Een losgekoppeld slingerechappement, dat de slinger P vrij of losgekoppeld laat van het echappementswiel, behalve op het moment dat hij de impuls ontvangt en het wiel ontgrendelt. Er is maar één palet, I, dat alleen impuls ontvangt tijdens de slagen van de slinger naar links. De hefboom Q vergrendelt het echappementswiel tot vlak voor het moment van de impuls, wanneer hij wordt ontgrendeld door de pal C die aan de slinger vastzit. Als de slinger naar rechts terugkeert, wordt de pal, die op een scharnier slingert, door de hefboom opzij geduwd."
});
