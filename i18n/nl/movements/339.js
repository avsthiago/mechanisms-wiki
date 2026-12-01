M507.tr(339, {
  title: "Parallelbeweging met een glijdend uiteinde",
  lede: "In een machine zonder balans duwt de zuigerstang een kruk erboven. Zijn top moet toch recht omhoog en omlaag gaan. Hier glijdt het ene uiteinde van een staaf in een rechte sleuf en een straalstaaf houdt het midden van de staaf vast. Het andere uiteinde van de staaf beweegt dan in een volmaakt rechte lijn.",
  alt: "Een gewelfd doorzichtig machineframe met een kruk bovenaan en een cilinder onderaan. Een gele staaf loopt van een groen blok dat in een sleuf links glijdt naar de rode zuigerstang rechts. Een oranje straalstaaf verbindt het midden van de gele staaf met een vaste pen op het frame. Een donkere lijn toont de rechte baan van de top van de zuigerstang.",
  parts: {
    crank: { name: "Kruk en drijfstang", note: "De kruk draait bovenaan het frame. De drijfstang verbindt hem met de top van de zuigerstang." },
    bar: { name: "Glijdende staaf", note: "Het ene uiteinde glijdt langs de sleuf, het andere uiteinde is vastgepend aan de top van de zuigerstang. De straalstaaf houdt zijn midden vast." },
    radius: { name: "Straalstaaf", note: "Zwaait om een vaste pen op het frame. Zijn lengte is gelijk aan de helft van de glijdende staaf." },
    slide: { name: "Glijblok", note: "Voert het uiteinde van de glijdende staaf langs de rechte sleuf links." },
    piston: { name: "Zuigerstang", note: "Gaat omlaag de cilinder in. Kijk naar de rode pen aan zijn top: de donkere lijn is zijn baan." }
  },
  controls: { k: { label: "Lengte van de straalstaaf", presets: { 96: "Korter", 100: "Zoals getekend", 104: "Langer" } } },
  readouts: { off: "Afwijking van de lijn", y: "Zuiger" },
  closed: "Cilinder",
  how: [
    "Het glijblok houdt het ene uiteinde van de gele staaf op een rechte lijn dwars door het beeld. De straalstaaf is vastgepend aan het midden van de gele staaf. Hij is precies half zo lang als de gele staaf en zijn vaste pen ligt op de lijn van de sleuf.",
    "Dus de vaste pen, het glijdende uiteinde en het zuigeruiteinde liggen allemaal even ver van de middelste pen. Ze liggen op een cirkel eromheen. De sleuf gaat door de vaste pen, dus het zuigeruiteinde moet op de staande lijn door die pen blijven. Het is niet bijna recht, maar echt recht.",
    "Kijk naar de aanwijzing Afwijking van de lijn. Zoals getekend blijft die op nul. Probeer Korter of Langer. Nu loopt de rode pen aan één kant van de vaste pen, op een lijn die niet meer helemaal recht is. De zuigerstang moet scheef gaan staan om hem te volgen. Kies Gesloten om de cilinder te zien zoals hij er van buiten uitziet."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Het frame is plat en doorzichtig getekend. De kruk, de cilinder en alle afmetingen zijn verzonnen om bij de tekening te passen. De vaste pen zit een klein stukje boven het hoogste punt van de slag, zodat de onderdelen er nooit op elkaar komen. De andere lengtes van de straalstaaf zijn toegevoegd ter vergelijking.",
  text: "Parallelbeweging voor machines met directe werking. Hierbij is het uiteinde van de staaf, B, C, verbonden met de zuigerstang en glijdt het uiteinde, B, in een vaste sleuf, D. De straalstaaf, F, A, is bij F verbonden met een vast draaipunt en bij A, halverwege de uiteinden van B, C."
});
