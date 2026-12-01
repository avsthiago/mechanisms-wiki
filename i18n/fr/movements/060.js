M507.tr(60, {
  title: "Deux vitesses par courroies",
  lede: "Deux courroies venant de deux tambours peuvent faire tourner un arbre à deux vitesses. Une seule barre coulissante déplace les deux courroies à la fois. Une seule courroie entraîne à la fois, pendant que l’autre tourne sur une poulie folle.",
  alt: "Un arbre du haut porte un grand tambour à gauche et un petit tambour à droite. Chaque tambour entraîne une courroie vers une paire de poulies sur un arbre plus bas. Dans chaque paire, la poulie extérieure est folle et celle de l’intérieur est fixe. Une barre à deux fourches tient les deux courroies.",
  parts: {
    drive: { name: "Tambours", note: "Un grand tambour et un petit tambour fixés sur l’arbre du haut, entraînés par un moteur. Ils tournent toujours ensemble à la même vitesse." },
    out: { name: "Arbre du bas", note: "Il porte les deux poulies intérieures, qui lui sont fixées. Sa vitesse dépend de la courroie qui est sur sa poulie fixe." },
    belt: { name: "Courroies, fourche et poulies folles", note: "Une barre à deux fourches déplace les deux courroies à la fois. Les deux poulies extérieures sont folles. Une courroie sur l’une d’elles la fait seulement tourner seule." }
  },
  controls: { speed: { label: "Vitesse", options: { slow: "Lente", fast: "Rapide" } } },
  readouts: { d: "Tambours", l: "Arbre du bas" },
  how: [
    "L’arbre du haut porte un grand tambour et un petit tambour. Chaque tambour a sa propre courroie qui descend vers une paire de poulies. Dans chaque paire, la poulie extérieure est folle et celle de l’intérieur est fixée à l’arbre du bas.",
    "Une courroie fait avancer le bord de sa poulie aussi vite que le bord de son tambour. Le petit tambour entraîne une grande poulie, donc l’arbre du bas tourne plus lentement que les tambours. Le grand tambour entraîne une poulie de même taille, donc l’arbre du bas suit les tambours.",
    "Pour changer de vitesse, les deux courroies se déplacent d’une poulie vers la droite. Une courroie quitte sa poulie fixe pendant que l’autre y arrive, donc elles ne se gênent jamais. Essaie Lente, puis Rapide, et regarde l’arbre du bas."
  ],
  note: "Ce modèle est reconstruit d’après le dessin et la description de Brown. Les tailles, les paliers et le bâti sont inventés. Brown ne montre pas comment les courroies sont déplacées. Les deux bougent dans le même sens pour changer de vitesse, donc ici une barre à deux fourches les déplace ensemble.",
  values: {},
  text: "Pour transmettre deux vitesses au moyen de courroies. Il y a quatre poulies sur l’arbre du bas, les deux extérieures étant folles et les deux intérieures fixes. La courroie de gauche est montrée sur sa poulie folle, celle de droite sur sa poulie fixe ; un mouvement lent est par conséquent transmis à l’arbre du bas. Quand la courroie de droite est déplacée sur sa poulie folle, et celle de gauche sur sa poulie fixe, un mouvement plus rapide est transmis."
});
