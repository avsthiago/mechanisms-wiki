M507.tr(273, {
  title: "Kniegewrichtstangen",
  lede: "Vier stangen schuiven in geleiders en vier schakels verbinden hun uiteinden tot een ruit. Als de twee zijstangen naar elkaar toe worden geduwd, wordt de ruit hoger en duwt hij de bovenste en onderste stang uit elkaar. Als je de zijstangen uit elkaar trekt, gebeurt het omgekeerde.",
  alt: "Een ruit van vier schakels. Op elke hoek schuift een stang in een geleider: twee horizontale stangen links en rechts en twee verticale stangen boven en onder.",
  parts: {
    side: { name: "Zijstangen", note: "De linker en rechter stang. Ze schuiven horizontaal in hun geleiders en worden geduwd." },
    upright: { name: "Bovenste en onderste stang", note: "Ze schuiven op en neer. Ze gaan uit elkaar als de zijstangen naar elkaar toe komen." },
    link: { name: "Schakels", note: "Vier staven van dezelfde lengte die de uiteinden van de stangen tot een ruit verbinden." },
    pin: { name: "Pennen", note: "De vier gewrichten. Kijk goed: elk glijdt recht langs de geleider van zijn stang." }
  },
  controls: { shape: { label: "Vorm van de ruit", options: { "54": "Hoog", "45": "Vierkant", "36": "Breed" } } },
  readouts: { s: "Ruimte zijkant", u: "Ruimte boven" },
  speed: { label: "Duwen", unit: " per min" },
  how: [
    "De vier schakels zijn even lang, dus de hoeken vormen altijd een ruit. De zijhoeken kunnen alleen naar links en rechts bewegen. De bovenste en onderste hoek kunnen alleen op en neer bewegen.",
    "Als de zijhoeken naar elkaar toe gaan, moet de ruit hoger worden. De bovenste en onderste hoek gaan dan uit elkaar. Het omgekeerde geldt ook. De afstanden zijn niet altijd gelijk. Bij een hoge ruit bewegen de boven- en onderhoek minder dan de zijkanten.",
    "Probeer de drie vormen van de ruit. Bij de vierkante vorm leggen beide paren stangen dezelfde afstand af. Kijk bij de andere welk paar meer beweegt."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De geleiders, het kruisvormige onderstel erachter, de lengte van de stangen en hoe ver ze duwen zijn verzonnen. De schakels zijn in twee lagen getekend, zodat ze elkaar bij elke pen kunnen kruisen.",
  values: { " mm": " mm" },
  text: "Rechtlijnige beweging in rechtlijnige beweging. Als de stangen A en B naar elkaar toe worden gebracht, worden de stangen C en D verder uit elkaar geduwd, en omgekeerd."
});
