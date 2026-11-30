M507.tr(103, {
  title: "Schroef en slede",
  lede: "Een lange schroef wordt met een handgreep gedraaid. Een blok erop kan niet draaien, dus wordt het langs de schroef geduwd. Zo beweegt een draaibank of een bankschroef iets langzaam en precies in een rechte lijn.",
  alt: "Een lange horizontale schroef loopt links door een rechtopstaande plaat, met een handgreep aan de buitenkant. Een blok met een gat voor de schroef staat op een rechte rail eronder. Een rode streep op het blok laat zien waar het is.",
  parts: {
    screw: { name: "Schroef", note: "Een lange staaf met een schroefdraad eromheen. Kijk naar de rode streep op het uiteinde om de omwentelingen te tellen." },
    crank: { name: "Handgreep", note: "Draait de schroef met de hand. In een echte machine kan een motor dit doen." },
    slide: { name: "Slede", note: "Een blok met een gat met schroefdraad, een moer genoemd, om de schroef. Hij rijdt op een rail en kan niet draaien. Kijk naar de rode streep: die laat zien hoe ver de slede is verschoven." }
  },
  controls: { dir: { label: "Draairichting", options: { fwd: "Vooruit", back: "Achteruit", both: "Heen en weer" } } },
  readouts: { t: "Schroef gedraaid", s: "Slede verschoven" },
  how: [
    "Draai aan de handgreep en de schroef draait rond. De slede heeft een gat met schroefdraad om de schroef, maar hij zit op een rail en kan niet meedraaien. Dus de draad duwt hem vooruit, zoals een moer langs een bout loopt.",
    "Bij één omwenteling van de schroef verschuift de slede precies de afstand van de ene draad tot de volgende. Twee omwentelingen verplaatsen hem twee keer zo ver. De kleine streepjes op de rail liggen één draadafstand uit elkaar, dus je kunt ze tellen. Draai de schroef de andere kant op en de slede komt terug.",
    "Probeer Vooruit. De slede loopt door tot hij het eind van de schroef nadert, en dan stopt de schroef. Probeer nu Achteruit, en dan Heen en weer. Vergelijk de omwentelingen met de millimeters die hij heeft afgelegd."
  ],
  note: "Dit model is nagebouwd naar Brown's tekening. De handgreep, de rail, het voetstuk, de afmeting van de draad en de streepjes van de liniaal zijn verzonnen. Brown toont alleen een vierkant uiteinde aan de schroef voor een handgreep. De schroef draait in een gat in één plaat, zoals getekend, en zijn andere uiteinde is vrij. In het model stopt de schroef met draaien als de slede een uiteinde nadert.",
  values: { " turns": " omwentelingen" },
  text: "Rechtlijnige beweging van de slede, voortgebracht door de draaiing van de schroef."
});
