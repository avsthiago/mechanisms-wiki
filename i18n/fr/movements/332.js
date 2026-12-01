M507.tr(332, {
  title: "Parallélogramme à balancier latéral",
  lede: "Dans une machine à balancier latéral, un long levier oscille en bas, à côté du cylindre. Une tige latérale relie son bout au haut de la tige de piston. Le bout du levier suit une courbe, mais la tige de piston doit aller en ligne droite. Quelques tiges légères la gardent droite.",
  alt: "Un long levier qui oscille sur un arbre en bas à gauche. Une tige latérale monte de son bout jusqu’à une crosse en haut de la tige de piston, qui sort d’un cylindre transparent. Une tige droite se dresse sur le levier, une courte barre relie son sommet à la crosse, et une barre de rayon tient son milieu depuis une cheville fixe à droite.",
  parts: {
    lever: { name: "Balancier latéral", note: "Un long levier qui oscille sur un arbre placé bas. Son bout éloigné suit une courbe." },
    side: { name: "Tige latérale", note: "Relie le bout du levier à la crosse, en haut de la tige de piston. Elle transmet la poussée entre le piston et le levier." },
    links: { name: "Barres du parallélogramme", note: "Une tige droite se dresse sur le levier, et une barre relie son sommet à la crosse. Avec la tige latérale et le levier, elles forment une boîte dont les côtés opposés restent parallèles." },
    radius: { name: "Barre de rayon", note: "Oscille sur une cheville fixe et tient le milieu de la tige droite, si bien que ce point ne peut pas suivre la courbe du levier." },
    rod: { name: "Tige de piston", note: "Porte une pièce transversale à son sommet, appelée crosse. Regarde sa trace rouge rester droite." }
  },
  controls: { swing: { label: "Débattement du levier", presets: { 6: "Court", 12: "Habituel", 18: "Long" } } },
  readouts: { lever: "Levier", off: "Écart", worst: "Pire écart" },
  closed: "Cylindre",
  how: [
    "Regarde le bout du levier. Il suit une partie de cercle, et sa trace grise est courbe. La crosse, en haut de la tige de piston, est suspendue à ce bout par la tige latérale, et pourtant sa trace rouge est une ligne droite.",
    "La tige droite est poussée à son pied par le levier, dont la courbe tourne dans un sens. Près de son milieu, elle est tenue par la barre de rayon, dont la courbe tourne dans l’autre sens. Un point situé entre les deux se déplace presque en ligne droite. La boîte de tiges recopie le mouvement de ce point sur la crosse, en plus grand.",
    "La mesure Écart montre de combien la tige s’éloigne de la ligne droite, en millimètres. Elle reste minuscule. Essaie un débattement court, puis un long, et regarde grandir le pire écart. Choisis Fermé pour voir le cylindre comme on le voit de l’extérieur."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown montre un levier et un jeu de tiges ; une vraie machine en a deux, un de chaque côté du cylindre. Le palier de l’arbre, le montant de la cheville fixe, le socle sous le cylindre et le sol ont été ajoutés. Le cylindre est un peu plus profond que sur le dessin pour laisser de la place au piston. La cheville fixe a été un peu déplacée par rapport au dessin de Brown, pour que la ligne soit aussi droite que possible. Le levier est balancé régulièrement, comme le ferait la manivelle de la machine.",
  text: "Un parallélogramme utilisé pour la tige de piston des machines marines à balancier latéral. F, C, est la barre de rayon, et E la crosse à laquelle est attachée la barre parallèle, E, D."
});
