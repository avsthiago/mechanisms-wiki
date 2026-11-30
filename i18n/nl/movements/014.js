M507.tr(14, {
  title: "Takel met katrolblokken",
  lede: "Een touw loopt heen en weer tussen twee sets katrollen. Zo til je een zwaar gewicht met een kleine trek. Daarvoor moet je wel veel meer touw ophalen.",
  alt: "Twee katrolblokken, een aan een balk gehangen en een met een gewicht, verbonden door een touw dat heen en weer loopt en omlaag naar een kleine lier op de grond.",
  parts: {
    upper: { name: "Bovenste blok", note: "Hangt aan de balk en beweegt niet." },
    lower: { name: "Onderste blok", note: "Draagt het gewicht en gaat ermee omhoog." },
    sheaves: { name: "Katrollen", note: "Wielen waar het touw overheen loopt. De katrollen het dichtst bij de lier draaien het snelst." },
    rope: { name: "Touw", note: "Eén lang touw. Het ene uiteinde zit vast aan het bovenste blok en de lier trekt aan het andere. Kijk naar het rode merkteken om te zien hoe ver het beweegt." },
    weight: { name: "Gewicht", note: "100 kg, gedeeld door alle touwen die het onderste blok omhooghouden." },
    winch: { name: "Lier", note: "Haalt het touw op. Ze doet het werk van een persoon die trekt." }
  },
  controls: { n: { label: "Katrollen in elk blok" } },
  readouts: { f: "Benodigde trek", r: "Touw getrokken", l: "Gewicht omhoog" },
  how: [
    "Tel de touwen tussen de twee blokken. Elke katrol in het onderste blok heeft aan elke kant een touw dat omhoog gaat. Dus 4 katrollen geven 8 touwen, en alle 8 houden samen het gewicht omhoog.",
    "Het is eigenlijk één lang touw, dus elk deel trekt even hard. Als 8 delen 100 kg delen, draagt elk deel 12,5 kg. De lier hoeft maar één deel vast te houden. Dat is Brown's regel: deel het gewicht door twee keer het aantal katrollen in het onderste blok.",
    "Er is een addertje. Om het gewicht 1 cm op te tillen, moeten alle 8 delen 1 cm korter worden, dus er moet 8 cm touw worden opgehaald. Minder kracht, meer touw. Probeer 1 katrol, dan 4, en vergelijk."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown toont het uiteinde van het touw los hangend; de lier is toegevoegd zodat het ergens heen kan. Echte katrollen schuren en echt touw is zwaar, dus een echte takel vraagt iets meer trekkracht dan hier getoond.",
  values: { " kg of 100": " kg van 100" },
  text: "Katrolblokken en takel. De kracht die met dit hulpmiddel wordt verkregen, wordt als volgt berekend: deel het gewicht door tweemaal het aantal katrollen in het onderste blok; het quotiënt is de kracht die nodig is om het gewicht in evenwicht te houden."
});
