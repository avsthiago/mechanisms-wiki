M507.tr(503, {
  title: "Eenvoudig planetair kegeltandwielstelsel",
  lede: "Twee kegeltandwielen staan tegenover elkaar op een as, met een derde tandwiel ertussen op een arm. De arm draait altijd met het gemiddelde van de snelheden van de twee tandwielen. Autoassen gebruiken hetzelfde idee om de twee wielen in een bocht met verschillende snelheden te laten draaien.",
  alt: "Een rechtopstaande as met een groot kegeltandwiel bijna bovenaan, naar beneden gericht, en een ander bijna onderaan, naar boven gericht. Beide zitten los op de as. Ertussen steekt een arm zijwaarts uit de as, die een kleiner kegeltandwiel draagt dat in beide grijpt.",
  parts: {
    top: { name: "Bovenste tandwiel", note: "Los op de as. Zijn snelheid wordt door de snelheidsschuif ingesteld. De nop op zijn achterkant laat zien dat het draait." },
    bottom: { name: "Onderste tandwiel", note: "Ook los op de as. De bediening bepaalt of het wordt stilgehouden, of met of tegen het bovenste tandwiel in draait." },
    side: { name: "Zijtandwiel", note: "Draait vrij op de arm en raakt beide grote tandwielen. Het draait alleen op de arm als de twee grote tandwielen verschillend bewegen." },
    arm: { name: "Arm en as", note: "De arm zit vast aan de rechtopstaande as, dus ze draaien samen. Kijk naar de rode moer aan het uiteinde van de arm." }
  },
  controls: { bottom: { label: "Onderste tandwiel", options: { held: "Stilgehouden", same: "Dezelfde kant op als het bovenste", other: "De andere kant op" } } },
  readouts: { t: "Bovenste tandwiel", b: "Onderste tandwiel", a: "Arm" },
  speed: { label: "Snelheid van het bovenste tandwiel", unit: " rpm" },
  how: [
    "Het bovenste tandwiel draait en het onderste wordt stilgehouden. Het zijtandwiel zit ertussen geklemd. Het rolt over het stilstaande tandwiel en wordt voortgeduwd door het bewegende, dus het reist rond en neemt de arm mee.",
    "Een rollend tandwiel beweegt vooruit met de helft van de snelheid van zijn bovenrand. Op dezelfde manier gaat de arm rond met de helft van de snelheid van het bovenste tandwiel. In het algemeen ligt de snelheid van de arm precies tussen de snelheden van de twee grote tandwielen.",
    "Probeer Dezelfde kant op als het bovenste. Beide tandwielen zijn het nu eens, dus het zijtandwiel stopt met draaien en alles draait samen. Probeer dan De andere kant op. De twee snelheden heffen elkaar op, de arm staat stil, en het zijtandwiel draait alleen op de arm."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown laat niet zien wat de twee grote tandwielen laat draaien; hier draaien ze gewoon met de snelheden die je kiest. De trede waarop de as staat, de voet, de kragen, de nokken op de tandwielen, de afmetingen en het aantal tanden zijn verzonnen.",
  values: {},
  text: "Een zeer eenvoudige vorm van het planetaire stelsel, waarin F, G de arm is, bevestigd aan de middenas, A, waarop de kegelwielen, C, D, los zitten. De arm is gevormd tot een as voor het kegelwiel, B, dat vrij erop kan draaien. Beweging kan aan de twee wielen, C, D, worden gegeven om een samengestelde beweging van de arm te verkrijgen, of aan de arm en een van de genoemde wielen om een samengestelde beweging van het andere wiel te verkrijgen."
});
