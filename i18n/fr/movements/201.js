M507.tr(201, {
  title: "Engrenage irrégulier, bras et tige",
  lede: "Un engrenage déséquilibré fait tourner un petit engrenage qui est porté par le bout d’un long bras oscillant. En tournant, l’engrenage déséquilibré repousse le petit engrenage, puis le laisse revenir, et le bras se balance. Le bras qui se balance soulève et baisse une tige, pendant qu’une courroie transmet la rotation du petit engrenage jusqu’à une grande roue.",
  alt: "En haut, un engrenage denté déséquilibré s’engrène avec un petit engrenage. Le petit engrenage est au sommet d’un long bras qui pend du centre d’une grande roue en dessous. Une courroie passe autour d’une petite roue derrière le petit engrenage et autour de la grande roue. Un court bras part vers la gauche depuis le centre et a une fente à son bout, où se trouve une cheville d’une tige verticale.",
  parts: {
    gear: { name: "Engrenage déséquilibré", note: "Un engrenage qui n’est pas rond, sur un arbre qui n’est pas en son milieu. Il tourne à vitesse constante. Regarde sa bande rouge." },
    pinion: { name: "Petit engrenage", note: "Il est au sommet du bras et reste toujours engrené avec l’engrenage déséquilibré. Une petite roue derrière lui porte la courroie. Sa bande rouge montre son changement de vitesse." },
    arm: { name: "Bras oscillant", note: "Une seule pièce avec un long bras jusqu’au petit engrenage et un court bras vers la gauche. Elle pivote sur l’arbre de la grande roue, donc le court bras se balance quand le long bras est poussé." },
    rod: { name: "Tige coulissante", note: "Elle glisse de haut en bas dans un guide. Une cheville à son sommet est dans la fente du court bras, donc la tige suit le bras." },
    wheel: { name: "Courroie et grande roue", note: "La courroie transmet la rotation du petit engrenage jusqu’à la grande roue. Les marques rouges montrent la courroie qui se déplace." }
  },
  controls: { shape: { label: "Forme de l’engrenage", options: { brown: "Ovale déséquilibré", round: "Rond, hors centre", oval: "Ovale, centré" } } },
  readouts: { p: "Petit engrenage", a: "Bras", r: "Tige" },
  how: [
    "L’engrenage déséquilibré tourne à vitesse constante. Son arbre est près d’un bord, donc ses dents sont près de l’arbre d’un côté et loin de l’autre. Le petit engrenage doit rester engrené, donc il est repoussé et revient une fois à chaque tour.",
    "Le petit engrenage est porté par le long bras, donc le bras se balance d’avant en arrière. Le court bras se balance avec lui et soulève et baisse la tige par la cheville de sa fente. Le petit engrenage accélère aussi et ralentit, car les dents lointaines vont plus vite que les proches. La courroie transmet cette rotation à la grande roue, dont le centre est le pivot du bras, donc la courroie reste tendue.",
    "Essaie Rond, hors centre, puis Ovale, centré. La forme de l’engrenage règle le dessin : le rond balance le bras une fois par tour, l’ovale centré deux fois."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown ne dit pas ce que la grande roue entraîne ni ce qui fait tourner l’engrenage déséquilibré. Le contour exact de l’engrenage, le nombre de dents, la plaque de fond, le guide de la tige et toutes les tailles sont inventés. La petite roue derrière le petit engrenage est faite plus petite que sur le dessin, pour passer au large de l’arbre de l’engrenage. Les deux autres formes d’engrenage ont été ajoutées pour comparer.",
  text: "Une rotation continue du pignon (obtenue par l’engrenage de forme irrégulière à gauche) donne un mouvement vibratoire variable au bras horizontal, et un mouvement de va-et-vient variable à la tige, A."
});
