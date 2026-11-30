M507.tr(443, {
  title: "Vis d’Archimède entraînée par le courant",
  lede: "Un long tube contenant une spirale est penché au-dessus d’un courant. Une roue à palettes à son bout bas tourne dans le courant, et fait tourner le tube aussi. L’eau grimpe le long de la spirale et se déverse en haut.",
  alt: "Un long tube incliné contenant une spirale, allant du haut à gauche jusqu’à un courant en bas à droite. Une roue à palettes est fixée autour du bout bas, dans l’eau. En haut à gauche, l’eau se déverse du tube dans un réservoir.",
  parts: {
    paddle: { name: "Roue à palettes", note: "Des planches plates autour du bout bas. Le courant pousse celles qui sont dans l’eau, et la roue fait tourner toute la vis." },
    screw: { name: "Spirale et axe", note: "Une fine lame en spirale autour d’un axe central. Elle tourne avec le tube et porte l’eau vers le haut." },
    tube: { name: "Tube", note: "Un tube transparent autour de la spirale. Son bout bas est dans l’eau." },
    mark: { name: "Marque rouge", note: "Regarde-la pour voir le tube tourner." }
  },
  controls: { flow: { label: "Vitesse du courant", options: { low: "Lente", high: "Rapide" } } },
  closed: "Tube",
  readouts: { rpm: "Vis", n: "Versées" },
  how: [
    "Le bout bas du tube est dans l’eau. Le courant pousse les palettes, donc la roue à palettes et le tube tournent ensemble. L’eau remplit la partie la plus basse du tube près de l’eau.",
    "La lame en spirale tourne avec le tube. Chaque poche d’eau se tient au fond du tube, et la lame qui tourne la fait avancer le long de la pente. Regarde les poches bleues monter, l’une après l’autre, jusqu’au bout haut. Là, elles se versent dans le réservoir.",
    "Essaie Lente, puis Rapide. Compte combien de poches sont versées dans le même temps. Choisis Fermé pour voir le tube tel qu’il est vraiment, pas transparent."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Les deux paliers et leurs poteaux, le réservoir, le lit du courant et l’eau ont été inventés. Le dessin de Brown montre une poignée au-dessus du bout haut ; elle est omise. Le nombre de tours de la spirale, le nombre de palettes et les vitesses sont choisis pour avoir l’air justes. Les poches sont dessinées en taches d’eau, sans être calculées d’après un vrai débit.",
  text: "Application de la vis d’Archimède à l’élévation de l’eau, le courant d’alimentation étant la force motrice. L’arbre oblique de la roue est traversé par un passage en spirale, dont le bout inférieur est plongé dans l’eau, et le courant, agissant sur la roue à son extrémité inférieure, produit sa rotation, par laquelle l’eau est conduite vers le haut sans interruption à travers le passage en spirale et déversée au sommet."
});
