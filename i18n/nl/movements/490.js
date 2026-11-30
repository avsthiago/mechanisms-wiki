M507.tr(490, {
  title: "Roerinstallatie van een schip",
  lede: "Een stuurwiel draait een trommel waar een touw omheen is gewonden. Het touw loopt om twee geleidekatrollen naar het uiteinde van een lange hefboom op het roer. Als je het wiel draait, zwaait de hefboom, en het roer mee.",
  alt: "Plattegrond van de roerinstallatie van een schip. Een stuurwiel, van de zijkant gezien, zit op een as met een touwtrommel. Het touw loopt omhoog en omlaag naar twee geleidekatrollen en dan naar het uiteinde van een lange hefboom, de helmstok, die naar de roerkop rechts wijst.",
  parts: {
    wheel: { name: "Stuurwiel en as", note: "De roerganger draait hieraan. De as draagt de trommel. Kijk naar het rode handvat." },
    barrel: { name: "Trommel", note: "Het touw is erom gewonden. Naar de ene kant draaien windt het ene uiteinde op en laat het andere af." },
    rope: { name: "Touw", note: "Eén touw met beide uiteinden aan de helmstok vastgebonden. De rode merktekens erop laten zien welke kant het op beweegt." },
    pulleys: { name: "Geleidekatrollen", note: "Twee wielen die het touw om de hoek leiden, zodat het de helmstok opzij kan trekken." },
    tiller: { name: "Helmstok", note: "Een lange hefboom die vast zit aan de bovenkant van het roer. Als het touw aan zijn uiteinde trekt, draait het roer." }
  },
  controls: { k: { label: "Trommel", options: { "0.6": "Dun", "1": "Middel", "1.3": "Dik" } } },
  readouts: { w: "Wiel", r: "Roer" },
  how: [
    "Het wiel draait de trommel. Het ene uiteinde van het touw windt op de trommel en het andere wordt eraf afgewonden. Het touw loopt van de trommel om een geleidekatrol naar het uiteinde van de helmstok. Het andere uiteinde gaat om de andere katrol naar dezelfde plek.",
    "Dus als het ene stuk touw wordt binnengehaald, wordt het andere evenveel gevierd. Het binnengehaalde uiteinde sleept de helmstok naar zijn katrol toe, en het roer draait. Draai het wiel terug en de helmstok zwaait terug.",
    "Een dikke trommel haalt bij elke omwenteling meer touw binnen, dus het roer zwaait verder. Probeer Dun, dan Dik, en kijk naar de helmstok."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening, die een plattegrond is, dus het model ligt plat en wordt van boven gezien. Brown laat niet zien hoe het wordt gedragen. De vloer, de palen onder de lagers en katrollen, de roerpost en de spaken van het wiel zijn verzonnen. Het wiel wordt heen en weer gedraaid, zoals een stuurwiel op een schip, zodat het touw nooit opraakt. Het touw wordt behandeld als een touw dat niet rekt.",
  values: { " turn": " omwenteling" },
  text: "Gewone stuurinrichting. Plattegrond. Op de as van het stuurwiel zit een trommel waarop een touw is gewonden dat om de geleidekatrollen loopt en met zijn tegenovergestelde uiteinden vastzit aan de \"helmstok\" of hefboom boven op het roer; door het wiel te draaien wordt het ene uiteinde van het touw opgewonden en het andere afgelaten, en de helmstok beweegt naar de ene of de andere kant, afhankelijk van de richting waarin het wiel wordt gedraaid."
});
