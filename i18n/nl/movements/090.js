M507.tr(90, {
  title: "Excentriek met een juk",
  lede: "Een ronde schijf zit vast op een as, maar niet in het midden. Dit heet een excentriek. Hij draait in een lang, plat frame, een juk genoemd, en duwt dat heen en weer. De stangen op het juk schuiven in rechte geleiders en kantelen nooit.",
  alt: "Een ronde schijf op een as, uit het midden geplaatst, in een hoog ovaal frame. Aan elke kant van het frame steekt een rechte stang uit die door een vaste geleider schuift.",
  parts: {
    disc: { name: "Excentrische schijf", note: "Een ronde schijf, vast op de as maar buiten zijn midden. De rode pen markeert het midden van de schijf. Kijk hoe hij om de as cirkelt." },
    yoke: { name: "Juk", note: "Een hoog frame waarvan de rechte binnenkanten de schijf net raken. De schijf kan erin op en neer schuiven, maar hij duwt het juk naar links en rechts." },
    rods: { name: "Stangen", note: "Aan elke kant vast aan het juk. Ze schuiven door vaste geleiders, dus ze bewegen in een rechte lijn." }
  },
  controls: { e: { label: "Uitwijking van de schijf", options: { "14": "Klein", "28": "Zoals getekend", "38": "Groot" } } },
  readouts: { x: "Slag van de stang" },
  how: [
    "De as draait, en de schijf draait mee. De schijf zit niet in het midden van de as, dus zijn middelpunt zwaait rond in een kleine cirkel. Kijk naar de rode pen.",
    "De binnenkanten van het juk zijn recht en rechtop. Als het middelpunt van de schijf omhoog of omlaag gaat, schuift de schijf er gewoon langs. Als het naar links of rechts gaat, duwt het het juk mee. Het juk en zijn stangen gaan dus alleen naar links en rechts, en de stangen kantelen nooit.",
    "De stangen gaan twee keer zo ver heen en weer als het middelpunt van de schijf van de as af zit. Probeer Klein, dan Groot, en kijk hoe de slag verandert."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De geleiders voor de stangen, het lager achter de as, de voet en de afmetingen zijn verzonnen. Het juk is hoog genoeg gemaakt voor de grootste uitwijking. De andere uitwijkingen zijn ter vergelijking toegevoegd.",
  values: {},
  text: "Een wijziging van het bovenstaande; een langgerekt juk is in de plaats gesteld van de cirkelvormige ring, om elke trillende beweging van de stang, die in vaste geleiders werkt, overbodig te maken."
});
