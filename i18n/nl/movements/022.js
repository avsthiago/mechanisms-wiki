M507.tr(22, {
  title: "Katrollen die elk aan hun eigen touw hangen",
  lede: "Verscheidene katrollen hangen boven elkaar, elk in zijn eigen lus touw. Elke katrol halveert de trek, dus met drie ervan til je acht keer wat je trekt. Daarvoor stijgt het gewicht heel langzaam.",
  alt: "Een balk met een vaste katrol aan zijn rechteruiteinde. Eronder hangen drie katrollen in een schuine lijn, elk in een lus touw die vastzit aan de balk en aan de katrol erboven. Een gewicht hangt aan de onderste katrol, en het vrije uiteinde van het touw loopt van de vaste katrol omlaag naar een lier met een kruk.",
  parts: {
    frame: { name: "Bovenste katrol", note: "Vast onder de balk. Ze keert het touw alleen om, zodat je omlaag kunt trekken in plaats van omhoog." },
    pulleys: { name: "Bewegende katrollen", note: "Elk hangt in zijn eigen lus touw. Elk stijgt half zo snel als die erboven." },
    rope: { name: "Touwen", note: "Elke lus zit met het ene uiteinde vast aan de balk en met het andere aan de katrol erboven. Kijk naar het rode merkteken om te zien hoe ver het vrije uiteinde wordt getrokken." },
    weight: { name: "Gewicht", note: "100 kg, aan de onderste katrol gehangen. Het stijgt van alles het langzaamst." },
    winch: { name: "Lier", note: "Een trommel die door een kruk wordt gedraaid. Ze haalt het vrije uiteinde van het touw op, zodat je kunt zien hoeveel touw wordt getrokken." }
  },
  controls: { n: { label: "Bewegende katrollen" } },
  readouts: { r: "Touw getrokken", l: "Gewicht omhoog" },
  how: [
    "Kijk naar de onderste katrol. Ze hangt in een lus touw. Het ene uiteinde zit vast aan de balk en het andere aan de katrol erboven. Twee touwen houden haar dus omhoog, en elk draagt de helft van het gewicht.",
    "De katrol erboven doet hetzelfde. Ze hoeft alleen die helft te dragen, en haar eigen twee touwen delen die weer. Met 3 katrollen wordt 100 kg eerst 50, dan 25, dan 12,5 kg aan jouw hand. Dat is 2 × 2 × 2 = 8 keer minder.",
    "Kijk nu naar de snelheden. Elke katrol stijgt half zo snel als die erboven. Haal je 8 cm touw op, dan stijgen de katrollen 4 cm, 2 cm en 1 cm. Probeer 2 katrollen, dan 4, en vergelijk hoe ver het gewicht beweegt."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening, die 3 bewegende katrollen toont; met de keuze kun je ook 2 of 4 proberen. Brown laat het uiteinde van het touw hangen; hier loopt het recht omlaag naar een lier. De lier, de frames rond de katrollen, de ringen en het gewicht zijn verzonnen. Echte katrollen schuren op hun pennen en hebben eigen gewicht, dus een echte trek is iets groter.",
  text: "Zijn verschillende opstellingen van katrollen. Voor deze katrollen geldt de volgende regel: in een stelsel katrollen waarbij elke katrol wordt omvat door een koord dat met het ene uiteinde aan een vast punt is bevestigd en met het andere aan het midden van de losse katrol, is het effect van het geheel gelijk aan het getal 2, zo vaak met zichzelf vermenigvuldigd als er losse katrollen in het stelsel zijn."
});
