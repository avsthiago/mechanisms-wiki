M507.tr(119, {
  title: "Crémaillère sans fin",
  lede: "Un petit engrenage tourne régulièrement dans un seul sens, et pourtant la longue barre à côté de lui glisse vers la droite puis revient vers la gauche. L’engrenage court le long du haut de la barre, tourne autour de son bout et revient le long du bas. C’est une façon de changer une rotation régulière en poussée d’avant en arrière.",
  alt: "Une longue barre plate aux bouts arrondis a des dents tout autour de son bord. Elle est placée entre une poutre du haut et une poutre du bas, avec une tige qui sort de chaque bout. Un petit engrenage s’engrène avec les dents du haut de la barre. Son arbre passe dans une longue rainure d’une barre verticale.",
  parts: {
    pinion: { name: "Pignon", note: "Le petit engrenage. Il tourne tout le temps dans le même sens. Regarde la bande rouge pour compter ses tours." },
    rack: { name: "Crémaillère sans fin", note: "Une longue barre avec des dents tout autour de son bord, et une tige à chaque bout. Elle glisse vers la gauche et vers la droite dans deux montants. Elle ne peut pas tourner." },
    bar: { name: "Barre à rainure", note: "Elle reste immobile. L’arbre du pignon glisse de haut en bas dans sa rainure, donc le pignon peut passer du haut de la crémaillère au bas." }
  },
  controls: { dir: { label: "Le pignon tourne", options: { ccw: "Sens inverse des aiguilles d’une montre", cw: "Sens des aiguilles d’une montre" } } },
  readouts: { turns: "Pignon", pos: "Barre" },
  values: { " turns": " tours" },
  how: [
    "Le petit engrenage, appelé pignon, tourne régulièrement. Il s’engrène avec les dents du haut de la crémaillère. Le long du haut, il pousse la crémaillère dans un sens.",
    "Au bout de la crémaillère, le pignon roule autour du bout courbe. Son arbre glisse vers le bas dans la rainure jusqu’au côté du dessous. Le long du bas, la même rotation pousse la crémaillère dans l’autre sens. Le pignon ne change jamais de sens, mais la crémaillère s’en va et revient. Une tige à chaque bout la garde en ligne droite.",
    "Essaie Sens inverse des aiguilles d’une montre, puis Sens des aiguilles d’une montre. Regarde dans quel sens va la barre pendant que le pignon est sur le trajet du haut."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Les deux montants, la poutre du haut, le socle, toutes les dimensions et le nombre de dents sont inventés. Les deux trous que Brown dessine dans la crémaillère ont été omis. Les tiges sont fixées à l’arrière de la crémaillère, pour que le pignon puisse passer autour de ses bouts devant elles. L’arbre du pignon n’est tenu que par la rainure, comme Brown le décrit. Les dents autour des bouts courbes sont espacées régulièrement le long de la boucle, donc elles s’engrènent bien mais ne sont pas de vraies dents d’engrenage.",
  text: "Mouvement rectiligne alternatif de la barre qui porte la crémaillère oblongue sans fin, produit par le mouvement rotatif uniforme du pignon travaillant alternativement au-dessus et au-dessous de la crémaillère. L’arbre du pignon monte et descend dans la barre à rainure, et est guidé par elle."
});
