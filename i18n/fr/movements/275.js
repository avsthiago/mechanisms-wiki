M507.tr(275, {
  title: "Vis sans fin et crémaillère",
  lede: "Une vis se dresse sur un arbre vertical à côté d’une barre droite à dents, appelée crémaillère. Quand la vis tourne, son filet pousse les dents et la crémaillère glisse vers le haut ou le bas dans le sens de sa longueur. Tourne la vis dans l’autre sens et la crémaillère revient.",
  alt: "Une haute barre plate, dentée sur son bord droit, se dresse à la verticale. À côté, le filet d’une vis s’enroule autour d’un arbre vertical, et ce filet s’engage entre les dents de la barre.",
  parts: {
    worm: { name: "Vis sans fin", note: "Une vis sur un arbre vertical, appelée vis sans fin. Elle tourne. Regarde la bande rouge sur son arbre." },
    rack: { name: "Crémaillère", note: "Une haute barre dont un bord est denté. Le filet se place entre ses dents. Elle glisse de haut en bas mais ne peut pas tourner. Regarde la marque rouge qu’elle porte." }
  },
  controls: { starts: { label: "Vis sans fin", options: { "1": "Un filet", "2": "Deux filets" } } },
  readouts: { t: "Vis sans fin", x: "Crémaillère" },
  speed: { label: "Vitesse de rotation", unit: " par minute" },
  how: [
    "La vis tourne sur son arbre. Le filet l’entoure comme le filet d’un boulon. Il se loge dans le creux entre deux dents de la crémaillère. Quand la vis tourne, le filet glisse le long de l’arbre, donc il pousse une dent et la crémaillère bouge.",
    "En un tour de vis, le filet avance de la distance qui sépare un filet du suivant. C’est la même distance que d’une dent à la suivante. Donc un tour fait avancer la crémaillère d’une dent. Une crémaillère est un bon moyen de changer une rotation en une poussée droite, lente et forte.",
    "La vis fait quelques tours dans un sens, puis quelques tours en sens inverse. Essaie un filet, puis deux filets. Avec deux filets, chaque tour fait avancer la crémaillère de deux dents. La vis tourne autant, mais la crémaillère va deux fois plus loin."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. La vis sans fin et la crémaillère sont comme dessinées. La plaque derrière, les deux paliers, le rail sur lequel glisse la crémaillère, les dimensions et le nombre de dents sont inventés. La vis tourne dans un sens puis dans l’autre parce que la crémaillère n’est pas infiniment longue. La vis à deux filets a été ajoutée pour comparer.",
  values: { " turns": " tours", " mm down": " mm vers le bas" },
  text: "Le mouvement de rotation de la vis sans fin donne un mouvement rectiligne à la crémaillère."
});
