M507.tr(336, {
  title: "Parallélogramme marin à arbre oscillant",
  lede: "Dans une machine à balancier latéral, un long levier oscille en bas, et une tige latérale relie son bout au haut de la tige de piston. Le bout du levier suit une courbe, mais la tige de piston doit aller droit. Ici, les tiges qui la gardent droite pendent de petits bras sur un arbre oscillant au-dessus du cylindre.",
  alt: "Un long levier qui oscille sur un arbre en bas à gauche. Une tige latérale monte de son bout jusqu’à la crosse en haut de la tige de piston, qui sort d’un cylindre transparent. Une tige droite se dresse sur le levier ; son sommet est tenu par un petit bras sur un arbre dans un palier fixe, et une tige oblique la relie à la crosse.",
  parts: {
    lever: { name: "Balancier latéral", note: "Un long levier qui oscille sur un arbre placé bas. Son bout éloigné suit une courbe." },
    side: { name: "Tige latérale", note: "Relie le bout du levier à la crosse, en haut de la tige de piston. Elle transmet la poussée entre le piston et le levier." },
    links: { name: "Tiges du parallélogramme", note: "Une tige droite se dresse sur le levier, et une tige oblique relie son sommet à la crosse. Avec la tige latérale et le levier, elles forment une boîte dont les côtés opposés restent parallèles." },
    radius: { name: "Arbre oscillant et bras", note: "Un petit bras fixé sur un arbre qui oscille dans un palier fixe. Il tient le sommet de la tige droite sur une courte courbe à lui." },
    rod: { name: "Tige de piston", note: "Porte une pièce transversale à son sommet, appelée crosse. Regarde sa trace rouge rester droite." }
  },
  controls: { swing: { label: "Débattement du levier", presets: { 4: "Court", 10: "Habituel", 13: "Long" } } },
  readouts: { lever: "Levier", off: "Écart", worst: "Pire écart" },
  closed: "Cylindre",
  how: [
    "Regarde le bout du levier. Il suit une partie de cercle, et sa trace grise est courbe. La crosse de la tige de piston est suspendue à ce bout par la tige latérale, et pourtant sa trace rouge est une ligne droite.",
    "La tige droite est poussée à son pied par le levier, dont la courbe tourne dans un sens. Son sommet est tenu par le petit bras, dont la courbe tourne dans l’autre sens. Un point bas sur la tige droite se déplace presque en ligne droite. La boîte de tiges recopie le mouvement de ce point sur la crosse, en plus grand.",
    "La mesure Écart montre de combien la tige s’éloigne de la ligne droite, en millimètres. Un petit bras fait une courbe serrée, donc l’erreur grandit vite avec un long débattement. Essaie un débattement court, puis un long, et compare le pire écart. Choisis Fermé pour voir le cylindre et la boîte à tiroir comme on les voit de l’extérieur."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown montre un levier et un jeu de tiges ; une vraie machine en a deux, un de chaque côté du cylindre, avec les bras aux deux bouts du même arbre oscillant. Le lourd bâti en haut à gauche du dessin est omis. Le pilier de l’arbre oscillant se dresse sur la boîte à tiroir, à côté du cylindre. Le palier de l’arbre, le socle sous le cylindre et le sol ont été ajoutés. L’arbre oscillant a été un peu déplacé vers la droite par rapport au dessin de Brown, ce qui allonge un peu le bras, si bien que la ligne est plus droite. Le dessin montre le levier en bas de son débattement. Il est balancé régulièrement, comme le ferait la manivelle de la machine.",
  text: "Une disposition de parallélogramme pour les machines marines à balancier latéral. Les tiges parallèles reliées aux tiges latérales venant des balanciers ou des leviers latéraux sont aussi reliées à de courts bras de rayon sur un arbre oscillant travaillant dans des paliers fixes."
});
