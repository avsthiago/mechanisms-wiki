M507.tr(501, {
  title: "Baromètre à mercure",
  lede: "Un tube de verre courbé contient une colonne de mercure, un métal liquide lourd. L’air qui appuie sur le bout ouvert soutient la colonne. Quand l’air appuie plus fort, la colonne monte, donc le tube montre les changements du temps.",
  alt: "Un grand tube de verre courbé en J. La longue branche est fermée en haut et a une échelle à côté de son bout haut. La courte branche est ouverte en haut. Le mercure remplit la courbe et monte bien plus haut dans la longue branche que dans la courte.",
  parts: {
    tube: { name: "Tube de verre", note: "Un tube courbé en J. Le long côté est fermé en haut et le côté court est ouvert à l’air." },
    mercury: { name: "Mercure", note: "Un métal liquide, plus de treize fois plus lourd que l’eau. Au-dessus, en haut du long côté, il n’y a pas d’air du tout." },
    scale: { name: "Échelle", note: "Des repères pour lire la hauteur de la colonne, en centimètres de mercure." }
  },
  controls: { air: { label: "Pression de l’air", unit: " hPa", presets: { "700": "Sommet de montagne", "965": "Tempête", "1013": "Normale", "1040": "Beau temps" } } },
  readouts: { p: "Air", h: "Colonne" },
  how: [
    "Regarde les deux surfaces du mercure. Celle du côté court est ouverte à l’air, et l’air appuie dessus. Celle du long côté n’a rien au-dessus, pas même de l’air. Alors l’air pousse le mercure autour de la courbe et le long du long côté.",
    "Le mercure monte jusqu’à ce que son poids équilibre la poussée de l’air. Un jour normal, il faut environ 760 mm de mercure, mesurés de la surface basse à la surface haute. Quand l’air pousse plus fort, la colonne grandit, et quand il pousse moins, elle baisse. Une pression qui baisse annonce souvent de la pluie.",
    "Les deux surfaces bougent, de la même quantité en sens contraires. Donc les repères de l’échelle sont deux fois moins espacés que de vrais centimètres. Essaie Tempête, puis Beau temps. Puis essaie Sommet de montagne, où il y a bien moins d’air au-dessus de toi."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Il est dessiné à l’échelle, donc les changements du temps ne bougent le mercure que très peu. La planche, les pinces et la largeur du tube sont inventées, et le bout ouvert est montré avec un couvercle de tissu. L’échelle de Brown est en pouces ; celle-ci est en centimètres.",
  values: {},
  keep: ["hPa"],
  text: "Baromètre à mercure. La longue branche du tube courbé, contre laquelle est marquée l’échelle en pouces, est fermée en haut, et la plus courte est ouverte à l’atmosphère, ou simplement couverte d’une matière poreuse. La colonne de mercure dans la longue branche, d’où l’air a été extrait, est soutenue par la pression de l’air sur la surface de celle de la branche courte, et monte ou descend selon que la pression de l’atmosphère varie. Le baromètre à cadran d’autrefois se compose d’un tube semblable fixé au dos d’un cadran, et d’un flotteur introduit dans la branche courte du tube, et relié par une crémaillère et un pignon, ou par une corde et une poulie, à l’axe de l’aiguille."
});
