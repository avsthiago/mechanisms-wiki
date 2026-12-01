M507.tr(478, {
  title: "Uitzettingsstoomafscheider",
  lede: "Een afscheider die water uit een stoompijp laat maar de stoom binnenhoudt. Hij werkt omdat een metalen pijp een beetje langer wordt als hij heet is. Stoom laat de pijp zijn uiteinde tegen een klep duwen en hem sluiten.",
  alt: "Een lange pijp, aan zijn linkeruiteinde op een blok vastgehouden, die in een holle bol loopt die middendoor is opengesneden. In de bol staat het uiteinde van de pijp recht tegenover een plunjer die van rechts binnenkomt. Een verzwaarde gebogen hefboom drukt de plunjer naar de pijp toe. Een pijp loopt omlaag vanaf de onderkant van de bol.",
  parts: {
    pipe: { name: "Lange pijp", note: "Brengt het water en de stoom aan. Hij zit links vast, dus als hij groeit, kan hij alleen naar rechts groeien. Kijk naar de rode band bij zijn uiteinde." },
    ball: { name: "Holle bol", note: "Opengesneden, zodat je naar binnen kunt kijken. De pijp schuift door een strakke ring aan zijn linkerkant en het water gaat weg door de pijp onderaan." },
    plunger: { name: "Plunjer", note: "De klep. Hij schuift door een strakke ring rechts en zijn platte uiteinde kan het uiteinde van de lange pijp sluiten." },
    lever: { name: "Verzwaarde hefboom", note: "Een gebogen hefboom met een gewicht aan de ene arm. Het gewicht zwaait de andere arm naar de bol toe, zodat de plunjer naar de pijp wordt geduwd." },
    screw: { name: "Stopschroef", note: "Gaat door de hefboom en stopt op een paal. Hij bepaalt hoe dicht de plunjer bij de pijp kan komen." }
  },
  controls: { screw: { label: "Stopschroef", options: { out: "Uit", mid: "Midden", in: "In" } } },
  speed: false,
  readouts: { d: "Pijp groeit", g: "Spleet" },
  closed: "Bol",
  how: [
    "Water verzamelt zich bij het uiteinde van de lange pijp. Zolang de plunjer een stukje van het uiteinde van de pijp af staat, loopt het water door de spleet de bol in en weg door de pijp onderaan. Dan volgt de stoom.",
    "Stoom is heter dan water, dus de pijp warmt op en wordt langer. Hij zit links vast, dus zijn rechteruiteinde kruipt naar de plunjer toe tot hij ertegen sluit. De stoom zit nu opgesloten. Als zich meer water in de pijp verzamelt, koelt de pijp af, krimpt hij en gaat de spleet weer open. De verzwaarde hefboom laat de plunjer wijken als de pijp nog verder groeit.",
    "Draai de stopschroef in of uit. Ingedraaid blijft de plunjer verder weg, dus de pijp opent na maar een beetje afkoelen. Uitgedraaid moet de pijp veel meer afkoelen en houdt hij meer water tegen. Kies Gesloten om de afscheider te zien zoals hij van buiten eruitziet."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De voorste helft van de bol en de pijp is weggesneden, zodat je de binnenkant ziet. Een echte pijp groeit maar ongeveer een millimeter, te weinig om te zien, dus de groei is vele malen groter gemaakt. De aanwijzingen geven geloofwaardige echte maten. De tijden en de maten zijn verzonnen. De stippen laten het water en de stoom zien.",
  values: { " mm": " mm" },
  text: "Nog een stoomafscheider (patent van Ray). De klep, a, sluit en opent door de lengteuitzetting en -krimp van de afvoerpijp, A, die eindigt in het midden van een aangehechte holle bol, C. Een deel van de pijp zit stevig vast aan een vaste steun, B. De klep bestaat uit een plunjer die werkt in een stopbus in de bol, tegenover het uiteinde van de pijp, en wordt naar het uiteinde van de pijp gedrukt door een belaste kniehefboom, D, zover als een stopschroef, b, en stop, c, toelaten. Als de pijp met water is gevuld, is zijn lengte zo verminderd dat de klep open blijft; maar als hij met stoom is gevuld, is hij zo uitgezet dat de klep hem sluit. De schroef, b, dient om de werking van de klep te regelen."
});
