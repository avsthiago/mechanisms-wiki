M507.tr(260, {
  title: "Differentiële schroefaandrijving",
  lede: "Een schroef en zijn moer worden allebei gedraaid, elk door zijn eigen tandwiel, in dezelfde richting. Als ze even snel draaien, blijft de schroef op zijn plek. Als de een iets sneller draait, kruipt de schroef heel langzaam en met grote kracht verder.",
  alt: "Een lang dun rondsel op een bovenste as drijft een groot tandwiel op een lagere as aan. Een kleiner rondsel op dezelfde bovenste as drijft een tweede groot tandwiel aan. Een schroef loopt van het eerste tandwiel door de naaf van het tweede tandwiel en door een korte standaard.",
  parts: {
    drive: { name: "Aandrijfas", note: "De bovenste as met twee kleine tandwielen, rondsels. Het lange rondsel draait het schroeftandwiel en het korte draait het moertandwiel." },
    dw: { name: "Schroeftandwiel", note: "Vast aan de schroef, dus de twee draaien samen. Het schuift langs het lange rondsel als de schroef beweegt." },
    screw: { name: "Schroef", note: "Draait met het schroeftandwiel mee en loopt door de moer. Kijk hoe hij in of uit de korte standaard kruipt." },
    ew: { name: "Moertandwiel", note: "Zijn naaf is de moer. Het draait in de korte standaard maar kan niet zijwaarts bewegen." }
  },
  controls: { set: { label: "Snelheden van de tandwielen", options: { same: "Gelijk", near: "Bijna gelijk", far: "Ver uit elkaar" } } },
  speed: { label: "Aandrijfas" },
  readouts: { d: "Schroeftandwiel", e: "Moertandwiel", x: "Schroef" },
  how: [
    "De bovenste as draait beide grote tandwielen dezelfde kant op. Het ene tandwiel houdt de schroef vast. Het andere tandwiel houdt de moer vast, dus de moer draait om de schroef.",
    "Een schroef beweegt alleen door zijn moer als de een sneller draait dan de ander. Als beide even snel draaien, draaien ze samen als één stuk en blijft de schroef waar hij is. Als de moer bij elke omwenteling een beetje wint, beweegt de schroef dat beetje. De schroef beweegt dus met het verschil in snelheid, niet met de snelheid zelf.",
    "Probeer Gelijk en de schroef blijft stil terwijl alles draait. Probeer dan Bijna gelijk en Ver uit elkaar, en vergelijk hoe snel de schroef kruipt."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De maten, het aantal tanden en de steek van de schroefdraad zijn verzonnen. De voet en de beugel achteraan die het rechteruiteinde van de bovenste as vasthouden zijn toegevoegd; Brown laat dat uiteinde los. Een schroef kan maar een beperkt stuk gaan, dus draait het model de aandrijfas aan elk uiteinde van zijn weg de andere kant op.",
  values: {},
  text: "Een differentiële beweging. De schroef C werkt in een moer die vastzit aan de naaf van het wiel E, waarbij de moer vrij kan draaien in een lager in de kortere standaard, maar door het lager aan zijwaartse beweging wordt gehinderd. De schroefas zit vast in het wiel D. De aandrijfas A draagt twee rondsels, F en B. Als deze rondsels zo groot waren dat ze de twee wielen D en E met gelijke snelheid lieten draaien, zou de schroef in rust blijven; maar doordat de genoemde wielen met ongelijke snelheden worden aangedreven, verplaatst de schroef zich naar het verschil in snelheid."
});
