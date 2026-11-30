M507.tr(74, {
  title: "Kegeltandwiel met gedeeltelijke tanden",
  lede: "Een tandwiel met tanden op maar een deel van zijn rand draait twee andere tandwielen, het ene na het andere. Elk draait een tijdje en wacht dan. De twee draaien de tegengestelde kant op, dus dezelfde gelijkmatige aandrijving geeft een beweging met stoppen, in beide richtingen.",
  alt: "Twee kegeltandwielen staan tegenover elkaar op een horizontale aslijn, een links en een rechts. Daaronder zit op een rechtopstaande as een kegeltandwiel met tanden op maar de helft van zijn rand. Zijn getande helft grijpt in het rechtertandwiel, en zijn gladde helft gaat onder het linkertandwiel door.",
  parts: {
    drive: { name: "Tandwiel met gedeeltelijke tanden", note: "Het draait de hele tijd. Maar een deel van zijn rand heeft tanden; de rest is glad weggesneden. Kijk naar de rode tand: die pakt als eerste." },
    left: { name: "Linkertandwiel", note: "Draait alleen terwijl het getande deel eronder voorbijkomt. De rest van de tijd staat het stil." },
    right: { name: "Rechtertandwiel", note: "Krijgt het getande deel een halve omwenteling later dan het linkertandwiel. Het draait de andere kant op." }
  },
  controls: { k: { label: "Tanden op het onderste tandwiel", options: { third: "Een derde", half: "De helft", two: "Twee derde" } } },
  readouts: { in: "Aandrijvend tandwiel", l: "Linkertandwiel", r: "Rechtertandwiel" },
  how: [
    "Het onderste tandwiel draait gelijkmatig. Maar een deel van zijn rand heeft tanden. Terwijl het getande deel onder het rechtertandwiel voorbijkomt, draait het rechtertandwiel. Als het naar het linkertandwiel doorgaat, draait het linkertandwiel en stopt het rechter.",
    "Beide zijtandwielen raken het onderste tandwiel aan tegenovergestelde kanten. Daar beweegt de rand de ene kant op onder het rechtertandwiel en de andere kant op onder het linkertandwiel. De twee tandwielen draaien dus de tegengestelde kant op. Een tandwiel dat niet wordt aangedreven, wordt stilgehouden door een beetje wrijving op zijn as.",
    "De eerste tand raakt het wachtende tandwiel een beetje vóór het midden van de ingreep, en de laatste laat een beetje na het midden los. Elk tandwiel draait dus iets langer dan het getande deel alleen doet vermoeden. Probeer Een derde, dan Twee derde. Kijk wanneer beide tandwielen rusten en wanneer beide tegelijk draaien."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Het onderstel, de afmetingen en het aantal tanden zijn verzonnen. De andere hoeveelheden tanden zijn ter vergelijking toegevoegd. De rustende tandwielen worden vastgehouden door wrijving op hun assen, niet door een vergrendeling. Bij een echt tandwiel met gedeeltelijke tanden is de eerste tand vaak bijgeslepen of is er een vergrendelrand, zodat het zachter begint. Hier zet de eerste tand het wachtende tandwiel meteen op volle snelheid in beweging.",
  values: {},
  text: "Een gelijkmatige onderbroken draaiende beweging in tegengestelde richtingen wordt aan de kegeltandwielen, A en B, gegeven door middel van het verminkte kegeltandwiel, C."
});
