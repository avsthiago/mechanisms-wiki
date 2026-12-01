M507.tr(62, {
  title: "Twee snelheden met een regelbaar differentieel",
  lede: "Eén riem van een trommel kan een as op twee snelheden laten draaien. Een daarvan loopt via tandwielen die in een schijf verborgen zitten. Een tweede riem draait een van die tandwielen, zodat die snelheid trager of sneller kan worden.",
  alt: "Een brede trommel en een kleine schijf op een bovenste as. De trommel drijft een riem aan naar drie schijven op een lagere as, en de kleine schijf drijft een tweede riem aan naar een vierde schijf. Een stuk van de rand van de derde schijf is weggesneden, zodat je drie kegeltandwielen erin ziet. Een vork houdt de riem vast.",
  parts: {
    drive: { name: "Trommel en kleine schijf", note: "Een brede trommel en een kleine schijf op de bovenste as, aangedreven door een machine. De trommel drijft de riem aan. De kleine schijf drijft de tweede riem aan." },
    shaft: { name: "As en middelste schijf", note: "De middelste schijf zit vast op de as. Dat geldt ook voor een tandwiel met schuine tanden, een kegeltandwiel, op het eind van de naaf." },
    carrier: { name: "Rechterschijf", note: "Hij draait vrij om de as. Binnenin draait een klein kegeltandwiel op een pen die opzij steekt. Kijk hoe het kleine tandwiel tussen de twee grote rolt." },
    third: { name: "Derde tandwiel en eindschijf", note: "Een tweede groot kegeltandwiel dat vrij om de as draait, tegenover het eerste. Het zit vast aan de eindschijf, dus de tweede riem draait het rond." },
    belt: { name: "Riemen, vork en losse schijf", note: "De vork schuift de riem van de ene schijf naar de andere. De losse schijf zit niet vast op de as. De tweede riem kan open of gekruist lopen." }
  },
  controls: { band: { label: "Riem op", options: { loose: "Los", mid: "Midden", right: "Rechts" } }, rb: { label: "Rechterriem", options: { open: "Open", cross: "Gekruist" } } },
  closed: "Schijf",
  readouts: { d: "Trommel", s: "As", t: "Derde tandwiel" },
  how: [
    "De riem loopt van de trommel naar een van de drie schijven. De vork schuift hem opzij terwijl de trommel blijft draaien. Op de middelste schijf draait de as even snel als de trommel, omdat die schijf erop vastzit.",
    "De rechterschijf draagt een klein kegeltandwiel op een pen, tussen twee grote kegeltandwielen. Het ene grote tandwiel zit vast op de as. Het andere, het derde tandwiel, zit vast aan de eindschijf, die een tweede riem vanaf de bovenste as draait. Als het derde tandwiel stilstond, zou de as twee keer zo snel draaien als de rechterschijf.",
    "Bij een open riem draait het derde tandwiel dezelfde kant op als de trommel, en wordt zijn snelheid van die dubbele snelheid afgetrokken. Bij een gekruiste riem draait het de andere kant op, en wordt zijn snelheid erbij opgeteld. Zet de riem op Rechts, probeer dan Open en Gekruist en vergelijk de snelheid van de as. Kies Dicht om de schijf te zien zoals hij er van buiten uitziet."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening en beschrijving. Zijn stippellijnen laten de tandwielen zien die in de schijven verborgen zitten. Hier is een stuk van de rand van de rechterschijf weggesneden, onder de riem, zodat je ze kunt zien. De afmetingen, het aantal tanden, het frame en de vork zijn verzonnen. Brown tekent de riem op de losse schijf en de tweede riem open.",
  values: {},
  text: "Voor het overbrengen van twee snelheden, waarvan er één een andere en veranderlijke beweging is. Dit lijkt sterk op de vorige, behalve dat het derde kegeltandwiel is vastgemaakt aan een vierde schijf, rechts van de andere drie, en wordt aangedreven door een band van een kleine schijf op de as erboven. Als de linkerriem op de schijf met het middelste kegeltandwiel ligt en de schijf rechts dezelfde kant op draait, moet de hoeveelheid draaiing van het derde kegeltandwiel worden afgetrokken van de dubbele snelheid die de as zou hebben als dit tandwiel stilstond. Als daarentegen de rechterriem gekruist is, zodat de schijf de tegengestelde kant op draait, moet die hoeveelheid worden opgeteld."
});
