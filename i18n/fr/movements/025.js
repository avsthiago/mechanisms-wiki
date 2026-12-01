M507.tr(25, {
  title: "Engrenages coniques",
  lede: "Deux roues aux dents inclinées font tourner le mouvement autour d’un angle. Ici, un arbre vertical entraîne un arbre horizontal. Quand les deux roues ont la même taille, on les appelle engrenages à équerre.",
  alt: "Un engrenage conique sur un arbre vertical engrène avec un engrenage conique sur un arbre horizontal, à angle droit. L’arbre vertical pend à un bras d’un support en L, et l’arbre horizontal finit contre le montant du support, avec une aiguille rouge près de son bout.",
  parts: {
    drive: { name: "Roue motrice", note: "Sur l’arbre vertical. C’est elle qui entraîne. La bande foncée sur son arbre montre qu’elle tourne." },
    driven: { name: "Roue menée", note: "Ses dents inclinées entrent dans les dents de la roue motrice, à angle droit avec elle." },
    out: { name: "Arbre mené", note: "L’arbre horizontal, tourné par la roue menée. Regarde l’aiguille rouge pour voir sa vitesse." }
  },
  controls: { pair: { label: "Tailles des roues", options: { mitre: "Égales (à équerre)", down: "La grande entraîne la petite", up: "La petite entraîne la grande" } } },
  readouts: { in: "Vertical", out: "Horizontal" },
  how: [
    "Chaque roue est taillée en pente, comme une tranche coupée sur le côté d’un cône. Les dents de l’une entrent dans les dents de l’autre là où les deux pentes se touchent. L’arbre vertical fait donc tourner l’arbre horizontal, à angle droit avec lui.",
    "Imagine chaque pente prolongée vers l’intérieur jusqu’à une pointe. Les deux pointes se rejoignent au même endroit, là où les deux arbres se croiseraient. C’est ce qui permet aux dents de rouler en douceur l’une sur l’autre. Des roues égales ont chacune une pente d’un demi-angle droit, comme les bouts coupés qui se rejoignent dans le coin d’un cadre de tableau. Cette coupe s’appelle une coupe à équerre.",
    "Avec des roues égales, les deux arbres tournent à la même vitesse. Une grande roue qui en entraîne une deux fois plus petite la fait tourner deux fois plus vite. Essaie Égales, puis La grande entraîne la petite, puis La petite entraîne la grande, et regarde l’aiguille rouge."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown dessine une paire de tailles à peu près égales. Le support, les tailles, le nombre de dents et les deux paires inégales sont inventés.",
  text: "Engrenages coniques. Ceux de diamètres égaux sont appelés « engrenages à équerre »."
});
