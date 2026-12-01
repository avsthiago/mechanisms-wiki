M507.tr(240, {
  title: "Stops voor een palrad",
  lede: "Een wiel met zaagvormige tanden, een palrad, kan door stops van veel vormen worden vastgehouden. Hier zijn er drie. Elk laat het wiel een kant op draaien en vangt het meteen op als het terug wil.",
  alt: "Een palrad met veel zaagtanden draait op een as in een rechtopstaande plaat. Een rechte staaf die rechts scharniert rust op de bovenste tanden. Een gebogen haak die laag links scharniert reikt omhoog en over de tanden aan de linkerkant. Onder het wiel wordt een korte stop, in het midden scharnierend, door een gebogen strip veerstaal omhoog in de tanden geduwd. Een krukhandgreep aan de voorkant draait het wiel.",
  parts: {
    wheel: { name: "Palrad", note: "Elke tand heeft aan de ene kant een zachte helling en aan de andere kant een steile kant. De donkere kruk aan de voorkant vervangt een hand." },
    bar: { name: "Rechte staaf", note: "Ligt op de bovenkant van het wiel en valt door zijn eigen gewicht in elke opening. Hij wordt rood terwijl hij vasthoudt." },
    hook: { name: "Gebogen haak", note: "Staat naast het wiel op en leunt over de tanden. Zijn klauw vangt een steile kant. Hij wordt rood terwijl hij vasthoudt." },
    sprung: { name: "Stop met veer", note: "Zit onder het wiel, waar zijn gewicht hem weg zou trekken. Een veer duwt hem in plaats daarvan omhoog in de tanden. Hij wordt rood terwijl hij vasthoudt." },
    spring: { name: "Veer", note: "Een gebogen strip veerkrachtig staal, aan een kant vastgeklemd. Zijn andere uiteinde drukt omhoog tegen de staart van de stop met veer." }
  },
  controls: { use: { label: "Stops die op het wiel rusten", options: { all: "Alle drie", bar: "Staaf", hook: "Haak", sprung: "Met veer" } } },
  readouts: { hand: "Hand probeert", gear: "Wiel draait" },
  how: [
    "De kruk draait het wiel tegen de klok in. De zachte hellingen glijden onder elke stop en tillen hem op, en hij valt met een klik in de volgende opening. Dan probeert de hand het wiel terug te draaien, met de klok mee. Een steile kant loopt tegen een stop en het wiel stopt. De aanduidingen tonen een minteken voor met de klok mee.",
    "De drie stops worden op verschillende manieren tegen de tanden gehouden. De staaf bovenop valt door zijn eigen gewicht. De haak staat naast het wiel en leunt erop. De stop eronder zou wegvallen, dus een veer duwt hem omhoog. De staaf wordt naar zijn scharnier teruggeduwd als hij vasthoudt. De haak wordt juist van zijn scharnier weggetrokken.",
    "Elk heeft zijn scharnier op de juiste plek nodig. De kracht van de steile kant moet naar het scharnier wijzen of de stop dieper drukken, nooit hem eruit tillen. Probeer elke stop alleen en kijk hoe hij rood wordt als hij het wiel vangt."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De rechtopstaande plaat, de scharnierpennen, de klem voor de veer, de kruk en het aantal tanden zijn verzonnen. Een stop die is uitgezet, wordt gewoon weggehaald. In de tekening lijkt de klem van de veer op een tweede hefboom. Hier zit hij vast.",
  text: "Stelt verscheidene soorten stops voor een palrad voor."
});
