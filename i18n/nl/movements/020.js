M507.tr(20, {
  title: "Drie katrollen, touwen vast aan het gewicht",
  lede: "Drie touwen zitten vast aan het gewicht, en elk helpt het op te tillen. De katrollen hangen in een ketting, dus elk touw trekt twee keer zo hard als het touw eronder. Samen tillen ze 7 keer de trek op de lier.",
  alt: "Drie katrollen hangen onder elkaar aan een balk. Drie touwen komen omhoog uit een plat gewicht, elk over een katrol. Het onderste touw loopt omlaag naar een kleine lier op de grond.",
  parts: {
    top: { name: "Bovenste katrol", note: "Hangt aan de balk en blijft staan. Ze keert alleen het bovenste touw om." },
    hanging: { name: "Hangende katrollen", note: "Elk hangt aan het touw erboven. Ze gaan omlaag terwijl het gewicht omhoog gaat, en de onderste gaat drie keer zo snel." },
    rope: { name: "Touwen", note: "Drie touwen, elk vast aan het gewicht. Gebruik de keuze om rode merktekens op een ervan te zetten en kijk hoe snel het loopt." },
    weight: { name: "Gewicht", note: "Alle drie de touwen tillen het tegelijk op." },
    winch: { name: "Lier", note: "Haalt het onderste touw op. Ze doet het werk van een hand die trekt." }
  },
  controls: { k: { label: "Rode merktekens op", options: { "0": "Bovenste touw", "1": "Middelste touw", "2": "Onderste touw" } } },
  readouts: { t: "Gemerkt touw", r: "Opgehaald", l: "Gewicht omhoog" },
  how: [
    "Elk touw zit met een uiteinde vast aan het gewicht. Het loopt omhoog over een katrol en weer omlaag. Het onderste touw gaat naar de lier. De andere twee houden elk de volgende katrol omlaag omhoog.",
    "Het onderste touw trekt twee keer aan zijn katrol, een keer aan elke kant. Het touw dat die katrol draagt, trekt dus twee keer zo hard. Een katrol hoger gebeurt hetzelfde weer. De drie touwen trekken 1, 2 en 4 keer zo hard als de lier. Alle drie tillen het gewicht op, dus het krijgt 7 keer de trek van de lier.",
    "Kijk nu naar de katrollen. Als het gewicht stijgt, gaan de hangende katrollen omlaag, de onderste drie keer zo snel. De lier haalt 7 keer zo ver op als het gewicht stijgt. Merk het bovenste touw, dan het onderste: elk touw lager in de ketting trekt half zo hard maar loopt twee keer zo snel."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown laat het uiteinde van het touw los hangen; de lier is toegevoegd om eraan te trekken. Zijn regel voor deze cijfers verdubbelt de kracht voor elke bewegende katrol, wat hier 4 zou geven. Maar zijn touwen zitten vast aan het gewicht, dus elk tilt het ook rechtstreeks op. Tel je de trekken in de tekening, dan krijg je 7, en dat toont het model. Het gewicht en de groottes zijn verzonnen. Echte katrollen schuren een beetje, dus een echte vraagt iets meer trekkracht.",
  text: "Zijn verschillende opstellingen van katrollen. Voor deze katrollen geldt de volgende regel: in een stelsel katrollen waarbij elke katrol wordt omvat door een koord dat met het ene uiteinde aan een vast punt is bevestigd en met het andere aan het midden van de losse katrol, is het effect van het geheel gelijk aan het getal 2, zo vaak met zichzelf vermenigvuldigd als er losse katrollen in het stelsel zijn."
});
