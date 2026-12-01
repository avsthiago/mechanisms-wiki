M507.tr(165, {
  title: "Roue ondulée et tige",
  lede: "Une roue au bord inférieur ondulé tourne sur un arbre vertical. Un petit galet roule sous ce bord et soulève puis laisse retomber une barre verticale. Un mouvement de rotation devient un mouvement droit de haut en bas, et une tige articulée suit le mouvement.",
  alt: "Une large roue en forme de tambour pend à un arbre vertical, son bord inférieur taillé en vagues arrondies. Un petit galet repose sous le bord, avec une barre verticale en dessous. Une tige en deux parties articulées va du galet à un montant à gauche.",
  parts: {
    wheel: { name: "Roue ondulée", note: "Un tambour sur un arbre vertical. Le bord inférieur est taillé en vagues, donc il est plus bas à certains endroits et plus haut à d’autres." },
    bar: { name: "Galet et barre", note: "Un ressort presse le galet contre le bord ondulé. La barre verticale en dessous glisse dans un guide, donc elle ne peut aller que de haut en bas." },
    rod: { name: "Tige articulée", note: "Deux barres reliées au milieu. Un bout est fixé au montant, l’autre est attaché au galet par une cheville. Elle oscille quand la barre bouge." },
    mark: { name: "Bague repère", note: "Une bague sur la barre. Regarde-la : elle descend et remonte une fois pour chaque vague qui passe devant le galet." }
  },
  controls: { waves: { label: "Ondes sur la roue", options: { 4: "Peu", 8: "Comme sur le dessin", 12: "Beaucoup" } } },
  readouts: { trav: "Course de la barre", vel: "Vitesse de la barre" },
  how: [
    "La roue tourne et le galet reste au même endroit sous son bord. Là où le bord descend, il pousse le galet vers le bas, et la barre descend avec lui. Là où le bord est haut, le ressort repousse le galet vers le haut contre lui.",
    "La barre ne peut glisser que de haut en bas dans son guide, donc le galet va tout droit de haut en bas. La tige articulée est attachée au galet. Elle se plie et se déplie un peu à l’articulation du milieu et oscille autour du montant. Elle ne fait pas bouger la barre. Elle la suit seulement.",
    "Compte les creux qui passent devant le galet en un tour : c’est le nombre de fois que la barre descend et remonte. Essaie Peu, Comme sur le dessin et Beaucoup, et regarde l’affichage de la vitesse de la barre."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Les dimensions, la forme des vagues, le ressort qui tient le galet vers le haut, le guide, le palier en haut de l’arbre, le montant, la plaque du fond et le socle ont été inventés. Brown ne dit pas ce qui presse le galet vers le haut, donc un ressort a été ajouté. La hauteur de la barre est calculée exactement d’après l’endroit où le galet rond touche le bord ondulé. Les choix Peu et Beaucoup ont été ajoutés pour comparer.",
  values: {},
  text: "Mouvement circulaire transformé en mouvement rectiligne. La roue ondulée ou came de l’arbre vertical communique un mouvement rectiligne à la barre verticale par l’intermédiaire de la tige oscillante."
});
