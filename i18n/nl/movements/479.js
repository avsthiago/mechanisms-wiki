M507.tr(479, {
  title: "Gashouder",
  lede: "Een grote ondersteboven staande beker drijft in een tank met water en houdt gas vast. Als er gas binnenstroomt, stijgt de beker. Als er gas uitstroomt, zakt hij. Gewichten aan touwen dragen een deel van het gewicht van de beker en bepalen hoe hard het gas wordt samengeperst.",
  alt: "Een koepelvormige klok met een open onderkant staat in een tank met water die is opengesneden om de binnenkant te laten zien. Twee touwen lopen van de klok omhoog over twee katrollen naar twee zware ballen. Twee dunne pijpen komen door de bodem van de tank omhoog in de klok.",
  parts: {
    bell: { name: "Klok", note: "Een ondersteboven staande beker zonder bodem. Zijn rand blijft onder water, zodat het gas niet kan ontsnappen. Kijk hoe de rode band stijgt en daalt." },
    weights: { name: "Tegengewichten", note: "Twee zware ballen aan touwen. Ze dragen een deel van het gewicht van de klok, niet alles." },
    ropes: { name: "Touwen en katrollen", note: "Elk touw loopt van de klok over een katrol naar een bal. Als de klok omhoog gaat, komen de ballen omlaag." },
    pipes: { name: "Gaspijpen", note: "De ene pijp brengt gas binnen en de andere voert het af. Beide eindigen boven het water, in de klok." }
  },
  controls: { cw: { label: "Tegengewichten", options: { small: "Klein", mid: "Middel", large: "Groot" } } },
  readouts: { g: "Stroom", v: "Gas", p: "Druk" },
  closed: "Tank",
  how: [
    "Gas gaat de klok in door een pijp. De klok heeft geen bodem, dus het gas duwt omhoog tegen het dak en de klok stijgt. Als er gas door de andere pijp weggaat, zakt de klok. Het water dicht de rand in elke stand af.",
    "Kijk naar het water in de klok. Het staat lager dan het water buiten. Het gas moet het water omlaag duwen om ruimte te maken, en het verschil laat zien hoe hard het gas wordt samengeperst. Die druk is het gewicht dat het gas draagt, verdeeld over het dak.",
    "De ballen nemen gewicht van het gas weg. Probeer kleine ballen, dan grote. Met grote ballen is de klok lichter, is de druk zachter en staat het water binnen bijna op gelijke hoogte met het water buiten. Kies Gesloten om de gashouder te zien zoals hij van buiten eruitziet."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De tank is rond en aan de voorkant opengesneden, zodat je naar binnen kunt kijken. De palen die de katrollen vasthouden, de maten, de touwlengtes en de drie maten ballen zijn verzonnen. Het waterpeil buiten blijft gelijk en de gasstippen laten alleen zien hoeveel gas er in de klok zit.",
  values: { "In": "Erin", "Out": "Eruit", "Still": "Stil", " %": " %", " mm": " mm" },
  text: "Gashouder. Het vat zonder bodem, A, staat in de tank met water, B, en wordt gedeeltelijk in evenwicht gehouden door gewichten, C, C. Gas komt de gashouder binnen door de ene en verlaat hem door de andere van de twee pijpen die door de bodem van de tank steken. Als gas binnenkomt, stijgt het vat, A, en omgekeerd. De druk wordt geregeld door de gewichten, C, C, te vermeerderen of te verminderen."
});
