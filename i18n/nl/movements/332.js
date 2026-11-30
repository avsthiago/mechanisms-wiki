M507.tr(332, {
  title: "Parallelbeweging met zijhefboom",
  lede: "In een machine met zijhefboom schommelt een lange hefboom laag naast de cilinder. Een zijstang verbindt het uiteinde met de bovenkant van de zuigerstang. Het uiteinde van de hefboom beweegt langs een boog, maar de zuigerstang moet rechtdoor bewegen. Een paar lichte stangen houden hem recht.",
  alt: "Een lange hefboom die links onderaan op een as schommelt. Een zijstang loopt van het uiteinde omhoog naar een kruiskop bovenop de zuigerstang, die uit een doorzichtige cilinder komt. Een staande stang staat op de hefboom, een korte staaf verbindt de top met de kruiskop en een straalstaaf houdt het midden vast aan een vaste pen rechts.",
  parts: {
    lever: { name: "Zijhefboom", note: "Een lange hefboom die laag op een as schommelt. Het verre uiteinde beweegt langs een boog." },
    side: { name: "Zijstang", note: "Verbindt het uiteinde van de hefboom met de kruiskop bovenaan de zuigerstang. Hij draagt de duw tussen de zuiger en de hefboom." },
    links: { name: "Parallelle schakels", note: "Een staande stang staat op de hefboom en een staaf verbindt de top met de kruiskop. Samen met de zijstang en de hefboom vormen ze een doos waarvan de overstaande zijden altijd evenwijdig blijven." },
    radius: { name: "Straalstaaf", note: "Draait om een vaste pen en houdt het midden van de staande stang vast, zodat dat punt de boog van de hefboom niet volgt." },
    rod: { name: "Zuigerstang", note: "Draagt bovenaan een dwarsstuk, de kruiskop genoemd. Kijk hoe zijn rode spoor recht blijft." }
  },
  controls: { swing: { label: "Zwaai van de hefboom", presets: { 6: "Kort", 12: "Gewoon", 18: "Lang" } } },
  readouts: { lever: "Hefboom", off: "Afwijking van de lijn", worst: "Grootste" },
  closed: "Cilinder",
  how: [
    "Kijk naar het uiteinde van de hefboom. Het beweegt langs een deel van een cirkel en zijn grijze spoor is krom. De kruiskop bovenop de zuigerstang hangt via de zijstang aan dat uiteinde, maar zijn rode spoor is een rechte lijn.",
    "De staande stang wordt aan zijn voet bewogen door de hefboom, waarvan de boog de ene kant op buigt. Dicht bij het midden wordt hij vastgehouden door de straalstaaf, waarvan de boog de andere kant op buigt. Een punt daartussen beweegt bijna recht. De doos van stangen kopieert de beweging van dat punt naar de kruiskop, maar dan groter.",
    "De aanwijzing Afwijking van de lijn laat zien hoe ver de stang zijwaarts afwijkt, in millimeters. Het blijft heel klein. Probeer een korte zwaai, dan een lange, en kijk hoe de grootste fout groeit. Kies Gesloten om de cilinder te zien zoals hij er van buiten uitziet."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown toont één hefboom en één stel stangen. Een echte machine heeft er twee, aan elke kant van de cilinder één. Het aslager, de paal voor de vaste pen, de standaard onder de cilinder en de vloer zijn toegevoegd. De cilinder is wat dieper gemaakt dan getekend zodat de zuiger ruimte heeft. De vaste pen is een klein stukje verplaatst ten opzichte van Brown's tekening, zodat de lijn zo recht mogelijk wordt. De hefboom wordt gelijkmatig heen en weer bewogen, zoals de kruk van de machine dat zou doen.",
  text: "Een parallelbeweging die wordt gebruikt voor de zuigerstang van zeemachines met zijhefboom. F, C is de straalstaaf en E de kruiskop waaraan de parallelstaaf, E, D, is bevestigd."
});
