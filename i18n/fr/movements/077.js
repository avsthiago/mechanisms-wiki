M507.tr(77, {
  title: "Levier à deux cliquets",
  lede: "Un levier balance d’avant en arrière à côté d’une roue munie d’une couronne de chevilles. Deux tiges pendent du levier et poussent les chevilles. L’une pousse à chaque balancement, donc la roue tourne presque tout le temps dans le même sens.",
  alt: "Une roue à quatre rayons avec une couronne de courtes chevilles près de son bord. À sa droite se dresse un levier vertical qui tourne sur une cheville près de son milieu. Deux tiges vont du levier à la roue, l’une depuis le dessus de la cheville et l’autre depuis le dessous, et chacune se termine par un bout en crochet parmi les chevilles.",
  parts: {
    lever: { name: "Levier", note: "Il balance de va-et-vient sur une cheville. Une tige est jointe au-dessus de la cheville et une en dessous, donc leurs bouts se déplacent en sens contraires." },
    wheel: { name: "Roue à chevilles", note: "Elle tourne sur son propre arbre. Une couronne de courtes chevilles dépasse de sa face. Regarde le rayon rouge pour voir qu’elle ne va jamais que dans un sens." },
    pawl: { name: "Cliquets", note: "Deux tiges avec un bout en crochet, appelées cliquets. Chaque bout pousse une cheville à un balancement et glisse en arrière sur les chevilles au suivant. Celui qui pousse devient rouge." }
  },
  controls: { swing: { label: "Débattement du levier", presets: { "15": "Minime", "40": "Moyen", "60": "Large" } } },
  speed: { label: "Vitesse de balancement", unit: " par min" },
  readouts: { lev: "Levier", turns: "Roue" },
  how: [
    "Le levier balance de va-et-vient sur sa cheville. La tige du haut est jointe au-dessus de la cheville et celle du bas en dessous. Quand une tige va vers la gauche, l’autre va vers la droite.",
    "Chaque tige se termine par un bout en crochet posé entre les chevilles. Un léger ressort le tient vers le bas. Quand une tige va vers la gauche, le devant plat de son bout pousse une cheville et fait tourner la roue. Quand elle va vers la droite, le dos incliné de son bout monte par-dessus les chevilles derrière lui et retombe dans le creux suivant. Pendant qu’une tige glisse en arrière, l’autre pousse. La roue tourne donc aux deux balancements, avec seulement une courte pause à chaque changement de sens du levier.",
    "La tige qui pousse devient rouge. Essaie Minime. Les bouts ne glissent plus en arrière au-delà d’une cheville, donc la roue bouge à peine. Puis essaie Large et regarde-la tourner presque sans s’arrêter."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown ne montre pas comment les tiges attrapent la roue. Ici, les cercles de son dessin sont de courtes chevilles, et chaque tige se termine par un bout en crochet qui tombe entre elles. L’anneau en relief sur lequel reposent les bouts, les ressorts, la plaque et la base, le nombre de chevilles et toutes les tailles ont été inventés.",
  values: { " turns": " tours" },
  text: "La vibration du levier, C, sur le centre ou point d’appui, A, produit un mouvement rotatif de la roue, B, au moyen des deux cliquets, qui agissent alternativement. C’est presque un mouvement continu."
});
