M507.tr(76, {
  title: "Omwentelingenteller met tikker",
  lede: "Een pen op een groot wiel geeft een hefboom één keer per omwenteling een tik. De hefboom tilt een scharnierende vinger op, die een getand wiel één tand verder brengt. Zo telt het getande wiel de omwentelingen van het grote wiel.",
  alt: "Links een getand wiel. Rechts ervan draait een horizontale hefboom op een vaste pen, met een scharnierende vinger op zijn linkereind onder de tanden. Erachter draagt een deel van een groot wiel een pen die op het rechtereind van de hefboom neerkomt. Een tweede vinger linksboven rust in de tanden.",
  parts: {
    big: { name: "Groot wiel", note: "Het wiel waarvan de omwentelingen worden geteld. De pen op zijn voorkant tikt de hefboom één keer per omwenteling." },
    wheel: { name: "Palrad", note: "Een wiel met schuine tanden, een palrad genoemd. Het gaat één tand verder bij elke omwenteling van het grote wiel. Kijk naar de rode tand." },
    finger: { name: "Scharnierende pal", note: "Een vinger, een pal genoemd, scharnierend aan het eind van de hefboom. Omhoog tilt hij een tand op. Omlaag klapt hij terug en glijdt hij over de tanden." },
    lever: { name: "Hefboom", note: "Draait op een vaste pen, een tikker genoemd. De pen duwt zijn rechtereind omlaag, dus zijn linkereind gaat omhoog." },
    click: { name: "Keerpal", note: "Een vinger op een vaste pen, een keerpal genoemd. Hij laat het telwiel vooruit draaien en houdt het tegen als het terug wil glippen." }
  },
  controls: { studs: { label: "Pennen op het grote wiel", options: { "1": "1 pen", "2": "2 pennen" } } },
  speed: { label: "Groot wiel", unit: " tpm" },
  readouts: { turns: "Groot wiel", teeth: "Palrad" },
  how: [
    "Het grote wiel draait langzaam. Eén keer per omwenteling komt zijn pen op het rechtereind van de hefboom neer en duwt dat omlaag. De hefboom draait op zijn pen, dus zijn linkereind gaat omhoog.",
    "De vinger die aan het linkereind scharniert, haakt onder een tand en tilt die op, zodat het telwiel een beetje draait. Dan glijdt de pen van het eind van de hefboom af. Het zwaardere linkereind valt door zijn eigen gewicht terug. Onderweg omlaag klapt de vinger terug over de volgende tand en valt eronder. De keerpal houdt het telwiel ondertussen stil.",
    "Tel de omwentelingen van het grote wiel en de tanden van het telwiel. Ze blijven gelijk. Probeer 2 pennen. Nu gaat het wiel twee tanden verder bij elke omwenteling."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De hefboom is getekend als één rechte balk in plaats van Brown's gevormde, en het grote wiel is heel getoond maar kleiner. De platen, de paal, de stoppen onder de hefboom, de afmetingen en het aantal tanden zijn verzonnen. De hefboom valt vrij zonder te stuiteren.",
  values: { " turn": " omwenteling", " turns": " omwentelingen", " tooth": " tand", " teeth": " tanden" },
  text: "Is een ander hulpmiddel voor het registreren of tellen van omwentelingen. Een tikker, B, gedragen op het vaste draaipunt, C, wordt bij elke omwenteling van het grote wiel (gedeeltelijk afgebeeld) geraakt door een pen, D, die aan dat wiel vastzit. Hierdoor wordt het eind van de tikker naast het palrad, A, opgetild en draait het wiel de afstand van één tand. De tikker keert door zijn eigen gewicht terug naar zijn oorspronkelijke stand nadat de pen D voorbij is, waarbij het uiteinde scharniert zodat het over de tanden van het palrad kan gaan."
});
