M507.tr(29, {
  title: "Roue à disque en spirale",
  lede: "Un disque avec une spirale en relief sur sa face fait tourner une roue dentée sur un arbre à angle droit avec lui. Chaque tour du disque fait avancer la roue d’une seule dent. C’est une façon simple de faire entraîner un arbre très lent par un arbre rapide.",
  alt: "Un grand disque vertical avec une nervure en spirale en relief sur sa face avant. Une roue dentée sur un arbre vertical se tient devant le disque, à droite, ses dents du bas dans la spirale.",
  parts: {
    disc: { name: "Disque", note: "La roue motrice. Elle tourne sur un arbre qui pointe droit vers toi." },
    thread: { name: "Filet en spirale", note: "Une nervure en relief qui s’enroule à partir du milieu. Là où elle passe devant la roue dentée, elle s’éloigne du centre quand le disque tourne, et pousse une dent." },
    gear: { name: "Roue dentée", note: "Un engrenage ordinaire. Une de ses dents est dans la spirale. Regarde la dent rouge avancer d’un cran à chaque tour du disque." },
    shaft: { name: "Arbre mené", note: "L’arbre lent que la roue dentée fait tourner. Il est vertical, à angle droit avec l’arbre du disque." }
  },
  controls: { n: { label: "Taille de la roue dentée", options: { "12": "Petite", "20": "Moyenne", "30": "Grande" } } },
  readouts: { d: "Disque", g: "Roue dentée" },
  how: [
    "Regarde l’endroit où la spirale passe sous la roue dentée. Quand le disque tourne, la nervure y glisse vers l’extérieur, en s’éloignant du milieu. Elle pousse la dent devant elle, donc la roue dentée tourne lentement.",
    "La nervure est une spirale, donc en un tour du disque elle s’écarte de l’écart entre deux spires. Cet écart est le même que l’écart entre deux dents. Un tour du disque fait donc avancer la roue d’une dent. Quand la nervure arrive à son bout extérieur, son bout intérieur est déjà revenu attraper la dent suivante.",
    "Une roue avec plus de dents demande plus de tours du disque pour faire un tour complet. Essaie la petite roue, puis la grande. Compare combien de tours du disque chacune demande pour un tour de roue dentée."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Comme sur le dessin, la spirale fait un peu plus d’un tour, donc ses deux bouts se chevauchent à l’endroit où une dent passe le relais à la suivante. Le support, les paliers, les tailles et le nombre de dents sont inventés. Brown montre une roue dentée ; les deux autres tailles ont été ajoutées pour comparer.",
  values: { " turns": " tours" },
  text: "Transmission du mouvement de rotation d’un arbre à un autre à angle droit. Le filet en spirale de la roue à disque entraîne l’engrenage droit, en le faisant avancer de la distance d’une dent à chaque révolution."
});
