M507.tr(19, {
  title: "Katrollen boven en op het gewicht",
  lede: "Drie touwen lopen elk onder een kleine katrol op het gewicht, zodat elk touw het twee keer optilt. De katrollen erboven hangen in een ketting, en elk touw trekt drie keer zo hard als het touw eronder. Samen tillen ze 26 keer de trek op de lier.",
  alt: "Drie katrollen die kleiner worden hangen onder elkaar aan een balk. Eronder draagt een plat gewicht drie kleine katrollen. Elk touw loopt van het frame van een katrol omlaag onder een kleine katrol door, omhoog over de katrol erboven en weer omlaag. Het onderste touw gaat naar een kleine lier.",
  parts: {
    top: { name: "Bovenste katrol", note: "Hangt aan de balk en blijft staan. Het bovenste touw zit vast aan haar frame." },
    hanging: { name: "Hangende katrollen", note: "Elk hangt aan het touw erboven. Ze gaan omlaag terwijl het gewicht omhoog gaat, en de onderste gaat vier keer zo snel." },
    small: { name: "Katrollen op het gewicht", note: "Drie kleine katrollen vast aan het gewicht. Elk touw loopt onder een ervan door, dus elk touw tilt het gewicht twee keer op." },
    rope: { name: "Touwen", note: "Drie touwen, elk vast aan het frame van een katrol erboven. Gebruik de keuze om rode merktekens op een ervan te zetten en kijk hoe snel het loopt." },
    weight: { name: "Gewicht", note: "Alle drie de touwen tillen het op, elk twee keer." },
    winch: { name: "Lier", note: "Haalt het onderste touw op. Ze doet het werk van een hand die trekt." }
  },
  controls: { k: { label: "Rode merktekens op", options: { "0": "Bovenste touw", "1": "Middelste touw", "2": "Onderste touw" } } },
  readouts: { t: "Gemerkt touw", r: "Opgehaald", l: "Gewicht omhoog" },
  how: [
    "Elk touw zit vast aan het frame van een katrol erboven. Het loopt omlaag onder een kleine katrol op het gewicht, terug omhoog over de katrol erboven en weer omlaag. Het onderste touw gaat naar de lier. De andere twee houden elk de volgende katrol omlaag omhoog.",
    "Het onderste touw trekt drie keer aan zijn katrol: een keer aan elke kant van het wiel en een keer waar het vastzit. Het touw dat die katrol draagt, trekt dus 3 keer zo hard als de lier. Een katrol hoger geeft hetzelfde 9 keer. Elk touw tilt het gewicht twee keer op, dus het gewicht krijgt 2 + 6 + 18 = 26 keer de trek van de lier.",
    "De prijs is veel touw. De lier haalt 26 keer zo ver op als het gewicht stijgt, dus het gewicht beweegt nauwelijks. De onderste katrol racet vier keer zo snel omlaag als de middelste. Merk het bovenste touw, dan het onderste: elk touw lager in de ketting trekt een derde zo hard maar loopt drie keer zo snel."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown laat het uiteinde van het touw los hangen; de lier is toegevoegd om eraan te trekken. Zijn regel voor deze cijfers verdubbelt de kracht voor elke bewegende katrol. Dat past niet bij deze tekening, omdat de kleine katrollen op het gewicht elk touw het twee keer laten optillen. Tel je de trekken in de tekening, dan krijg je 26, en dat toont het model. Het gewicht en de groottes zijn verzonnen. Echte katrollen schuren een beetje, dus een echte vraagt iets meer trekkracht.",
  text: "Zijn verschillende opstellingen van katrollen. Voor deze katrollen geldt de volgende regel: in een stelsel katrollen waarbij elke katrol wordt omvat door een koord dat met het ene uiteinde aan een vast punt is bevestigd en met het andere aan het midden van de losse katrol, is het effect van het geheel gelijk aan het getal 2, zo vaak met zichzelf vermenigvuldigd als er losse katrollen in het stelsel zijn."
});
