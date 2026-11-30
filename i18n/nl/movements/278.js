M507.tr(278, {
  title: "Veiligheidsstop van een hijsinrichting",
  lede: "Een liftplatform gaat op en neer tussen twee palen met zaagtanden. Als het touw ooit breekt, springen twee haken, houdpallen genoemd, uit in de tanden. Het platform valt maar een klein stukje en blijft dan veilig hangen.",
  alt: "Twee hoge palen met zaagtanden aan de binnenkant. Ertussen hangt een platformframe met een lange pen aan een touw. Een gebogen veer zit onder de bovenkant van het frame en twee gebogen hefbomen (hoekhefbomen) verbinden de pen met twee korte staven die naar de tanden wijzen.",
  parts: {
    platform: { name: "Platform", note: "Het bovenste deel van het liftplatform. Het schuift op en neer tussen de palen." },
    posts: { name: "Palen met tanden", note: "Twee vaste palen met zaagtanden langs de binnenkant. Elke tand heeft een vlakke bovenkant waar een haak op kan landen." },
    pin: { name: "Touw en pen", note: "Het touw is vastgebonden aan een lange pen die door de bovenkant van het platform naar beneden loopt. Zolang het touw trekt, blijft de pen omhoog." },
    spring: { name: "Veer", note: "Een gebogen strook staal onder de bovenkant van het platform. Ze duwt de pen de hele tijd omlaag." },
    levers: { name: "Hoekhefbomen", note: "Elk is een hefboom met een knik, een hoekhefboom genoemd. Hij draait om een pen. Een uiteinde wordt door de pen bewogen, het andere beweegt een haak." },
    pawls: { name: "Houdpallen", note: "Twee korte staven die het platform omhoog houden. Ze schuiven in sleuven in de zijkanten van het platform. Kijk naar ze als het touw breekt." }
  },
  controls: { rope: { label: "Touw", options: { whole: "Heel", cut: "Gebroken" } } },
  speed: { label: "Op en neer", unit: " per min" },
  readouts: { c: "Pallen", d: "Val" },
  how: [
    "Het touw houdt het platform omhoog met een pen. De pen trekt omhoog tegen een gebogen veer in. Zijn onderste uiteinde houdt de binnenste uiteinden van twee hoekhefbomen omhoog. Zo blijven de buitenste uiteinden de twee houdpallen naar binnen trekken, weg van de tanden.",
    "Als het touw breekt, trekt niets de pen meer omhoog. De veer duwt hem omlaag. De hefbomen draaien en hun onderste uiteinden duwen de houdpallen zijwaarts uit in de tanden. Het platform begint te vallen, maar elke pal landt op de vlakke bovenkant van de volgende tand eronder.",
    "De val is nooit langer dan de afstand tussen twee tanden. Probeer het touw op verschillende momenten te breken en lees af hoe ver het valt. Maak het touw dan weer heel en de houdpallen trekken weer naar binnen."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De vloer van het platform, de beugels die de hefbomen dragen en de grond zijn toegevoegd. De maten, de afstand tussen de tanden en hoe ver het platform reist zijn verzonnen. In de tekening raken de uiteinden van de hefbomen de pen gewoon aan. Hier rijden ze op twee kleine dwarspennen in sleuven, zodat ze kunnen zwaaien.",
  values: { "pulled in": "naar binnen getrokken", "pulling in": "trekt naar binnen", "holding": "houdt vast", "pushed out": "uitgeduwd", " cm": " cm" },
  text: "C. R. Otis's veiligheidsstop voor het platform van een hijsinrichting. A zijn de vaste staanders en B is het bovenste deel van het platform dat ertussen werkt. Het touw a, waarmee het platform wordt opgehesen, is bevestigd door een pen b en een veer c, en de pen is door twee kniehefbomen verbonden met twee pallen d, die werken in palradtanden die aan de staanders A zijn vastgemaakt. Het gewicht van het platform en de spanning van het touw houden de pallen buiten ingrijping met de palradtanden bij het ophijsen of neerlaten van het platform, maar bij het breken van het touw drukt de veer c de pen b en de eraan bevestigde uiteinden van de hefbomen omlaag, en zo worden de pallen in de palradtanden gedrukt en wordt de daling van het platform gestopt."
});
