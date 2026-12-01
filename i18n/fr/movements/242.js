M507.tr(242, {
  title: "Frein à sangle",
  lede: "Une sangle entoure une roue, et un levier la serre. Plus tu tires fort sur le levier, plus la sangle serre et plus la roue ralentit. Les grues s’en servent pour retenir une lourde charge qui descend.",
  alt: "Une grande roue sur un arbre court, avec une sangle plate enroulée autour de sa jante. Les deux bouts de la sangle sont fixés à un levier qui dépasse vers la droite. Une bande rouge marque la roue.",
  parts: {
    wheel: { name: "Roue de frein", note: "La roue qu’il faut ralentir. Regarde la bande rouge pour voir à quelle vitesse elle tourne." },
    strap: { name: "Sangle", note: "Une bande plate autour de la roue. Quand elle est bien tendue, elle frotte sur la jante et ralentit la roue." },
    lever: { name: "Levier", note: "Il tourne sur une cheville fixe. Les deux bouts de la sangle y sont attachés, près de cette cheville." }
  },
  controls: { pull: { label: "Traction sur le levier", presets: { 0: "Lâcher", 30: "Légère", 75: "Forte" } } },
  speed: { label: "Vitesse de la roue, sangle desserrée", unit: "tr/min" },
  readouts: { w: "Roue", t: "Tension de la sangle" },
  how: [
    "La roue tourne et la sangle l’entoure. La sangle a deux bouts. Tous deux sont fixés au levier, de chaque côté de sa cheville. Quand tu tires vers le bas le bout du levier, le levier tourne autour de sa cheville.",
    "En tournant, le levier déplace les deux chevilles, et la sangle devient trop courte pour la boucle qu’elle doit faire. Elle serre la roue. Le frottement entre la sangle et la jante retient la roue. Une traction plus forte donne un serrage plus fort.",
    "Essaie Lâcher, puis Légère, puis Forte. Avec une traction légère, la roue ralentit seulement. Avec une traction forte, elle s’arrête. Lâche encore et elle reprend de la vitesse."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown montre seulement la roue, la sangle et le levier. Le support, la cheville sur laquelle tourne le levier, l’arbre et les dimensions ont été inventés. Il faut bien que quelque chose fasse tourner la roue, donc le modèle la pousse régulièrement, comme le ferait une charge qui descend. La façon dont la roue ralentit est une estimation simple, pas une mesure.",
  values: {},
  text: "Un frein employé dans les grues et les machines de levage. En tirant vers le bas l’extrémité du levier, on rapproche les extrémités de la sangle du frein, et la sangle se resserre sur la roue du frein."
});
