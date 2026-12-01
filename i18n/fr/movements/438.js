M507.tr(438, {
  title: "Moulin de Barker",
  lede: "L’eau versée dans un entonnoir descend par un arbre creux vertical et sort par les bouts de bras recourbés. Quand les jets partent d’un côté, tout l’arbre est poussé de l’autre et tourne. Il transforme de l’eau qui tombe de haut en un arbre qui tourne.",
  alt: "Un arbre creux vertical avec un entonnoir en haut et quatre bras recourbés près du bas, posé sur un bloc. Une console fixée à un mur le tient en place. L’eau se déverse dans l’entonnoir et jaillit des bouts des bras.",
  parts: {
    funnel: { name: "Entonnoir", note: "Il reçoit l’eau et l’envoie dans l’arbre. Il tourne avec l’arbre." },
    shaft: { name: "Arbre creux", note: "Un tuyau vertical posé sur une pointe en bas, donc il tourne facilement. Regarde la bande rouge pour le voir tourner." },
    arms: { name: "Bras recourbés", note: "Des tuyaux qui font sortir l’eau de côté. Chacun finit par un coude qui fait partir le jet le long du cercle, et non droit vers l’extérieur." }
  },
  controls: { flow: { label: "Eau versée", presets: { 1: "Un filet", 3: "Régulier", 5: "À plein débit" } } },
  readouts: { q: "Eau", w: "Arbre" },
  how: [
    "L’eau versée dans l’entonnoir tombe dans l’arbre creux puis dans quatre bras. Au bout de chaque bras, le tuyau se courbe, donc l’eau jaillit de côté, le long du cercle.",
    "L’eau est poussée dans un sens, donc elle repousse le bras dans l’autre sens. On appelle cela la réaction. Chacun des quatre bras est poussé dans le sens contraire de son jet, et l’arbre tourne sur sa pointe.",
    "Plus d’eau donne des jets plus forts et une rotation plus rapide. Essaie un filet, puis un plein débit, et compare la vitesse de la bande rouge."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Le mur, sa console, le bloc sous l’arbre et la goulotte ont été inventés pour que le moulin tienne debout. Les gouttes d’eau sont de simples points qui tombent sous leur propre poids. La façon dont l’arbre prend de la vitesse est simplifiée : la poussée des jets est équilibrée par une petite résistance.",
  text: "Moulin de Barker, ou moulin à réaction. Le mouvement de rotation de l’arbre creux central est obtenu par la réaction de l’eau qui s’échappe aux extrémités de ses bras, la rotation se faisant dans le sens inverse de l’échappement."
});
