M507.tr(238, {
  title: "Palletechappement",
  lede: "Een sterwiel wordt vastgehouden door een schommelend stuk met twee haken. Elke schommel laat de ster een halve punt draaien. Een slinger bepaalt het tempo, dus het wiel beweegt in gelijkmatige stappen.",
  alt: "Een klein zespuntig sterwiel draait op een pen. Rechtsonder hangt een groot plat stuk in de vorm van een haak, scharnierend op een pen. Zijn platte bovenkant links vangt een punt van de ster, en de gekrulde punt van zijn arm reikt omhoog om de rechterkant van de ster om een andere te vangen. Een slinger hangt aan het scharnierpunt.",
  parts: {
    star: { name: "Echappementswiel", note: "Een sterwiel, een echappementswiel genoemd. Een gewicht, dat niet is getoond, probeert het steeds te draaien. Kijk naar de rode punt om hem te volgen." },
    anchor: { name: "Paletten", note: "Schommelt op zijn pen. Zijn platte bovenkant links en de gehaakte punt van zijn arm zijn de twee haken, paletten genoemd." },
    pend: { name: "Slinger", note: "Vast aan het palletstuk en zwaait ermee mee. Zijn lengte bepaalt hoe snel hij schommelt." }
  },
  controls: { len: { label: "Lengte van de slinger", presets: { 120: "Kort", 180: "Middel", 240: "Lang" } } },
  readouts: { beat: "Slagen", star: "Ster" },
  how: [
    "Het gewicht probeert het sterwiel tegen de klok in te draaien. Een punt van de ster rust op de platte bovenkant van het palletstuk en kan niet bewegen. De slinger zwaait het stuk de andere kant op, de platte bovenkant zakt weg en de ster draait.",
    "Terwijl het stuk schommelt, zwaait zijn gehaakte arm naar binnen aan de verre kant van de ster. Een tweede punt loopt tegen de haak en stopt. Als de slinger terugzwaait, beweegt de haak naar buiten en komt de platte bovenkant weer omhoog om de volgende punt te vangen. Elke zwaai laat de ster een halve punt verder gaan. Als je goed kijkt, zie je dat de ster elke keer een beetje terug wordt geduwd voordat hij verder gaat.",
    "De slinger bepaalt het tempo. Een lange slinger zwaait langzamer, dus komen de slagen verder uit elkaar en draait de ster langzamer. Probeer Kort, dan Lang, en tel de slagen."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De slinger, de pennen, de bodemplaat en het gewicht dat de ster aandrijft (weggelaten) zijn verzonnen. De punten van de ster zijn langer gemaakt en de haak is iets dichterbij gebracht, zodat beide haken de punten bereiken. In een echte klok geeft elke duw van een punt ook de slinger een kleine schop, waardoor hij blijft gaan. Hier wordt de slinger als zwaar gezien, dus hij zwaait gelijkmatig en zijn de schoppen weggelaten.",
  values: { " a min": " per min" },
  text: "Een echappement. D is het echappementswiel, en C en B zijn de paletten. A is de as van de paletten."
});
