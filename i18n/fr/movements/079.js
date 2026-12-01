M507.tr(79, {
  title: "Deux cliquets sur des bras oscillants",
  lede: "Une tige glisse d’avant en arrière, et une roue dentée tourne dans un seul sens sans s’arrêter longtemps. Deux bras se partagent le travail. L’un pousse la roue pendant que l’autre revient chercher une nouvelle prise.",
  alt: "Une grande roue avec une couronne de dents inclinées sur sa face avant. Deux bras oscillent sur l’arbre de la roue, l’un au-dessus et l’autre en dessous. Chaque bras porte un petit doigt qui repose sur les dents. Deux bielles relient les extrémités des bras à une tige coulissante à droite.",
  parts: {
    rod: { name: "Tige coulissante", note: "Elle glisse à gauche et à droite entre deux galets. Son extrémité rejoint les deux bielles." },
    wheel: { name: "Roue à rochet", note: "Ses dents se dressent sur sa face avant, chacune formant une pente avec un dos raide. Regarde la bande rouge : elle ne tourne jamais que dans un sens." },
    pawl: { name: "Cliquets", note: "Un cliquet est un petit doigt qui repose sur les dents. Il pousse contre une face raide dans un sens et glisse sur les pentes dans l’autre. Il devient rouge pendant qu’il pousse." },
    arms: { name: "Bras oscillants", note: "Deux bras qui oscillent librement sur l’arbre de la roue. Chacun porte un cliquet près de son extrémité." },
    links: { name: "Bielles", note: "Elles relient la tige aux extrémités des bras. Quand la tige va vers la droite, elles rapprochent les bras. Quand elle va vers la gauche, elles les écartent." }
  },
  controls: { stroke: { label: "Course de la tige", presets: { "12": "Minime", "36": "Courte", "80": "Longue" } } },
  speed: { label: "Vitesse de la tige", unit: " par min" },
  readouts: { in: "Tige", out: "Roue" },
  how: [
    "La tige glisse vers la droite. Les deux bielles tirent sur les extrémités des bras. Le bras du haut descend et le bras du bas monte. Le cliquet du haut attrape une face raide de dent et fait tourner la roue. Le cliquet du bas remonte les pentes en arrière et saute par-dessus.",
    "Puis la tige glisse vers la gauche. Maintenant les bras s’écartent. Le cliquet du bas attrape une dent et pousse, et le cliquet du haut glisse en arrière. Chaque cliquet pousse donc à une course et se repose à l’autre. La roue tourne tout le temps dans le même sens, avec seulement une courte pause quand la tige change de sens.",
    "Regarde quel cliquet devient rouge. Essaie Minime. Les bras oscillent de moins d’une dent, donc les cliquets n’atteignent jamais une nouvelle dent et la roue reste immobile. Puis essaie Courte et Longue, et compte les dents qui passent à chaque course."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Les galets qui guident la tige, la plaque dressée, le support, la forme des cliquets et le nombre de dents ont été inventés. Une vraie roue continuerait un peu sur son élan entre les poussées. Ici elle s’arrête aussitôt.",
  values: { " turns": " tours" },
  text: "Le mouvement rectiligne alternatif de la tige, B, produit un mouvement rotatif presque continu de la roue à rochet, A, par les cliquets fixés aux extrémités des bras radiaux oscillants, C, C."
});
