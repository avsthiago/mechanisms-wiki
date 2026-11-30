M507.tr(59, {
  title: "Deux vitesses par engrenages",
  lede: "Une courroie venant d’un tambour peut faire tourner un arbre lentement, vite, ou pas du tout. Il suffit de faire glisser la courroie de côté sur une autre poulie. Le tambour du haut continue de tourner à la même vitesse tout le temps.",
  alt: "Un tambour en haut entraîne une courroie vers trois poulies étroites côte à côte. La poulie du milieu est fixée à un arbre avec un petit engrenage à son bout gauche. La poulie de droite est fixée à un tube avec un grand engrenage à son bout droit. Ces engrenages engrènent avec un grand et un petit engrenage sur un arbre plus bas. Une fourche tient la courroie.",
  parts: {
    drive: { name: "Tambour", note: "Un tambour sur l’arbre du haut, entraîné par un moteur. Il est assez large pour la courroie dans toutes les positions." },
    slow: { name: "Arbre principal", note: "Il porte la poulie du milieu et un petit engrenage à son bout gauche. Le petit engrenage fait tourner lentement le grand engrenage du bas." },
    fast: { name: "Tube", note: "Un tube qui tourne sur l’arbre principal, appelé arbre creux. Il porte la poulie de droite et un grand engrenage à son bout droit." },
    out: { name: "Arbre du bas", note: "Il porte un grand engrenage à gauche et un petit à droite. Sa vitesse dépend de la poulie sur laquelle est la courroie." },
    belt: { name: "Courroie, fourche et poulie folle", note: "La fourche fait glisser la courroie d’une poulie à l’autre. La poulie folle n’est pas fixée à son arbre. Avec la courroie dessus, elle tourne seule." }
  },
  controls: { band: { label: "Courroie sur", options: { loose: "La poulie folle", slow: "Lente", fast: "Rapide" } } },
  readouts: { d: "Tambour", l: "Arbre du bas" },
  how: [
    "La courroie va du tambour à l’une des trois poulies. Seule la poulie sous la courroie est entraînée. La fourche fait glisser la courroie d’une poulie à la suivante pendant que le tambour continue de tourner.",
    "La poulie du milieu est fixée à l’arbre principal, qui a un petit engrenage à son bout gauche. La poulie de droite est fixée à un tube autour de l’arbre principal, avec un grand engrenage à son bout droit. Un petit engrenage fait tourner lentement un grand engrenage du bas. Un grand engrenage fait tourner vite un petit engrenage du bas.",
    "Les deux paires d’engrenages sont toujours engrenées. Donc quand une paire entraîne l’arbre du bas, l’arbre du bas fait tourner aussi l’autre engrenage du haut. Essaie Lente, puis Rapide, et regarde l’arbre du bas. Un signe moins veut dire qu’il tourne dans l’autre sens que le tambour."
  ],
  note: "Ce modèle est reconstruit d’après le dessin et la description de Brown. Les tailles, le nombre de dents, les paliers et le bâti sont inventés. Brown dessine la courroie sur la poulie folle ; ici elle commence sur la poulie lente pour que le modèle s’ouvre en mouvement. Brown ne montre pas comment la courroie est déplacée, donc la fourche coulissante a été ajoutée. Il ne dit pas sur quoi tourne la poulie folle ; ici elle tourne librement sur l’arbre principal.",
  values: {},
  text: "Pour transmettre deux vitesses par engrenages. La courroie est montrée sur la poulie folle, celle de gauche des trois du bas. La poulie du milieu est fixée sur le même arbre que le petit pignon, et la poulie de droite sur un arbre creux, au bout duquel est fixé le grand engrenage droit. Quand la courroie est sur la poulie du milieu, un mouvement lent est transmis à l’arbre du dessous ; mais quand elle est sur la poulie de droite, une vitesse rapide est donnée, proportionnée au diamètre des engrenages"
});
