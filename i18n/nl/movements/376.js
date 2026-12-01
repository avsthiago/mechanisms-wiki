M507.tr(376, {
  title: "Paardenkracht met een trapwiel",
  lede: "Een paard loopt binnenin een groot wiel, als een hamster in zijn rad, maar het komt nergens. Zijn gewicht draait het wiel, en het wiel draait een as die een machine kan aandrijven.",
  alt: "Een groot houten wiel van voren gezien, met een rooster van dwarsbalken. Binnenin loopt een paard links de vloer op terwijl het wiel onder zijn voeten draait. Een as loopt van het midden van het wiel naar een tandwiel erachter.",
  parts: {
    horse: { name: "Paard", note: "Het loopt de vloer op aan een kant van het wiel. Zijn gewicht draait het wiel." },
    wheel: { name: "Trapwiel", note: "Een trommel met een houten vloer binnenin. De rode streep op de vloer laat zien hoe snel het rondgaat." },
    shaft: { name: "As", note: "Draait mee met het wiel. Het tandwiel op het eind kan een pomp, een molen of een zaag aandrijven." }
  },
  controls: { pos: { label: "Waar het paard staat", presets: { "15": "Laag", "40": "Halverwege omhoog", "60": "Hoog" } } },
  speed: { label: "Snelheid van het wiel" },
  readouts: { w: "Wiel", v: "Tempo van het paard", t: "Draaikracht" },
  how: [
    "Het paard loopt de schuine vloer op aan de linkerkant van het wiel. Elke stap duwt de vloer naar achteren en omlaag, dus het wiel draait en het paard blijft ongeveer op dezelfde plek. Kijk hoe de rode streep op de vloer rondgaat.",
    "De draaikracht komt van het gewicht van het paard. Helemaal onderaan het wiel duwt het gewicht recht omlaag en draait niets. Hoe hoger langs de zijkant het paard staat, hoe meer het gewicht zijwaarts trekt, en hoe harder het wiel draait. Het wiel draait zo snel als het paard loopt.",
    "Zet het paard laag, dan halverwege omhoog, dan hoog, en kijk hoe de draaikracht verandert. Verhoog dan de snelheid van het wiel en zie hoe de benen van het paard bijblijven."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. Brown toont alleen het wiel, zijn balken en het paard. De vloerplanken, de bouten in de rand, de as, zijn twee lagers, het tandwiel en de basis zijn verzonnen. Het paard is een eenvoudige blokkerige vorm, en zijn grootte, gewicht en looptempo zijn ook verzonnen. Het paard blijft altijd op de plek die je kiest en loopt gelijkmatig.",
  values: {},
  text: "Paardenkracht met een trapwiel, gedraaid door het gewicht van een dier dat probeert langs een kant van de binnenkant omhoog te lopen; is door paarden gebruikt om de scheprades van veerboten en voor andere doeleinden aan te drijven. De draaihond werd in de oudheid ook in zo'n wiel gebruikt om vlees te draaien terwijl het aan een spit braadde."
});
