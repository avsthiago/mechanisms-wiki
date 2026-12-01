M507.tr(58, {
  title: "Trois vitesses par engrenages",
  lede: "Une courroie venant d’un tambour peut faire tourner un arbre à trois vitesses différentes, ou pas du tout. Il suffit de faire glisser la courroie de côté sur une autre poulie. Le tambour du haut continue de tourner à la même vitesse tout le temps.",
  alt: "Un large tambour en haut entraîne une courroie vers quatre poulies étroites côte à côte. Trois d’entre elles sont sur des arbres emboîtés les uns dans les autres. Chacun de ces arbres porte un engrenage d’une taille différente. Les trois engrenages engrènent avec trois engrenages sur un arbre plus bas. Une fourche tient la courroie.",
  parts: {
    drive: { name: "Tambour", note: "Un large tambour sur l’arbre du haut, entraîné par un moteur. Il est assez large pour la courroie dans toutes les positions." },
    slow: { name: "Arbre principal", note: "Le mince arbre au milieu des autres. Sa poulie est à côté de la poulie folle, et le plus petit engrenage est à son bout éloigné." },
    mid: { name: "Tube intérieur", note: "Un tube qui tourne sur l’arbre principal. Il porte la deuxième poulie et un engrenage de taille moyenne." },
    fast: { name: "Tube extérieur", note: "Un tube plus court qui tourne sur le tube intérieur. Il porte la poulie du bout et le plus grand engrenage, à côté des poulies." },
    out: { name: "Arbre du bas", note: "Il porte trois engrenages qui engrènent avec les trois engrenages du haut. Sa vitesse dépend de la poulie sur laquelle est la courroie." },
    belt: { name: "Courroie, fourche et poulie folle", note: "La fourche fait glisser la courroie d’une poulie à l’autre. La poulie folle n’est pas fixée à son arbre. Avec la courroie dessus, elle tourne seule." }
  },
  controls: { band: { label: "Courroie sur", options: { loose: "La poulie folle", slow: "Lente", mid: "Moyenne", fast: "Rapide" } } },
  readouts: { d: "Tambour", l: "Arbre du bas" },
  how: [
    "La courroie va du tambour à l’une des quatre poulies. Seule la poulie sous la courroie est entraînée. La fourche fait glisser la courroie d’une poulie à la suivante pendant que le tambour continue de tourner.",
    "Trois des poulies sont sur des arbres emboîtés les uns dans les autres, donc chacune peut tourner seule. Chacun de ces arbres a un engrenage d’une taille différente à son autre bout. Un petit engrenage fait tourner lentement un grand engrenage du bas. Un grand engrenage fait tourner vite un petit engrenage du bas.",
    "Les trois paires d’engrenages sont toujours engrenées. Donc quand une paire entraîne l’arbre du bas, l’arbre du bas fait tourner aussi les deux autres arbres du haut, chacun à sa propre vitesse. Essaie Lente, puis Moyenne, puis Rapide, et regarde l’arbre du bas. Un signe moins veut dire qu’il tourne dans l’autre sens que le tambour."
  ],
  note: "Ce modèle est reconstruit d’après le dessin et la description de Brown. Les tailles, le nombre de dents, les paliers et le bâti sont inventés. Brown ne montre pas comment la courroie est déplacée, donc la fourche coulissante a été ajoutée. Il ne dit pas sur quoi tourne la poulie folle ; ici elle tourne librement sur le bout de l’arbre principal.",
  values: {},
  text: "Pour transmettre trois vitesses différentes par engrenages. La partie basse de la courroie est montrée sur une poulie folle. La poulie suivante est fixée sur l’arbre principal, à l’autre bout duquel est fixé un petit engrenage droit. La poulie suivante est fixée sur un arbre creux qui tourne sur l’arbre principal, et un second engrenage droit, plus grand que le premier, lui est fixé. La quatrième et dernière poulie à gauche est fixée sur un autre arbre creux qui tourne librement sur le précédent, à l’autre bout duquel est fixé l’engrenage droit encore plus grand, le plus proche de la poulie. À mesure que la courroie est amenée à passer d’une poulie à une autre, elle transmet trois vitesses différentes à l’arbre du dessous."
});
