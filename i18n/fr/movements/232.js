M507.tr(232, {
  title: "Cliquet levé et roue dentée",
  lede: "Une longue poignée bascule de haut en bas. En la levant, on sort d’abord un petit crochet, appelé cliquet, des dents. En l’abaissant, on fait tomber le crochet dans un creux et il entraîne la roue. Faire basculer la poignée fait donc tourner la roue par crans.",
  alt: "Une grande roue à dents carrées. Une haute plaque plate se dresse au-dessus du milieu de la roue. Une longue poignée horizontale part de la plaque vers la droite. Une fine tige monte de la poignée jusqu’à un crochet courbe en haut à droite de la roue. La pointe du crochet se trouve entre deux dents.",
  parts: {
    wheel: { name: "Roue à rochet", note: "Une roue à dents carrées, appelée roue à rochet. Elle ne bouge que lorsque le crochet pousse une dent. La bande sombre montre de combien elle a tourné." },
    arm: { name: "Poignée", note: "La longue poignée que tu fais basculer. Elle est reliée à la plaque par une cheville et peut s’incliner un peu avant de faire bouger la plaque." },
    plate: { name: "Plaque et tige", note: "La haute plaque tourne sur l’arbre même de la roue. La tige relie la poignée au crochet, donc incliner la poignée lève ou fait tomber le crochet." },
    pawl: { name: "Cliquet", note: "Le crochet courbe, articulé en haut de la plaque. Regarde la dent à son bout : elle sort d’un creux, passe sur les dents, tombe dans un creux et tire." }
  },
  controls: { swing: { label: "Basculement de la poignée", unit: "°", presets: { 20: "Trop court", 30: "Juste bien", 50: "Large" } } },
  speed: { label: "Basculements", unit: " par min" },
  readouts: { arm: "Poignée", wheel: "Roue" },
  how: [
    "Fais basculer la poignée de haut en bas. Elle est fixée à une haute plaque qui tourne sur le même arbre que la roue. En haut de la plaque, un crochet courbe, le cliquet, repose avec sa pointe entre deux dents.",
    "Quand tu lèves la poignée, elle s’incline d’abord un peu sur sa cheville. La tige sort alors la pointe du creux. En levant encore, toute la plaque bascule en arrière, et le crochet passe sur les dents. Quand tu abaisses la poignée, elle s’incline d’abord en sens inverse et la pointe tombe dans un creux. En abaissant encore, elle entraîne la plaque et la roue vers l’avant.",
    "Essaie un basculement court. La poignée s’incline et le crochet se lève, mais la plaque ne bascule jamais assez loin pour atteindre le creux suivant, donc la roue ne bouge pas. Essaie le basculement moyen, puis un large, et regarde la roue gagner plus de dents à chaque basculement."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Les chevilles, les butées qui limitent l’inclinaison de la poignée, la planche, le socle, les dimensions et le nombre de dents ont été inventés. La dent carrée au bout du crochet a été inventée aussi. Elles ont été choisies pour que la dent se dégage vraiment des dents, revienne en arrière et tombe dans un creux. Le dessin montre deux tiges. Ici, il n’y en a qu’une. La roue est maintenue immobile entre les poussées, comme un petit frottement le ferait dans une vraie machine.",
  values: { " tooth": " dent", " teeth": " dents" },
  text: "Un mouvement circulaire intermittent est communiqué à la roue dentée par la vibration du bras B. Quand le bras B est levé, le cliquet C est sorti d’entre les dents de la roue et, se déplaçant en arrière sur la circonférence, retombe entre deux dents lorsqu’on abaisse le bras, et entraîne avec lui la roue."
});
