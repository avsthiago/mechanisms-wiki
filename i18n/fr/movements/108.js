M507.tr(108, {
  title: "Cylindre à rainures croisées",
  lede: "Un cylindre a deux rainures qui s’enroulent autour de lui dans des sens opposés, donc elles se croisent. Une petite pointe se trouve dans la rainure et glisse de haut en bas sur une tige. Le cylindre ne tourne jamais que dans un sens, et pourtant la pointe monte puis redescend à vitesse égale.",
  alt: "Un cylindre vertical entre une plaque du haut et une plaque du bas, avec des rainures sombres qui se croisent sur sa surface en un motif de losanges. Un engrenage se trouve en dessous. Une tige à gauche porte un bloc coulissant avec un bras qui se termine par une pointe rouge touchant le cylindre.",
  parts: {
    cyl: { name: "Cylindre à rainures", note: "La pièce motrice. Ses rainures sombres s’enroulent dans les deux sens autour de lui et se rejoignent aux bouts, donc elles forment une longue piste fermée. L’engrenage en dessous le fait tourner." },
    shoe: { name: "Pointe", note: "Un patin pointu qui roule dans la rainure. Regarde-le : il est poussé vers le haut dans un sens, puis vers le bas dans l’autre. Il est assez long pour ne pas prendre le mauvais chemin là où les rainures se croisent." },
    carriage: { name: "Bloc coulissant", note: "Un bloc qui glisse le long de la tige verticale et porte la pointe. Il ne peut aller que tout droit vers le haut et vers le bas." }
  },
  controls: { turns: { label: "Rainures", options: { "2": "Très espacées", "3": "Moyennes", "4": "Serrées" } } },
  readouts: { t: "Cylindre", s: "Pointe" },
  values: { " turns": " tours" },
  how: [
    "Regarde la pointe rouge. Elle se trouve dans une rainure du cylindre, et le bloc auquel elle est fixée ne peut que glisser de haut en bas sur la tige. Pendant que le cylindre tourne, la rainure pousse la pointe.",
    "Une rainure monte le long du cylindre comme un filet de vis. Quand elle arrive au bout, elle tourne et redescend dans l’autre sens. Donc la pointe est emportée vers le haut, puis revient vers le bas, à la même vitesse régulière. Là où les deux rainures se croisent, la pointe continue tout droit.",
    "Le cylindre ne change jamais de sens. Essaie Très espacées, puis Serrées. Des rainures serrées demandent plus de tours pour chaque trajet, donc la pointe avance plus lentement."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Le bâti, la tige, le bloc coulissant, l’engrenage et toutes les dimensions sont inventés. Brown montre des rainures taillées. Ici, elles sont dessinées comme des bandes sombres en relief, avec la pointe posée dessus. Les rainures ont des coins arrondis aux bouts pour que la pointe tourne en douceur. Le choix de l’écart entre les rainures a été ajouté.",
  text: "Mouvement rectiligne alternatif uniforme à partir du mouvement rotatif uniforme d’un cylindre, dans lequel sont taillés des filets ou rainures inverses, qui se croisent nécessairement deux fois à chaque tour. Une pointe insérée dans la rainure parcourra le cylindre d’un bout à l’autre."
});
