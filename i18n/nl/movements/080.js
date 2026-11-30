M507.tr(80, {
  title: "Haakpalen die een tandheugel bewegen",
  lede: "Een hefboom wiegt heen en weer, en een getande balk klimt in kleine stappen omhoog. Twee haken hangen aan de hefboom en tillen de balk om beurten op. Wiegen wordt omgezet in een rechte duw die maar één kant op gaat.",
  alt: "Een rechtopstaande balk met zaagtanden aan beide randen en een lange gleuf over zijn midden. Erachter wiegt een horizontale hefboom met een bol aan elk eind op een pen die door de gleuf gaat. Twee haakvormige staven hangen aan de hefboom en kruisen voor de balk, elk haakt in de tanden aan de verre rand.",
  parts: {
    lever: { name: "Wiegende hefboom", note: "Wiegt op een vaste pen. De zware bollen aan zijn uiteinden houden hem gelijkmatig zwaaien." },
    bar: { name: "Tandheugel", note: "Een balk met tanden over zijn lengte, een tandheugel genoemd. Hij heeft tanden aan beide randen en een gleuf in het midden. De pen van de hefboom gaat door de gleuf, dus de balk kan eraan voorbij omhoog schuiven." },
    pawl: { name: "Haakpalen", note: "Elke haak, een pal genoemd, hangt aan een eind van de hefboom en reikt over naar de tanden aan de verre rand. Hij wordt rood terwijl hij de balk optilt." }
  },
  controls: { swing: { label: "Zwaai van de hefboom", presets: { "4": "Minimaal", "9": "Klein", "16": "Groot" } } },
  speed: { label: "Wiegsnelheid", unit: " per min" },
  readouts: { in: "Hefboom", out: "Tandheugel" },
  how: [
    "Elke tand op de balk heeft een platte onderkant en een schuine bovenkant. Aan elk eind van de hefboom hangt een haak. De twee haken kruisen elkaar en grijpen de tanden aan de verre rand van de balk.",
    "Als het rechtereind van de hefboom stijgt, tilt zijn haak de balk op aan de tand die hij vasthoudt. Tegelijk gaat het linkereind omlaag. Zijn haak glijdt langs de schuine tanden omlaag en valt onder een lagere tand. Dan wiegt de hefboom terug, en de haken wisselen van taak. Zo stijgt de balk bij elke zwaai en glipt hij nooit terug.",
    "Kijk welke haak rood wordt. Als de tanden op zijn, worden de haken eraf getild en valt de balk terug om opnieuw te beginnen. Probeer Minimaal. De haken bereiken de volgende tand niet, dus de balk stopt. Probeer dan Groot en vergelijk."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De plaat, de montage van de pen, de geleiders onderaan de balk, de afmetingen en het aantal tanden zijn verzonnen. De geleiders houden de balk licht vast, zodat hij tussen het optillen op zijn plaats blijft. Het optillen van de haken en het terugvallen van de balk aan het eind is toegevoegd, zodat het model zonder stoppen kan draaien.",
  values: {},
  text: "Rechtlijnige beweging wordt aan de gleufbalk, A, gegeven door de trilling van de hefboom, C, door tussenkomst van de twee haakvormige palen, die om beurten in de tanden van de gleufheugel, A, vallen."
});
