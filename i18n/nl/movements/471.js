M507.tr(471, {
  title: "Luchthamer van Hotchkiss",
  lede: "Een kruk beweegt een cilinder op en neer. De hamer hangt aan een zuiger erin, vastgehouden door niets anders dan opgesloten lucht. De lucht werkt als een veer, dus de hamer wordt harder omlaag geslingerd dan de kruk alleen hem kan duwen.",
  alt: "Een hoog smal frame met een afgeronde bovenkant. Binnenin schuift een korte cilinder op en neer tussen de zijkanten, bewogen door een stang van een kruk erachter. Een stang van een zuiger in de cilinder draagt een hamerkop omlaag boven een aambeeld op de voet.",
  parts: {
    crank: { name: "Kruk en as", note: "Wordt door de machine gedraaid. Hij drijft al het andere aan." },
    cyl: { name: "Cilinder", note: "Schuift op en neer tussen de zijkanten van het frame. Hij is aan de voorkant opengesneden, zodat je de zuiger en de lucht kunt zien." },
    ham: { name: "Zuiger en hamer", note: "Niets bindt hem aan de cilinder. Hij wordt alleen vastgehouden door de lucht boven en onder de zuiger. De hamerkop zit aan het uiteinde van zijn stang." },
    rod: { name: "Drijfstang", note: "Verbindt de kruk met de achterkant van de cilinder." },
    pin: { name: "Krukpen", note: "Kijk hoe hij rondgaat. Hij bepaalt waar de cilinder is, maar niet waar de hamer is." }
  },
  speed: { label: "Kruksnelheid", unit: " rpm" },
  readouts: { lo: "Lucht onder", hi: "Lucht boven", bl: "Laatste slag" },
  closed: "Cilinder",
  how: [
    "De kruk tilt en laat de cilinder zakken. De hamer zit er niet aan vast. Een klein gat midden in de cilinderwand laat lucht binnen en de zuiger sluit het af als hij erlangs schuift.",
    "Als de cilinder omhoog gaat, wordt de lucht onder de zuiger samengeperst en tilt die de hamer op als een veer. Als de cilinder snel omlaag komt, blijft de hamer achter, dus de lucht boven de zuiger wordt hard samengeperst. Net nadat de kruk het laagste punt voorbij is, veert die lucht terug en slingert de hamer op het aambeeld.",
    "Probeer een langzame kruk: de hamer rijdt gewoon mee en komt zacht neer. Probeer dan een snelle en kijk naar de lucht boven de zuiger en de snelheid van de slag. Kies Gesloten om de cilinder te zien zoals hij van buiten eruitziet."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De cilinder is aan de voorkant opengesneden. Het lager achter voor de krukas, de voet, het aambeeld en alle maten zijn verzonnen. De beweging is berekend uit het gewicht van de hamer en de duw van de lucht aan elke kant van de zuiger, samengeperst zoals in een pomp. Hij is vertraagd en de luchtveer is ingesteld op de lage snelheid. De blauwe stippen laten de lucht zien: dichter waar ze is samengeperst.",
  values: { " atm": " atm", " m/s": " m/s", "None yet": "Nog geen" },
  keep: ["atm"],
  text: "Hotchkiss' atmosferische hamer; ontleent de kracht van zijn slag aan samengeperste lucht. De hamerkop, C, zit vast aan een zuiger in een cilinder, B, die door een stang, D, met een kruk, A, op de draaiende aandrijfas is verbonden. Terwijl de cilinder stijgt, wordt de lucht die door gat e binnenkomt onder de zuiger samengeperst en tilt de hamer op. Terwijl de cilinder daalt, wordt de lucht die door gat e binnenkomt erboven samengeperst en opgeslagen om de slag te leveren door haar onmiddellijke uitzetting nadat de kruk en de drijfstang het onderste dode punt zijn gepasseerd."
});
