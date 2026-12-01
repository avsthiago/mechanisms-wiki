M507.tr(52, {
  title: "Stiftenkoppeling",
  lede: "Twee schijven zitten vlak tegenover elkaar op twee assen. De ene heeft twee pennen die eruit steken, de andere heeft twee gaten. Duw ze tegen elkaar en de pennen vallen in de gaten, zodat beide assen als één draaien.",
  alt: "Een schijf met twee korte pennen op zijn vlak, vastgezet op een draaiende as. Een tweede schijf met twee gaten schuift langs een andere as, bewogen door een gebogen hefboom eronder. Aan het verre uiteinde zit een koppelstuk.",
  parts: {
    drive: { name: "Stiftenschijf", note: "Vast op de aandrijfas, die nooit stopt. Twee korte pennen, stiften genoemd, steken uit zijn vlak." },
    clutch: { name: "Schuivende schijf", note: "Heeft twee gaten die bij de stiften passen. Ze schuift langs de aangedreven as op een lange spie, een veer genoemd, dus ze draait altijd mee met die as." },
    out: { name: "Aangedreven as", note: "Start en stopt met de schuivende schijf. Zijn uiteinde draait vrij in een gat in de stiftenschijf. Kijk naar de donkere streep." },
    lever: { name: "Hefboom", note: "Duwt de schuivende schijf tegen de stiftenschijf of trekt haar weg. Een ring in een groef laat de schijf draaien terwijl de hefboom haar vasthoudt." }
  },
  controls: { clutch: { label: "Koppeling", options: { in: "In", out: "Uit" } } },
  readouts: { in: "Aandrijfas", out: "Aangedreven as" },
  how: [
    "De stiftenschijf draait de hele tijd. De schuivende schijf staat een eindje weg, dus de aangedreven as staat stil. Niets raakt elkaar.",
    "Duw de schuivende schijf naar binnen en ze ontmoet de punten van de stiften. Ze moet wachten tot haar gaten bij de stiften komen. Dan glijden de stiften erin en zitten de twee schijven vast. De aangedreven as springt meteen op dezelfde snelheid.",
    "Probeer In en tel hoe lang de schijf wacht. Met maar twee stiften kan ze tot een halve omwenteling wachten. Probeer dan Uit en kijk hoe de as uitloopt."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De maten, de onderstellen en de hefboomhandgreep zijn verzonnen. Brown toont niet waar de twee assen elkaar ontmoeten; hier draait het uiteinde van de aangedreven as in een gat in de stiftenschijf. Het koppelstuk aan het rechteruiteinde van de aangedreven as is overgenomen uit de tekening; het zou de as met de volgende verbinden.",
  values: {},
  text: "Een andere soort koppelingsdoos. De schijf rechts heeft twee gaten, die overeenkomen met de stiften die in de andere schijf zijn vastgezet; en als hij ertegen wordt gedrukt, gaan de stiften in de gaten, en dan draaien de twee schijven samen."
});
