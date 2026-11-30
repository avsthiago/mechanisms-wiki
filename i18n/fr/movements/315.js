M507.tr(315, {
  title: "Pendule conique",
  lede: "Un pendule qui tourne en rond au lieu d’osciller de part et d’autre. Sa tige décrit un cône. Une horloge menée ainsi marche en douceur, sans aucun tic-tac.",
  alt: "Une tige pend à un fil mince sous un bloc. Près de son bout du bas, elle porte une lourde masse ronde. La tige penche d’un côté. Son bout passe entre deux barres d’un bras, au sommet d’un arbre vertical. L’arbre porte un disque plat et un engrenage conique et se tient dans un bloc posé sur le sol.",
  parts: {
    spindle: { name: "Arbre moteur", note: "Un arbre vertical que les roues de l’horloge font tourner par l’engrenage conique à son pied. Il entraîne le bras dans sa rotation." },
    arm: { name: "Bras", note: "Deux barres au sommet de l’arbre, avec un vide entre elles. La tige se trouve dans le vide et peut y glisser, donc le bras fait tourner la tige mais ne fixe pas jusqu’où elle s’écarte." },
    rod: { name: "Tige du pendule", note: "La tige pend à un court morceau de fil rond. Le fil plie facilement dans toutes les directions, donc la tige peut pencher de n’importe quel côté." },
    bob: { name: "Lentille du pendule", note: "La lourde masse sur la tige. Regarde-la tourner en rond et monter un peu quand tu augmentes la vitesse." }
  },
  controls: {},
  readouts: { cone: "Inclinaison", rise: "La lentille monte" },
  speed: { label: "Vitesse de l’arbre" },
  how: [
    "L’arbre moteur fait tourner le bras. Le bras fait tourner la tige, et la tige penche et décrit un cône. La lourde masse, appelée lentille, tourne dans un cercle horizontal. Elle ne s’arrête jamais pour revenir en arrière, donc rien ne fait tic-tac.",
    "Tourner en rond demande une traction vers le milieu. La tige penchée la donne : la masse pend au fil, et l’inclinaison tourne une partie de cette traction vers l’intérieur. Tourner plus vite demande plus de traction vers l’intérieur, donc la tige penche davantage et la lentille monte. Un vrai pendule long comme une règle devrait faire un tour environ par seconde.",
    "En dessous d’une certaine vitesse, la tige pend droit. Juste au-dessus, un petit changement de vitesse fait un grand changement d’inclinaison. Fais passer la vitesse de la plus lente à la plus rapide et regarde le cône s’ouvrir."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Les barres du bras sont inventées, pour que la tige puisse glisser vers l’extérieur quand elle penche davantage ; Brown ne montre pas comment le bout de la tige est tenu. Le bloc posé sur le sol et les dimensions sont inventés, et les roues d’horloge qui font tourner l’engrenage conique sont omises. L’inclinaison est calculée pour un pendule long comme une règle, en traitant la tige comme si elle ne pesait rien. Les vitesses sont seulement celles pour lesquelles la tige atteint encore le bras.",
  text: "Pendule conique, suspendu à un mince morceau de fil rond. Son bout du bas est relié à un bras fixé à un axe vertical tournant, qui l’entraîne en cercle. La tige du pendule décrit un cône dans sa révolution."
});
