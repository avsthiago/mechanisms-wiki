M507.tr(336, {
  title: "Parallelbeweging voor zeemachines met wentelas",
  lede: "In een machine met zijhefboom schommelt een lange hefboom laag, en een zijstang verbindt het uiteinde met de bovenkant van de zuigerstang. Het uiteinde van de hefboom beweegt langs een boog, maar de zuigerstang moet recht bewegen. Hier hangen de stangen die hem recht houden aan korte armen op een schommelende as boven de cilinder.",
  alt: "Een lange hefboom die links onderaan op een as schommelt. Een zijstang loopt van het uiteinde omhoog naar de kruiskop bovenop de zuigerstang, die uit een doorzichtige cilinder komt. Een staande stang staat op de hefboom. De top wordt vastgehouden door een korte arm op een as in een vast lager en een schuine stang verbindt hem met de kruiskop.",
  parts: {
    lever: { name: "Zijhefboom", note: "Een lange hefboom die laag op een as schommelt. Het verre uiteinde beweegt langs een boog." },
    side: { name: "Zijstang", note: "Verbindt het uiteinde van de hefboom met de kruiskop bovenaan de zuigerstang. Hij draagt de duw tussen de zuiger en de hefboom." },
    links: { name: "Parallelle stangen", note: "Een staande stang staat op de hefboom en een schuine stang verbindt de top met de kruiskop. Samen met de zijstang en de hefboom vormen ze een doos waarvan de overstaande zijden evenwijdig blijven." },
    radius: { name: "Wentelas en arm", note: "Een korte arm vast op een as die schommelt in een vast lager. Hij houdt de top van de staande stang vast op een korte boog van zichzelf." },
    rod: { name: "Zuigerstang", note: "Draagt bovenaan een dwarsstuk, de kruiskop genoemd. Kijk hoe zijn rode spoor recht blijft." }
  },
  controls: { swing: { label: "Zwaai van de hefboom", presets: { 4: "Kort", 10: "Gewoon", 13: "Lang" } } },
  readouts: { lever: "Hefboom", off: "Afwijking van de lijn", worst: "Grootste" },
  closed: "Cilinder",
  how: [
    "Kijk naar het uiteinde van de hefboom. Het beweegt langs een deel van een cirkel en zijn grijze spoor is krom. De kruiskop op de zuigerstang hangt via de zijstang aan dat uiteinde, maar zijn rode spoor is een rechte lijn.",
    "De staande stang wordt aan zijn voet bewogen door de hefboom, waarvan de boog de ene kant op buigt. Zijn top wordt vastgehouden door de korte arm, waarvan de boog de andere kant op buigt. Een punt laag op de staande stang beweegt bijna recht. De doos van stangen kopieert de beweging van dat punt naar de kruiskop, maar dan groter.",
    "De aanwijzing Afwijking van de lijn laat zien hoe ver de stang zijwaarts afwijkt, in millimeters. Een korte arm maakt een scherpe boog, dus de fout groeit snel bij een lange zwaai. Probeer een korte zwaai, dan een lange, en vergelijk de grootste fout. Kies Gesloten om de cilinder en de schuifkast te zien zoals ze er van buiten uitzien."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown toont één hefboom en één stel stangen. Een echte machine heeft er twee, aan elke kant van de cilinder één, met de armen aan de twee uiteinden van dezelfde wentelas. Het zware frame linksboven in de tekening is weggelaten. De pilaar voor de wentelas staat op de schuifkast naast de cilinder. Het aslager, de standaard onder de cilinder en de vloer zijn toegevoegd. De wentelas is een klein stukje rechts van Brown's tekening geplaatst, waardoor de arm iets langer wordt en de lijn rechter uitkomt. De tekening toont de hefboom op het laagste punt van zijn zwaai. Hij wordt gelijkmatig heen en weer bewogen, zoals de kruk van de machine dat zou doen.",
  text: "Een opstelling van parallelbeweging voor zeemachines met zijhefboom. De parallelstangen die verbonden zijn met de zijstangen van de balansen of zijhefbomen zijn ook verbonden met korte straalarmen op een wentelas die in vaste lagers draait."
});
