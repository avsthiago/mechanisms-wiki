M507.tr(472, {
  title: "Persluchthamer van Grimshaw",
  lede: "Een kleine hamer die door samengeperste lucht wordt bewogen in plaats van door stoom. Een pomp vult het holle frame met lucht. Een schuifklep stuurt die lucht om de beurt boven of onder de zuiger van de hamer, dus de hamer stijgt en wordt omlaag gedreven.",
  alt: "Een gebogen ijzeren frame op een voet. Bovenlangs loopt een as met een wiel. Links bedient een stang van de as een luchtpomp. Rechts draagt een cilinder met bovenop een klepkast een hamer boven een aambeeld.",
  parts: {
    shaft: { name: "Aandrijfas", note: "Wordt gedraaid door een riem op het grote wiel. Een kruk aan het uiteinde bedient de pomp en een kleine excentrische schijf bij het andere uiteinde bedient de klep." },
    ham: { name: "Zuiger en hamer", note: "De zuiger schuift in de cilinder. De hamerkop zit aan het uiteinde van zijn stang." },
    valve: { name: "Schuifklep", note: "Een klein blok in de kast bovenop de cilinder. Kijk hoe het naar links en rechts schuift. Het bepaalt welke kant van de zuiger de lucht krijgt." },
    cyl: { name: "Cilinder en klepkast", note: "Vast aan het frame. Hij is aan de voorkant opengesneden, zodat je de zuiger en de lucht kunt zien." },
    pump: { name: "Luchtpomp", note: "Perst lucht in het holle frame, dat haar opslaat als een tank." },
    link: { name: "Klepstangen", note: "Voeren het op-en-neer wiebelen van de excentrische schijf om een hoek, zodat de klep opzij schuift." }
  },
  speed: { label: "Snelheid van de as", unit: " rpm" },
  controls: { ps: { label: "Lucht in het frame", presets: { "2": "Laag", "3": "Midden", "4": "Hoog" } } },
  readouts: { hi: "Lucht boven", lo: "Lucht onder", bl: "Laatste slag" },
  closed: "Cilinder en pomp",
  how: [
    "De pomp links perst lucht in het holle frame. Het frame houdt haar op een constante druk, als een tank. Bovenop de cilinder van de hamer schuift een kleine klep heen en weer terwijl de as draait.",
    "Als de klep de ene kant op schuift, gaat de lucht uit het frame onder de zuiger en tilt de hamer op. De lucht erboven ontsnapt door de korte pijp omhoog. Als hij terugschuift, gaat de lucht erbovenop en drijft de hamer omlaag, terwijl de lucht eronder ontsnapt. De hamer valt sneller dan door zijn eigen gewicht.",
    "Probeer weinig lucht, dan veel lucht. Met te weinig druk kan de hamer zichzelf amper optillen. Met meer stijgt hij snel op en komt hij veel harder neer. Kies Gesloten om de cilinder en de pomp te zien zoals ze van buiten eruitzien."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De cilinder en de pomp zijn aan de voorkant opengesneden. De klepstangen en het beugeltje dat hun beweging om een hoek voert, de asbeugels, de pijpen en alle maten zijn verzonnen. Het frame is getekend als een platte plaat achter de bewegende delen. De lucht uit het frame bereikt de klepkast rechtstreeks door de achterkant van de kast, en het aambeeld staat iets lager dan getekend, zodat de hamer ruimte heeft om te zwaaien. De beweging is berekend uit de lucht die aan elke kant op de zuiger duwt en het gewicht van de hamer, vertraagd. De blauwe stippen laten de lucht zien.",
  values: { " atm": " atm", " m/s": " m/s", "None yet": "Nog geen" },
  keep: ["atm"],
  text: "Grimshaw's persluchthamer. De kop van deze hamer zit vast aan een zuiger, A, die werkt in een cilinder, B, waarin lucht wordt toegelaten zoals stoom in een stoommachine, boven en onder de zuiger, door een schuifklep bovenop. De lucht komt uit een reservoir, C, in het frame, gevoed door een luchtpomp, D, aangedreven door een kruk op de draaiende aandrijfas, E."
});
