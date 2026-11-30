M507.tr(1, {
  title: "Poulies et courroie ouverte",
  lede: "Une courroie passe autour de deux roues appelées poulies. Quand une poulie tourne, la courroie entraîne l’autre. Les deux tournent dans le même sens, et les arbres peuvent être très éloignés.",
  alt: "Deux poulies à rayons, l’une au-dessus de l’autre, reliées par une courroie plate qui monte tout droit des deux côtés. La poulie du bas entraîne, celle du haut suit.",
  parts: {
    drive: { name: "Poulie motrice", note: "La poulie du bas. Un moteur fait tourner son arbre, et elle tire la courroie." },
    driven: { name: "Poulie menée", note: "La poulie du haut. La courroie la fait tourner. Regarde son rayon foncé pour voir sa vitesse." },
    belt: { name: "Courroie", note: "Une boucle plate en cuir. Elle adhère aux poulies et ne glisse pas. Regarde la marque rouge faire le tour." },
    shaft: { name: "Arbres", note: "Chaque poulie est fixée à un arbre. Les arbres tournent dans des paliers sur le bâti, derrière." }
  },
  controls: { size: { label: "Taille de la poulie du haut", options: { "0.5": "Moitié", "1": "Pareille", "2": "Double" } } },
  readouts: { in: "Poulie du bas", out: "Poulie du haut" },
  how: [
    "La poulie du bas tourne et tire la courroie avec elle. La courroie monte d’un côté et descend de l’autre. Elle entraîne la poulie du haut dans le même sens.",
    "La courroie ne glisse pas, donc les deux bords vont aussi vite qu’elle. Une poulie deux fois plus large doit tourner deux fois moins vite pour suivre.",
    "Essaie la poulie du haut avec la moitié de la taille, puis avec le double. Compare chaque fois sa vitesse avec celle de la poulie du bas."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Les tailles, la distance entre les arbres et le bâti derrière sont inventés. Brown dessine les deux poulies de la même taille ; les deux autres tailles ont été ajoutées pour montrer le changement de vitesse. Une vraie courroie s’étire et glisse un peu, donc la poulie du haut perdrait quelques tours.",
  text: "Illustre la transmission de la force par des poulies simples et une courroie ouverte. Ici, les deux poulies tournent dans le même sens."
});
