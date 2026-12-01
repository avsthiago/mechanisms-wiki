M507.tr(5, {
  title: "Riem met een spankatrol",
  lede: "Twee katrollen zijn verbonden door een riem die iets te los zit. Een kleine katrol op een hefboom kan ertegenaan worden gedrukt. Ingedrukt trekt hij de riem strak en draait de bovenste katrol. Laat je los, dan hangt de riem slap en staat de bovenste katrol stil.",
  alt: "Twee katrollen met spaken, de ene boven de andere, verbonden door een open platte riem. Links drukt een kleine katrol op een hefboom met een handvat de riem naar binnen.",
  parts: {
    drive: { name: "Aandrijfkatrol", note: "De onderste katrol. Een machine houdt haar de hele tijd draaiende." },
    driven: { name: "Aangedreven katrol", note: "De bovenste katrol. Ze draait alleen als de riem strak staat. Kijk naar haar donkere spaak." },
    jockey: { name: "Spankatrol", note: "Een kleine katrol op een hefboom. Duw je het handvat in, dan drukt hij de riem naar binnen. Kijk hoe hij de losse riem opneemt." },
    belt: { name: "Riem", note: "Een platte lus van leer. Hij is net te lang om uit zichzelf strak te staan. Kijk naar het rode merkteken dat rondgaat." }
  },
  controls: { press: { label: "Duw op het handvat", presets: { "0": "Loslaten", "0.5": "Halverwege", "1": "Ingedrukt" } } },
  readouts: { in: "Onderste katrol", out: "Bovenste katrol", belt: "Riem" },
  how: [
    "De onderste katrol trekt de riem rond, en de riem trekt de bovenste katrol. Dat werkt alleen als de riem beide katrollen vastgrijpt. Een losse riem glijdt eroverheen.",
    "De riem is een beetje te lang gemaakt. Als de kleine katrol wordt ingedrukt, buigt hij de riem naar binnen en neemt hij de overtollige lengte op. Nu staat de riem strak en grijpt hij vast. Laat je los, dan hangt de overtollige lengte slap aan de andere kant.",
    "Probeer loslaten, dan halverwege, dan ingedrukt. Halverwege is de riem nog een beetje los en slipt hij, dus de bovenste katrol draait langzaam. Kijk hoe de bult aan de rechterkant kleiner wordt als de snelheid stijgt."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening en beschrijving. De groottes, het frame en de hefboom die de kleine katrol draagt zijn verzonnen. Brown laat niet zien waar de hefboom draait. Een echte losse riem hangt aan beide kanten door; hier is alle speling aan de rechterkant getoond.",
  values: { "Tight": "Strak", "Slipping": "Slipt", "Slack": "Slap" },
  text: "Lijkt op 1, met een beweegbare spankatrol, B, erbij. Als deze katrol tegen de band wordt gedrukt om de speling op te nemen, brengt de riem beweging over van de ene grotere katrol naar de andere; maar als dat niet gebeurt, is de riem zo slap dat hij geen beweging overbrengt."
});
