M507.tr(480, {
  title: "Gashouder met geleidebuis",
  lede: "Een drijvende klok bewaart gas boven water, stijgt als er gas binnenkomt en zakt als het weggaat. Een buis die aan de klok vastzit, schuift over een staande buis in de tank. De staande buis houdt de klok recht en rechtop, zodat hij niet kan kantelen of vastlopen.",
  alt: "Een koepelvormige klok met een open onderkant staat in een ronde tank met water die is opengesneden om de binnenkant te laten zien. Een hoge dunne buis staat in het midden van de tank en gaat door het dak van de klok. Een wijdere buis hangt aan het dak eromheen. Twee dunne gaspijpen komen aan elke kant uit de bodem omhoog.",
  parts: {
    bell: { name: "Klok en zijn buis", note: "Een ondersteboven staande beker zonder bodem, en een korte buis aan zijn dak die over de staande buis omlaag schuift. Kijk hoe de rode band stijgt en daalt." },
    post: { name: "Staande buis", note: "Vast aan de bodem van de tank. Hij staat stil en geleidt de klok, als een rail." },
    pipes: { name: "Gaspijpen", note: "De ene pijp brengt gas binnen en de andere voert het af. Beide eindigen boven het water, in de klok." }
  },
  controls: { ld: { label: "Gewicht van de klok", options: { light: "Licht", mid: "Middel", heavy: "Zwaar" } } },
  readouts: { g: "Stroom", v: "Gas", p: "Druk" },
  closed: "Tank",
  how: [
    "Gas gaat de klok in door een pijp, dus de klok stijgt. Als er gas door de andere pijp weggaat, zakt de klok. Zijn open rand blijft altijd onder water, en dat sluit het gas af.",
    "De klok heeft geen gewichten, dus zijn eigen gewicht perst het gas samen. Kijk naar het water in de klok. Het staat lager dan het water buiten, en het verschil laat de druk zien. Een smal kanaal tussen de twee buizen houdt water op het buitenpeil.",
    "De buis aan de klok schuift over de staande buis, dus de klok kan alleen recht op en neer bewegen. Probeer een lichte klok, dan een zware. De zware klok perst het gas harder samen en duwt het water binnen lager. Kies Gesloten om de gashouder te zien zoals hij van buiten eruitziet."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De tank is rond en aan de voorkant opengesneden, zodat je naar binnen kunt kijken. De maten, de ruimte tussen de twee buizen en de drie gewichten van de klok zijn verzonnen. Het water buiten blijft op één peil en de gasstippen laten alleen zien hoeveel gas er in de klok zit.",
  values: { "In": "Erin", "Out": "Eruit", "Still": "Stil", " %": " %", " mm": " mm" },
  text: "Nog een soort gashouder. Het vat, A, heeft er permanent een middenbuis, a, in vastgemaakt, die over een vaste buis, b, in het midden van de tank schuift."
});
