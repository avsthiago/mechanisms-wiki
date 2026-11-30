M507.tr(464, {
  title: "Fontein van Hero",
  lede: "Water dat in het bovenste vat wordt gegoten, stroomt door een pijp naar het onderste vat. Het perst daar de lucht samen en de samengeperste lucht duwt water uit het middelste vat. Het water schiet als een straal door een buis omhoog.",
  alt: "Een opengesneden fontein. Een breed bovenvat staat op een ronde middelste kom en een lange voet. Een hoge pijp rechts verbindt het bovenvat met de voet. Een dunne pijp links verbindt de voet met de kom. Een straalbuis uit de kom stijgt door het bovenvat op en spuit water.",
  parts: {
    upper: { name: "Bovenvat", note: "De open tank waar je water in giet. De straal valt erin terug." },
    middle: { name: "Middelste kom", note: "Gesloten, en aan het begin vol water. De samengeperste lucht duwt zijn water door de straalbuis omhoog." },
    lower: { name: "Onderste vat", note: "Gesloten. Water van bovenaf vult het van onderen en perst de lucht erboven samen." },
    pipes: { name: "Pijpen", note: "De brede pijp rechts voert water omlaag. De dunne pijp links voert alleen lucht. De hoge pijp in het midden is de straalbuis." }
  },
  controls: { jet: { label: "Straalbuis", options: { short: "Kort", tall: "Hoog" } } },
  speed: { label: "Gieten", unit: " bekers/min" },
  closed: "Vaten",
  readouts: { p: "Luchtdruk", j: "Hoogte van de straal", m: "Middelste kom" },
  how: [
    "Water dat in het bovenvat wordt gegoten, stroomt door de brede pijp naar het onderste vat. Het water stijgt daar en perst de lucht erboven samen. Die lucht kan niet ontsnappen. Ze gaat door de dunne pijp naar de middelste kom.",
    "De samengeperste lucht drukt op het water in de middelste kom. De enige uitweg is omhoog door de straalbuis, dus het water schiet boven het bovenvat uit. Het valt er weer in en stroomt opnieuw omlaag. De straal kan maar ongeveer zo hoog stijgen als het waterpeil boven het onderste vat.",
    "Probeer de Korte straalbuis, dan de Hoge. Een hoge buis heeft meer druk nodig, dus de straal begint later en is korter. Kies Gesloten om de fontein te zien zoals hij van buiten eruitziet."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening, die een doorsnede is. De maten, het gieten en de manier waarop de lucht samengeperst wordt zijn vereenvoudigd en verzonnen, met de druk berekend uit hoeveel ruimte de lucht heeft. Als de middelste kom leeg is, vult het model hem weer en begint opnieuw.",
  values: { " bar": " bar", " cm": " cm", " %": " %" },
  keep: ["bar"],
  text: "Fontein van Hero. Water dat in het bovenste vat wordt gegoten, daalt door de buis rechts naar het onderste; het middelste vat is ook gevuld en er wordt meer water in het bovenste gegoten; de opgesloten lucht in de holten boven het water in het onderste en middelste vat en in de verbindingsbuis links wordt samengeperst en drijft door haar veerkracht een straal door de middelste buis omhoog."
});
