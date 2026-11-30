M507.tr(140, {
  title: "Poinçonneuse à genouillère",
  lede: "Deux barres jointes par un genou sont poussées jusqu’à former une seule ligne droite. En se redressant, elles font descendre un poinçon avec une force énorme. C’est ainsi que des machines percent des trous dans le métal avec seulement un levier à main.",
  alt: "Un bâti de fer avec une grande plaque arrière et une colonne sur un socle. Deux barres égales pendent du haut de la plaque et se rejoignent en un genou à gauche, puis descendent jusqu’à un poinçon. Une barre plate relie le genou à un bras court d’un long levier à droite. Le levier pointe vers le haut et la droite.",
  parts: {
    lever: { name: "Levier", note: "Une longue poignée avec un bras court. Il tourne sur une cheville du bâti. Une longue poignée avec un bras court donne une grande poussée à partir d’une petite." },
    link: { name: "Barre plate", note: "Une barre plate du bras court du levier jusqu’au genou. Elle pousse le genou de côté quand on tire le levier vers le bas." },
    toggle: { name: "Barres de la genouillère", note: "Deux barres égales qui se rejoignent au genou. Celle du haut est goupillée au bâti et celle du bas au poinçon. Le genou est l’articulation à regarder." },
    punch: { name: "Poinçon", note: "La tige qui glisse de haut en bas dans son guide. Regarde-le descendre et appuyer sur le métal." },
    die: { name: "Matrice et métal", note: "Le bloc qui ne bouge pas, et la plaque de métal posée dessus. Le poinçon s’enfonce dans la plaque." }
  },
  controls: { swing: { label: "Débattement de la poignée", options: { short: "Court", full: "Complet" } } },
  readouts: { p: "Poinçon", a: "Genou" },
  how: [
    "Tire la poignée vers le bas. Le bras court du levier pousse la barre plate vers la droite. La barre plate pousse le genou vers la ligne qui joint les deux bouts de la genouillère, et les deux barres commencent à se redresser.",
    "Au début, le poinçon avance bien pour chaque petit déplacement du genou. Vers la fin, les barres sont presque alignées, et le poinçon descend à peine. Un petit mouvement de la poignée donne alors une poussée énorme, exactement ce qu’il faut à un poinçon au moment où il coupe.",
    "Essaie Court, puis Complet. Regarde la mesure du genou. Avec Complet, les barres s’approchent d’une ligne droite, et le poinçon bouge le moins dans la dernière partie du mouvement."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Le bâti, le socle, le guide, la matrice et le métal, l’épaisseur des barres et toutes les dimensions ont été inventés. Les barres sont placées en couches, l’une devant l’autre, pour qu’elles puissent se croiser. Le levier est dessiné en train de descendre puis de remonter. Le débattement court a été ajouté pour comparer.",
  text: "La genouillère disposée pour une poinçonneuse. Le levier à droite est fait pour agir sur l’articulation de la genouillère au moyen de la bielle horizontale."
});
