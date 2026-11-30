M507.tr(51, {
  title: "Kruiskoppeling",
  lede: "Een kruiskoppeling laat de ene as een andere aandrijven die er onder een hoek op aansluit. Elke as eindigt in een vork van zware platte band, open aan de verre kant. Een kruis dat tussen de twee vorken is vastgepend verbindt ze, zodat de draaiing om de bocht gaat.",
  alt: "Twee assen lopen schuin naar beneden naar links en rechts, als een laag dak. Elk verbreedt tot een vork van brede platte band die rond buigt als een ovaal maar open blijft aan het verre uiteinde. De twee vorken reiken langs elkaar, en een zwaar plat kruis met vier brede uiteinden zit ertussen vastgepend aan de uiteinden van de vorken. Elke as eindigt in een klein lager op een paal en draagt een rode wijzer.",
  parts: {
    drive: { name: "Aandrijfas", note: "Draait met een vaste snelheid. Zijn vork zit met pennen aan twee uiteinden van het kruis. Kijk naar zijn rode wijzer." },
    driven: { name: "Aangedreven as", note: "Zijn vork zit met pennen aan de andere twee uiteinden van het kruis. Kijk hoe zijn rode wijzer voorloopt en terugvalt als de koppeling geknikt is." },
    cross: { name: "Kruis", note: "Een plat stuk met vier armen, smal in het midden en breed aan de uiteinden. Twee uiteinden zitten met pennen in elke vork, zodat de vorken tegen elkaar kunnen kantelen en toch samen draaien." }
  },
  controls: { bend: { label: "Knik tussen de assen", presets: { 0: "Recht", 20: "Een beetje geknikt", 40: "Zoals getekend" } } },
  readouts: { in: "Aandrijving", out: "Aangedreven" },
  how: [
    "De linker as draait, en zijn vork voert twee uiteinden van het kruis met zich mee. De andere twee uiteinden zitten met pennen in de vork van de rechter as, dus die as moet ook draaien. Elke vork kan wippen op zijn eigen paar pennen. De open kant van elke vork laat ruimte voor de andere vork om voorbij te zwaaien. Daardoor kunnen de twee assen onder een hoek samenkomen.",
    "Als de assen op één rechte lijn liggen, draaien ze even snel. Als ze geknikt zijn, maakt de aangedreven as nog steeds één omwenteling per omwenteling van de aandrijfas, maar niet gelijkmatig. Twee keer per omwenteling loopt hij sneller dan de aandrijfas, en twee keer langzamer. Het kruis moet wiebelen terwijl het rondgaat, en de wiebel duwt de aangedreven as vooruit en laat hem dan terugvallen.",
    "Probeer Recht, dan Een beetje geknikt, dan Zoals getekend. Kijk naar de aanduiding Aangedreven en de twee rode wijzers. Hoe meer de koppeling geknikt is, hoe meer de snelheid schommelt."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown toont alleen de twee asuiteinden, hun vorken en het kruis. De lagers, palen en voet, de rode wijzers en alle maten zijn verzonnen. De knikschuif is toegevoegd om te laten zien wat de hoek verandert.",
  values: {},
  text: "Twee soorten kruiskoppelingen."
});
