M507.tr(144, {
  title: "Schaarmechanisme",
  lede: "Metalen stroken kruisen elkaar als een schaar en zijn met pennen verbonden. Als het rechtereind een beetje in en uit wordt geduwd, beweegt het linkereind veel verder in en uit. Speelgoedgrijpers en oude pompen gebruikten dit om ver te reiken met een kleine duw.",
  alt: "Een zigzag van gekruiste staven, met pennen verbonden, met een ring aan elk eind en een stang die uit elke ring komt. Een blok onder de kruising het dichtst bij het rechtereind houdt die vast.",
  parts: {
    input: { name: "Aandrijfstang", note: "De stang die je duwt en trekt. Hij beweegt maar een klein stukje." },
    link: { name: "Gekruiste staven", note: "Gelijke staven, verbonden in het midden en aan de uiteinden. Ze gaan open en dicht als een schaar." },
    pin: { name: "Pennen", note: "Elke pen is een scharnier. Kijk naar de pennen boven en onder. Ze bewegen uit elkaar en naar elkaar toe als de staven open en dicht gaan." },
    output: { name: "Aangedreven stang", note: "De stang aan het verre eind van de zigzag. Hij beweegt veel verder dan de rechterstang." }
  },
  controls: { n: { label: "Kruisingen" } },
  readouts: { i: "Rechterstang", o: "Linkerstang" },
  how: [
    "Elke staaf is even lang. Waar twee staven kruisen, verbindt een pen ze in het midden. Het blok houdt de kruising het dichtst bij het rechtereind stil. De twee stangen kunnen alleen ervandaan of ernaartoe bewegen.",
    "Als de rechterstang een beetje naar buiten beweegt, wordt elke ruit in de zigzag een beetje breder. Alle verbredingen tellen op langs de hele keten. De linkerstang heeft meer ruiten tussen zich en het blok, dus hij beweegt verder.",
    "Probeer 3 kruisingen, dan 5, dan 7. Vergelijk de twee cijfers. De linkerstang beweegt drie, vijf of zeven keer zo ver als de rechterstang."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Het blok, zijn voet, de twee lagen staven, de lengtes van de stangen en alle maten zijn verzonnen. Brown laat vier ruiten zien. De verschillende aantallen kruisingen zijn toegevoegd om te vergelijken.",
  text: "Een stelsel van gekruiste hefbomen, \"Lazy Tongs\" genoemd. Een korte heen en weer gaande rechtlijnige beweging van de stang rechts geeft een gelijksoortige maar veel grotere beweging aan de stang links. Het wordt veel gebruikt in kinderspeelgoed. In Frankrijk is het toegepast op een machine voor het lichten van gezonken schepen, en ook op scheepspompen, driekwart eeuw geleden."
});
