M507.tr(21, {
  title: "Twee katrollen, touwen vast aan het gewicht",
  lede: "Twee touwen zitten vast aan het gewicht, en beide helpen het op te tillen. De onderste katrol hangt aan het bovenste touw, dus dat touw trekt twee keer zo hard als de lier. Samen tillen ze 3 keer de trek op de lier.",
  alt: "Twee katrollen hangen onder elkaar aan een balk. Twee touwen komen omhoog uit een plat gewicht, elk over een katrol. Het onderste touw loopt omlaag naar een kleine lier op de grond.",
  parts: {
    top: { name: "Bovenste katrol", note: "Hangt aan de balk en blijft staan. Ze keert alleen het bovenste touw om." },
    hanging: { name: "Hangende katrol", note: "Hangt aan het bovenste touw. Ze gaat omlaag terwijl het gewicht omhoog gaat, even snel." },
    rope: { name: "Touwen", note: "Twee touwen, elk vast aan het gewicht. Gebruik de keuze om rode merktekens op een ervan te zetten en kijk hoe snel het loopt." },
    weight: { name: "Gewicht", note: "Beide touwen tillen het tegelijk op." },
    winch: { name: "Lier", note: "Haalt het onderste touw op. Ze doet het werk van een hand die trekt." }
  },
  controls: { k: { label: "Rode merktekens op", options: { "0": "Bovenste touw", "1": "Onderste touw" } } },
  readouts: { t: "Gemerkt touw", r: "Opgehaald", l: "Gewicht omhoog" },
  how: [
    "Elk touw zit met een uiteinde vast aan het gewicht. Het loopt omhoog over een katrol en weer omlaag. Het onderste touw gaat naar de lier. Het bovenste touw houdt de hangende katrol omhoog.",
    "Het onderste touw trekt twee keer aan zijn katrol, een keer aan elke kant. Het bovenste touw, dat die katrol draagt, trekt dus twee keer zo hard als de lier. Beide touwen tillen het gewicht op: een deel van het onderste touw en twee van het bovenste. Dat is 3 keer de trek van de lier.",
    "Kijk nu naar de hangende katrol. Als het gewicht stijgt, komt de katrol even snel omlaag om het tegemoet te komen. De lier haalt 3 keer zo ver op als het gewicht stijgt. Merk het bovenste touw, dan het onderste: het onderste touw trekt half zo hard maar loopt twee keer zo snel."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown laat het uiteinde van het touw los hangen; de lier is toegevoegd om eraan te trekken. Zijn regel voor deze cijfers verdubbelt de kracht voor elke bewegende katrol, wat hier 2 zou geven. Maar zijn touwen zitten vast aan het gewicht, dus elk tilt het ook rechtstreeks op. Tel je de trekken in de tekening, dan krijg je 3, en dat toont het model. Het gewicht en de groottes zijn verzonnen. Echte katrollen schuren een beetje, dus een echte vraagt iets meer trekkracht.",
  text: "Zijn verschillende opstellingen van katrollen. Voor deze katrollen geldt de volgende regel: in een stelsel katrollen waarbij elke katrol wordt omvat door een koord dat met het ene uiteinde aan een vast punt is bevestigd en met het andere aan het midden van de losse katrol, is het effect van het geheel gelijk aan het getal 2, zo vaak met zichzelf vermenigvuldigd als er losse katrollen in het stelsel zijn."
});
