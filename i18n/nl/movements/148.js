M507.tr(148, {
  title: "Tandwielen die een kruk laten wiegen",
  lede: "Een klein tandwiel draait een groot tandwiel met spaken. Een pen op het grote wiel duwt een schakel en de schakel laat een lange arm heen en weer zwaaien. De wielen gaan alleen rond en rond, maar de arm wiegt heen en weer. Zo'n wiegende beweging is handig waar een hefboom op en neer moet gaan.",
  alt: "Een klein tandwiel links grijpt in de rand van een groot tandwiel met spaken. Een pen vlak bij het midden van het grote wiel houdt een korte schakel vast. De schakel is verbonden met een lange arm die naar rechts reikt tot een paal, waar hij draait.",
  parts: {
    drive: { name: "Aandrijvend tandwiel", note: "Het wordt van buiten gedraaid. Zijn tanden duwen tegen de tanden van het grote wiel. Kijk naar de rode streep om te zien hoe het draait." },
    driven: { name: "Aangedreven tandwiel", note: "Het draait langzaam de andere kant op. Een pen op zijn zijkant gaat in een cirkel rond en voert de schakel mee." },
    link: { name: "Krukpen en schakel", note: "De pen zit vast aan het grote wiel. De korte schakel verbindt hem met het eind van de lange arm." },
    rocker: { name: "Zwaaiende arm", note: "De lange arm. Een eind draait op een paal rechts. Hij kan niet rondgaan, dus hij zwaait op en neer." }
  },
  controls: { pin: { label: "Plaats van de krukpen", options: { "36": "Dicht bij het midden", "52": "In het midden", "68": "Dicht bij de rand" } } },
  readouts: { in: "Aandrijvend wiel", out: "Aangedreven wiel", arm: "Zwaai van de arm" },
  how: [
    "Het kleine tandwiel draait het grote. De pen op het grote wiel gaat in een cirkel rond en duwt de schakel. De schakel duwt het eind van de lange arm. De arm wordt aan een eind vastgehouden, dus hij zwaait op en neer.",
    "Het grote wiel gaat steeds opnieuw rond, altijd dezelfde kant op. De arm gaat nooit rond. Hij zwaait omhoog, dan omlaag, dan weer omhoog, één keer voor elke omwenteling van het grote wiel. De arm beweegt het snelst midden in elke zwaai en staat even stil boven en onder.",
    "Probeer de drie plaatsen voor de pen. Kijk hoeveel de arm zwaait en lees de zwaai af in het vakje bovenaan."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De plaat achter de wielen, de voet, de paal voor de arm, het aantal tanden en de dikte van elk onderdeel zijn verzonnen. Brown tekent een ovale groef in het grote wiel en zijn schakel is korter. De groef is weggelaten en de schakel is een beetje langer gemaakt zodat het grote wiel helemaal kan rondgaan. De keuze van de plaats van de pen is toegevoegd om te laten zien wat die verandert.",
  text: "Doorlopende cirkelbeweging van de rechte tandwielen veroorzaakt een wisselende cirkelbeweging van de kruk die aan het grotere wiel is bevestigd."
});
