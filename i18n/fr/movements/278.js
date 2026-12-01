M507.tr(278, {
  title: "Frein de sécurité de monte-charge",
  lede: "Une plate-forme de levage monte et descend entre deux montants garnis de dents de scie. Si sa corde casse, deux crochets, appelés cliquets d’arrêt, jaillissent dans les dents. La plate-forme ne tombe que d’un peu et reste alors suspendue en sécurité.",
  alt: "Deux hauts montants avec des dents de scie sur leur bord intérieur. Entre eux, un cadre de plate-forme est suspendu à une corde par une longue cheville. Un ressort courbe est placé sous le haut du cadre, et deux leviers coudés relient la cheville à deux courtes barres tournées vers les dents.",
  parts: {
    platform: { name: "Plate-forme", note: "La partie haute de la plate-forme de levage. Elle glisse de haut en bas entre les montants." },
    posts: { name: "Montants dentés", note: "Deux montants fixes avec des dents de scie sur leur bord intérieur. Chaque dent a un dessus plat où un cliquet peut se poser." },
    pin: { name: "Corde et cheville", note: "La corde est attachée à une longue cheville qui traverse le haut de la plate-forme vers le bas. Tant que la corde tire, la cheville reste en haut." },
    spring: { name: "Ressort", note: "Une bande d’acier courbée sous le haut de la plate-forme. Elle pousse la cheville vers le bas en permanence." },
    levers: { name: "Leviers coudés", note: "Chacun est un levier plié en coin, appelé levier coudé. Il tourne sur une cheville. Un bout est déplacé par la cheville, l’autre bout déplace un cliquet." },
    pawls: { name: "Cliquets d’arrêt", note: "Deux courtes barres qui retiennent la plate-forme. Elles glissent dans des fentes sur les côtés de la plate-forme. Regarde-les quand la corde casse." }
  },
  controls: { rope: { label: "Corde", options: { whole: "Entière", cut: "Cassée" } } },
  speed: { label: "Montée et descente", unit: " par minute" },
  readouts: { c: "Cliquets", d: "Chute" },
  how: [
    "La corde retient la plate-forme par une cheville. La cheville tire vers le haut contre un ressort courbe. Son bout du bas soutient les bouts intérieurs de deux leviers coudés. Ainsi les bouts extérieurs gardent les deux cliquets d’arrêt rentrés, loin des dents.",
    "Si la corde casse, plus rien ne tire la cheville vers le haut. Le ressort la pousse vers le bas. Les leviers tournent, et leurs bouts du bas poussent les cliquets d’arrêt sur les côtés, dans les dents. La plate-forme commence à tomber, mais chaque cliquet se pose sur le dessus plat de la dent suivante en dessous.",
    "La chute n’est jamais plus longue que l’écart entre deux dents. Essaie de casser la corde à différents moments et lis de combien elle tombe. Puis répare la corde et les cliquets d’arrêt rentrent."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Le plancher de la plate-forme, les supports qui portent les leviers et le sol ont été ajoutés. Les dimensions, l’écart des dents et la course de la plate-forme sont inventés. Dans le dessin, les bouts des leviers touchent simplement la cheville ; ici, ils glissent sur deux petites chevilles transversales dans des fentes, pour pouvoir pivoter.",
  values: { "pulled in": "rentrés", "pulling in": "en train de rentrer", "holding": "retiennent", "pushed out": "sortis", " cm": " cm" },
  text: "Frein de sécurité de C. R. Otis pour la plate-forme d’un appareil de levage. A sont les montants fixes, et B est la partie haute de la plate-forme qui travaille entre eux. La corde a, par laquelle la plate-forme est hissée, est attachée par une cheville b et un ressort c, et la cheville est reliée par deux leviers coudés à deux cliquets d, qui travaillent dans des rochets fixés aux montants A. Le poids de la plate-forme et la tension de la corde maintiennent les cliquets dégagés des rochets pendant la montée ou la descente de la plate-forme, mais si la corde casse, le ressort c presse vers le bas la cheville b et les bouts attachés des leviers, et ainsi presse les cliquets dans les rochets et arrête la descente de la plate-forme."
});
