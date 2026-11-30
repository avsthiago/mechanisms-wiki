M507.tr(359, {
  title: "Pompboor",
  lede: "Een zware schijf draait op een stok en de stok draagt een boor. Druk een staaf omlaag en de koorden rollen af, waardoor de stok draait. De schijf blijft draaien en windt de koorden de andere kant op weer op, waardoor de staaf omhoog gaat.",
  alt: "Een staande spil met een boorpunt aan zijn onderste uiteinde en een zware ronde schijf vlak bij de onderkant. Een dwarsstaaf glijdt over de spil. Twee koorden lopen van de uiteinden van de staaf omhoog naar de top van de spil en winden eromheen.",
  parts: {
    bar: { name: "Dwarsstaaf", note: "Een staaf met een gat, los op de spil. Je drukt hem met de hand omlaag. De koorden zijn aan zijn twee uiteinden vastgemaakt." },
    cords: { name: "Koorden", note: "Twee koorden van de uiteinden van de staaf naar de top van de spil. Ze winden om de spil, eerst de ene kant op en dan de andere." },
    spindle: { name: "Spil en boor", note: "De stok die draait. De boorpunt zit vast aan zijn onderste uiteinde." },
    disc: { name: "Zware schijf", note: "Vast aan de spil. Als hij eenmaal draait, is hij moeilijk te stoppen, dus hij houdt de spil draaiende. Kijk naar de rode streep erop." }
  },
  controls: { m: { label: "Gewicht van de schijf", options: { 150: "Licht", 400: "Gemiddeld", 900: "Zwaar" } } },
  speed: { label: "Duw op de staaf" },
  readouts: { w: "Spil", y: "Staaf", t: "Koord gewonden" },
  values: { " turns": " keer" },
  how: [
    "Kijk naar de koorden. Ze zijn om de top van de spil gewonden en vastgemaakt aan de uiteinden van de staaf. Als de staaf omlaag gaat, worden de koorden uitgetrokken en rollen ze af. Als je een koord eraf trekt, gaat de spil draaien.",
    "De staaf bereikt de bodem, maar de zware schijf draait nog steeds. Hij windt de koorden weer op, dit keer de andere kant op. Dat tilt de staaf weer omhoog. Dan druk je weer omlaag en draait de spil de ene kant op en dan de andere, zonder te stoppen.",
    "Probeer de lichte schijf, dan de zware. Een zware schijf blijft langer doorgaan en geeft een gelijkmatiger draaiing. Draai de duw hoger of lager en kijk hoe snel de spil gaat."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De hand is niet getekend: het model drukt de staaf voor je omlaag terwijl hij omlaag gaat. De lengtes, het gewicht van de schijf en de hoeveelheid wrijving zijn verzonnen. Een aanslag laat de staaf maar zover omhoog gaan.",
  text: "Primitief boorapparaat. Als het eenmaal in beweging is gezet, wordt het met de hand gaande gehouden door de dwarsstaaf waaraan de banden zijn bevestigd afwisselend omlaag te drukken en los te laten, waardoor de banden om de spil winden, afwisselend in tegengestelde richtingen, terwijl de zware schijf of het vliegwiel de boorspil bij zijn draaiing een gelijkmatig moment geeft."
});
