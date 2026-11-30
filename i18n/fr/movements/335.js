M507.tr(335, {
  title: "Parallélogramme de machine à balancier",
  lede: "Le bout d’un balancier qui oscille suit une courbe, mais une tige de piston doit monter et descendre en ligne droite. Cet ensemble de barres relie les deux. Il transforme la courbe en une ligne presque droite.",
  alt: "Le bout d’un balancier qui oscille, avec deux courtes barres suspendues et une barre reliant leurs bouts bas. Une longue tige va d’une cheville fixe à gauche jusqu’au coin arrière. La tige de piston pend du coin avant dans un cylindre transparent.",
  parts: {
    beam: { name: "Balancier", note: "Une lourde barre qui oscille sur une cheville près de son milieu. Son bout suit une courbe, pas une ligne droite." },
    links: { name: "Barres du parallélogramme", note: "Deux barres pendent du balancier et une courte barre relie leurs bouts bas. Avec le balancier, elles forment une boîte dont les côtés opposés restent toujours parallèles." },
    radius: { name: "Tige de rayon", note: "Une tige qui oscille sur une cheville fixe. Elle tient le coin arrière de la boîte, si bien que ce coin ne peut pas suivre la courbe du balancier." },
    rod: { name: "Tige de piston", note: "Articulée au coin avant de la boîte et reliée au piston. Regarde sa trace rouge rester droite." }
  },
  controls: { swing: { label: "Débattement du balancier", presets: { 10: "Court", 20: "Habituel", 25: "Long" } } },
  readouts: { beam: "Balancier", off: "Écart", worst: "Pire écart" },
  closed: "Cylindre",
  how: [
    "Regarde le bout du balancier. Il monte et descend sur une partie de cercle, et sa trace grise est courbe. Regarde maintenant la tige de piston rouge. Sa trace est une ligne droite.",
    "Regarde la barre arrière, celle qui est plus près du milieu du balancier. Son sommet est entraîné le long de la courbe du balancier, qui tourne dans un sens. Son bas est tenu par la tige de rayon, dont la courbe tourne dans l’autre sens. Un point situé à mi-hauteur de cette barre se déplace presque en ligne droite. La boîte de barres recopie le mouvement de ce point sur la tige de piston, en plus grand.",
    "Aucun jeu de tiges ne peut tracer ainsi une ligne parfaitement droite. La mesure Écart montre de combien la tige s’éloigne de la ligne, en millimètres. Essaie un débattement court, puis un long, et compare le pire écart. Choisis Fermé pour voir le cylindre comme on le voit de l’extérieur."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown ne montre que le bout du balancier et les barres. Le reste de la moitié du balancier, son pilier, le montant de la cheville fixe, le cylindre et le sol ont été ajoutés pour que l’ensemble tienne debout. Les barres sont dessinées sur la face avant du balancier seulement ; les vraies machines en avaient une paire, une de chaque côté. Les longueurs ont été mesurées sur le dessin, puis la barre arrière a été un peu déplacée pour que la ligne soit aussi droite que possible. Le balancier est balancé régulièrement, comme le ferait une manivelle avec un volant.",
  text: "Un parallélogramme couramment utilisé pour les machines à balancier fixes."
});
