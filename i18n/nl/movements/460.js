M507.tr(460, {
  title: "Schepbak van Fairbairn",
  lede: "Een lange holle schepbak scharniert op de lage oever, met aan het verre uiteinde een diepe emmer in een put met water. Een wippende balk op de hoge oever tilt hem met een stang op. Het water stroomt terug langs de bak en loopt bij het scharnier uit in een geul die iets hoger ligt dan de put.",
  alt: "Een put met water tussen twee oevers. Op de hoge oever rechts wipt een balk op een paal, met een rij inkepingen onder zijn linkeruiteinde. Een stang hangt vanuit een inkeping aan de zijkant van een lange schepbak. De schepbak scharniert op de lage oever links en zijn diepe V-vormige uiteinde steekt in de put.",
  parts: {
    beam: { name: "Balk", note: "Wipt op en neer op zijn paal, aangedreven door een machine. Onder zijn linkeruiteinde zit een rij inkepingen voor de stang." },
    rod: { name: "Stang", note: "Verbindt de balk met de schepbak. Zijn bovenste uiteinde zit in een van de inkepingen van de balk." },
    scoop: { name: "Schepbak", note: "Een lange holle trog, scharnierend aan de lage oever. Zijn verre uiteinde is een diepe emmer die in de put vol loopt. Kijk naar het rode merkteken op de emmer." }
  },
  controls: { notch: { label: "Stang in inkeping", options: { "1": "Dichtbij", "2": "Midden", "3": "Ver weg" } } },
  readouts: { fill: "Schepbak", out: "Uitgegoten" },
  how: [
    "De balk wipt op en neer. Als zijn linkeruiteinde laag is, zit de emmer aan het eind van de schepbak diep in de put en loopt vol.",
    "Als de balk stijgt, tilt de stang de schepbak om zijn scharnier op. Zodra de schepbak naar het scharnier toe afloopt, stroomt het water terug langs de bak en loopt het uit in de geul links. Die geul ligt hoger dan de put.",
    "Probeer de stang in de inkeping Dichtbij, dan in Ver weg. Dicht bij de paal beweegt de balk de stang maar een beetje, dus de schepbak kantelt amper en giet maar een straaltje uit. De verre inkeping tilt hem hoog op en giet veel meer uit."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De maten, de zwaai van de balk, de geul en de steunen zijn verzonnen. Brown laat de balk van een machine zien, dus hier wipt een vast ritme hem. De schepbak is aan de voorkant open gelaten, zodat je het water erin kunt zien.",
  values: { " L": " L" },
  text: "Fairbairn's schepbak, om water over korte afstanden omhoog te brengen. De bak is met een drijfstang verbonden met het uiteinde van een hefboom of van de balans van een enkelwerkende machine. De hefhoogte kan worden veranderd door het uiteinde van de stang in de inkepingen te plaatsen die in de figuur getoond worden."
});
