M507.tr(111, {
  title: "Differentiaalschroef",
  lede: "Een holle schroef draait in een vaste moer. Een dunnere schroef met fijnere draad zit erin en kan niet draaien. Het blok aan het onderste uiteinde van de dunne schroef kruipt bij elke omwenteling van de handgreep een kleine stap omlaag. Dit geeft een heel fijne en heel sterke beweging, zoals in een micrometer.",
  alt: "Een rechtopstaande dikke schroef met bovenop een kruisvormige handgreep draait in een vaste moer. Een dunnere schroef met fijnere draad komt uit zijn onderste uiteinde en draagt een rood blok, dat naast een rechtopstaande paal wordt vastgehouden.",
  parts: {
    handle: { name: "Handgreep", note: "Een dwarsstaaf met knoppen, vast aan de holle schroef. Draai eraan en de holle schroef draait mee." },
    outer: { name: "Holle schroef", note: "Een dikke schroef met een gat door het midden. Zijn buitendraad loopt in de vaste moer, dus hij gaat omlaag terwijl hij draait. De dunnere schroef zit erin." },
    inner: { name: "Binnenste schroef", note: "Een dunnere schroef in de holle. Hij kan niet draaien, dus de holle schroef neemt hem mee, maar hij schuift er ook een beetje door terug." },
    die: { name: "Blok", note: "Het blok aan het uiteinde van de binnenste schroef. Het glijdt langs een rechtopstaande paal zodat het niet kan draaien. Kijk hoe weinig het beweegt." }
  },
  controls: { inner: { label: "Binnendraad", options: { "11": "Bijna gelijk", "10": "Dichtbij", "8": "Verschillend", "6": "Ver uit elkaar" } } },
  readouts: { t: "Handgreep", o: "Holle schroef", d: "Blok" },
  how: [
    "Draai aan de handgreep. De holle schroef draait in de vaste moer en gaat omlaag, één draadstap per omwenteling. De dunne schroef erin kan niet draaien, dus hij wordt meegenomen.",
    "Maar de dunne schroef zit met schroefdraad in de holle. Terwijl de holle schroef draait, wordt de dunne schroef er achterwaarts doorheen gewonden, met één stap van zijn eigen fijnere draad per omwenteling. Het blok gaat omlaag met de grote stap, en dan weer omhoog met de kleine stap. Wat overblijft is het verschil, en dat is minuscuul.",
    "Een minuscule beweging bij een hele omwenteling van de handgreep betekent dat de handgreep heel hard kan duwen. Probeer Bijna gelijk, dan Ver uit elkaar. Kijk naar het blok en de meter."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De moer en zijn paal, het voetstuk, de geleider voor het blok, de handgreep, de afmetingen en de draadafstanden zijn verzonnen. Beide draden lopen dezelfde kant op, want daardoor wordt de beweging het verschil van de twee stappen. De handgreep draait de ene kant op en weer terug zodat de afstand op de pagina blijft. De draad binnen in de holle schroef is weggelaten, en het deel van de dunne schroef in de holle schroef is verborgen. De vier binnendraden zijn toegevoegd om te vergelijken.",
  values: { " turns": " omwentelingen" },
  text: "Micrometerschroef. Hiermee kan grote kracht worden verkregen. De schroefdraden hebben een verschillende spoed en lopen in verschillende richtingen, zodat een matrijs of moer die op de binnenste en kleinere schroef past, per omwenteling van de buitenste holle schroef in een moer slechts de lengte van het verschil tussen de spoeden zou afleggen."
});
