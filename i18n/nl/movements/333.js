M507.tr(333, {
  title: "Bijzondere parallelbeweging",
  lede: "Een balk rust op twee zwaaiende steunen in plaats van op een vaste pen. Als hij schommelt, glijdt zijn verre uiteinde langs een bijna rechte lijn. Dat uiteinde kan een zuigerstang aandrijven zonder andere geleiding.",
  alt: "Een lange schuine balk. Een schakel vanaf een vaste pen links houdt hem in het midden vast en een korte schommelende paal rechts houdt zijn onderste uiteinde vast. Een zuigerstang hangt aan het bovenste uiteinde van de balk in een schuine doorzichtige cilinder. Eronder hangt een stang vanaf het midden van de balk aan een hefboom die om dezelfde pen zwaait als de paal.",
  parts: {
    beam: { name: "Balk", note: "Hij heeft geen eigen vaste pen. Hij hangt tussen de straalschakel en de schommelende paal, dus beide uiteinden bewegen." },
    radius: { name: "Straalschakel", note: "Draait om een vaste pen links en voert het midden van de balk langs een boog." },
    post: { name: "Schommelende paal", note: "Een korte paal op een vaste pen. De top houdt het onderste uiteinde van de balk vast en laat het bijna recht zijwaarts glijden." },
    drive: { name: "Onderste hefboom en stang", note: "Een stang van het midden van de balk naar een hefboom op de pen van de paal. Ze volgen de balk en kunnen zijn zwaai doorgeven aan een pomp of kruk." },
    rod: { name: "Zuigerstang", note: "Hangt aan het bovenste uiteinde van de balk. Kijk hoe zijn rode spoor recht blijft." }
  },
  controls: { swing: { label: "Zwaai van de schakel", presets: { 6: "Kort", 15: "Gewoon", 18: "Lang" } } },
  readouts: { beam: "Balk", off: "Afwijking van de lijn", worst: "Grootste" },
  closed: "Cilinder",
  how: [
    "Kijk naar het bovenste uiteinde van de balk. Zijn rode spoor is een rechte schuine lijn, hoewel geen geleider hem vasthoudt. Het onderste uiteinde van de balk glijdt bijna recht zijwaarts boven op de schommelende paal.",
    "Het midden van de balk ligt ongeveer even ver van de vaste pen als van elk uiteinde van de balk. Dus de twee uiteinden en de vaste pen blijven dicht bij één cirkel om het midden. Als het ene uiteinde langs een lijn door die cirkel glijdt, moet het andere uiteinde langs de lijn die er haaks op staat, door de vaste pen. De top van de paal beweegt langs een boog, niet langs een lijn, dus de baan is maar bijna recht.",
    "De aanwijzing Afwijking van de lijn laat zien hoe ver de stang van zijn lijn afwijkt, in millimeters. Probeer een korte zwaai, dan een lange, en vergelijk de grootste fout. Kies Gesloten om de cilinder te zien zoals hij er van buiten uitziet."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown zegt alleen dat het in bijzondere gevallen wordt gebruikt en niet wat het aandrijft of wat de onderste stang en hefboom doen. Hier wordt de straalschakel gelijkmatig heen en weer bewogen en volgen de onderste stang en hefboom gewoon mee. Het kleine knopje halverwege die stang is getekend als een kraag. De pen van de schommelende paal is een beetje verplaatst en het bovenste uiteinde van de balk is wat langer gemaakt, zodat de lijn zo recht mogelijk wordt. De cilinder, de vloer en de lagers voor de vaste pennen zijn toegevoegd. De tekening toont de balk op het hoogste punt van zijn zwaai.",
  text: "Een parallelbeweging die alleen in bijzondere gevallen wordt gebruikt."
});
