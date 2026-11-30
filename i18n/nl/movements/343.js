M507.tr(343, {
  title: "Parallelbeweging voor een staande machine",
  lede: "In deze staande machine zit de kruk bovenop het frame, vlak boven de cilinder. De top van de zuigerstang wordt vastgehouden door een klein schommelend stuk met twee straalstangen, één naar elke kant van het frame. Ze houden de zuigerstang bijna recht omhoog en omlaag.",
  alt: "Een hoog doorzichtig frame met twee kolommen en een platform bovenaan. Een kruk op het platform drijft een lange drijfstang omlaag naar een klein geel schommelend stuk. Twee oranje straalstangen verbinden de uiteinden van het schommelende stuk met beugels op de linker- en rechterkolom. Een rode zuigerstang hangt aan het midden van het schommelende stuk in een cilinder en achter het frame draait een groot vliegwiel. Een donkere lijn toont de baan van de top van de zuigerstang.",
  parts: {
    crank: { name: "Kruk en drijfstang", note: "De kruk en het vliegwiel draaien bovenop het frame. De drijfstang verbindt de kruk met het midden van het schommelende stuk." },
    link: { name: "Schommelend stuk", note: "Een korte staaf bovenop de zuigerstang. Hij kantelt heen en weer als de zuiger omhoog en omlaag gaat." },
    radius: { name: "Straalstangen", note: "Twee stangen van gelijke lengte, één van elke kolom. De ene houdt de top van het schommelende stuk vast, de andere de onderkant." },
    piston: { name: "Zuigerstang", note: "Hangt aan het midden van het schommelende stuk in de cilinder. Kijk naar de rode pen aan zijn top: de donkere lijn is zijn baan." }
  },
  controls: { rc: { label: "Slag", presets: { 12: "Kort", 22: "Zoals getekend", 28: "Lang" } } },
  readouts: { off: "Zijwaarts", y: "Zuiger" },
  closed: "Cilinder",
  how: [
    "De linker straalstang houdt de top van het schommelende stuk vast. De rechter houdt de onderkant vast. Elke stang zwaait langs een boog, dus zijn uiteinde beweegt naar zijn eigen kolom toe aan de boven- en onderkant van de slag.",
    "Het ene uiteinde van het schommelende stuk wordt naar links getrokken en het andere naar rechts, met dezelfde afstand. Het midden blijft zijwaarts op zijn plek. Daar hangt de zuigerstang, dus die gaat bijna recht omhoog en omlaag. Het stuk kantelt alleen.",
    "De lijn is maar bijna recht, en minder naarmate de stangen verder zwaaien. Kijk naar de aanwijzing Zijwaarts. Probeer Kort, dan Lang, en kijk naar de donkere baan. Kies Gesloten om de cilinder te zien zoals hij er van buiten uitziet."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De kruk is korter getekend dan in Brown's figuur, omdat de straalstangen zo'n lange slag niet kunnen volgen. De twee straalstangen zijn even lang gemaakt. De beugels, de vloer, de cilinder en alle afmetingen zijn verzonnen en het vliegwiel staat achter het frame. De andere slagen zijn toegevoegd ter vergelijking.",
  text: "Parallelbeweging voor een staande machine. A, A, zijn straalstangen die aan het ene uiteinde met het frame zijn verbonden en aan het andere met een trillend stuk bovenop de zuigerstang."
});
