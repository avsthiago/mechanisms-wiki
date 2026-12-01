M507.tr(331, {
  title: "Machine met sleufkruiskop",
  lede: "Een krukpen draait in een sleuf die dwars door de kruiskop is gesneden. De pen glijdt langs de sleuf en duwt de kruiskop omhoog en omlaag. De kruiskop loopt tussen twee staande pilaren, dus hij kan alleen rechtdoor bewegen.",
  alt: "Een machineframe met twee staande pilaren en een dwarsbalk bovenaan. Een breed blok met een lange sleuf glijdt omhoog en omlaag tussen de pilaren. Een krukpen zit in de sleuf en achteraan staat een groot vliegwiel.",
  parts: {
    crank: { name: "Vliegwiel en kruk", note: "Een zwaar wiel op een as, met een korte arm. Het gewicht van het wiel houdt de kruk gelijkmatig draaiende." },
    wrist: { name: "Krukpen", note: "De pen aan het eind van de arm. Kijk hoe hij rondgaat en heen en weer glijdt in de sleuf." },
    yoke: { name: "Kruiskop met sleuf", note: "Een breed blok met een lange sleuf. De pilaren aan weerszijden houden hem vast, dus hij gaat alleen omhoog en omlaag." },
    piston: { name: "Zuigerstang en zuiger", note: "Gaat vanaf de kruiskop omlaag door de voet de cilinder in." }
  },
  controls: { r: { label: "Krukstraal", presets: { 14: "Kort", 24: "Gemiddeld", 34: "Lang" } } },
  readouts: { y: "Kruiskop", x: "Pen in sleuf", s: "Slag" },
  closed: "Cilinder",
  how: [
    "De krukpen draait in een cirkel. De sleuf is precies breed genoeg voor de pen. De pen kan heen en weer glijden langs de sleuf, maar duwt de kruiskop omhoog en omlaag.",
    "Er is geen drijfstang, dus niets helt over en niets duwt de kruiskop opzij. De kruiskop gaat het snelst als de pen op dezelfde hoogte zit als de as. Hij staat even stil als de pen op het hoogste en het laagste punt is.",
    "Probeer een korte krukstraal, dan een lange. Kijk hoe ver de kruiskop gaat en hoe ver de pen langs de sleuf glijdt. Kies Gesloten om de cilinder te zien zoals hij er van buiten uitziet."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De cilinder, het deksel, de voet, de balk die de as draagt, de krukarm en alle afmetingen zijn verzonnen. De kruisverbindingen tussen de pilaren zijn weggelaten zodat je de kruk kunt zien. De cilinder is doorzichtig zodat je de zuiger kunt zien.",
  text: "Een machine met krukbeweging zoals weergegeven in 93 en 279 van deze tabel, waarbij de krukpen draait in een kruiskop met sleuf, A. Deze kruiskop beweegt tussen de geleidingspilaren, D, D, van het machineframe."
});
