M507.tr(430, {
  title: "Bovenslagrad",
  lede: "Water valt bovenin het wiel in emmers. De volle emmers aan één kant zijn zwaar en trekken het wiel rond. Het drijft machines aan, zoals een molen, zonder motor.",
  alt: "Waterrad in een stenen kuil. Water uit een houten goot stroomt bovenin in de emmers. Volle emmers aan de rechterkant gaan omlaag en storten onderaan hun water uit.",
  parts: {
    bucket: { name: "Emmers", note: "Planken die zakken vormen langs de rand. Ze vangen het water bovenin op en dragen het omlaag." },
    frame: { name: "Rand, spaken en as", note: "De twee zijringen en de spaken houden de emmers vast. De as brengt de draaiing naar een machine." },
    mark: { name: "Rood merkteken", note: "Kijk ernaar om één emmer op zijn weg rond te volgen." }
  },
  controls: { flow: { label: "Waterstroom", options: { low: "Laag", high: "Hoog" } } },
  readouts: { rpm: "Wiel", full: "Volle emmers" },
  how: [
    "Water stroomt langs een houten goot en valt bovenin het wiel in de emmers. De emmers rechts zijn vol, dus zwaar. De emmers links zijn leeg, dus licht.",
    "De zware kant zakt en trekt het wiel rond. Vlak bij de onderkant kiept elke emmer zijn water uit en begint leeg opnieuw. Het wiel draait omdat de ene kant altijd zwaarder is dan de andere.",
    "Probeer Lage stroom, dan Hoge stroom. Kijk hoe vol de emmers raken en hoe snel het wiel draait."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening, die alleen het wiel en de kuil toont. De houten goot, de stenen muren, de achterwand die de as draagt en het water zijn verzonnen. Het water is getekend als druppels en klodders en de wielsnelheden zijn gekozen om er goed uit te zien, niet uitgerekend uit een echte stroom.",
  text: "Bovenslagrad."
});
