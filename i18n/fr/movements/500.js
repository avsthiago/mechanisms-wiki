M507.tr(500, {
  title: "Manomètre de Magdebourg",
  lede: "La pression pousse un mince disque de métal vers le haut d’une toute petite quantité. Un levier et deux engrenages transforment cette minuscule poussée en un grand balayage de l’aiguille.",
  alt: "Manomètre vu de face. Un disque ondulé en bas pousse une tige vers le haut contre un secteur denté, qui fait tourner un pignon portant l’aiguille au-dessus d’un cadran.",
  parts: {
    A: { name: "Disque", note: "Un mince disque de métal ondulé, tenu serré sur son pourtour. Le liquide ou le gaz pousse dessus par en dessous." },
    rod: { name: "Tige de poussée", note: "Transmet la poussée du disque jusqu’au secteur denté." },
    e: { name: "Secteur denté", note: "Une tranche de grand engrenage. Il bascule sur une cheville près du bas." },
    out: { name: "Pignon et aiguille", note: "Un petit engrenage avec l’aiguille fixée dessus. Le secteur le fait tourner." },
    dial: { name: "Cadran", note: "L’échelle sur laquelle l’aiguille se déplace, de 0 à 10." }
  },
  controls: { pressure: { label: "Pression", unit: " sur 10", presets: { "0": "Vide", "5": "Moitié", "10": "Plein" } } },
  readouts: { p: "Pression", s: "Rotation du secteur", o: "Rotation de l’aiguille" },
  how: [
    "Le liquide ou le gaz à mesurer est admis sous le disque. Le disque est tenu sur tout son pourtour, donc seul le milieu peut bouger. Plus de pression le fait bomber davantage. Les ondes du métal le rendent élastique, donc il revient quand la pression baisse.",
    "Ce bombement est bien trop petit pour être vu. Alors une tige le transmet à un levier avec des dents d’engrenage au bout, appelé secteur. Les dents sont bien plus loin de la cheville que la tige, donc elles bougent bien plus.",
    "Ensuite les engrenages agrandissent encore le mouvement. Le secteur est une tranche de grand engrenage, et il fait tourner un petit engrenage sur l’axe de l’aiguille. Le petit engrenage a bien moins de dents, donc l’aiguille tourne bien plus loin que le secteur ne bascule. Un petit balancement envoie l’aiguille presque tout le tour du cadran."
  ],
  note: "Ce modèle est reconstruit d’après la description de Brown. Le disque bouge bien plus ici que dans un vrai manomètre, pour que tu le voies. Le boîtier, les tailles, le nombre de dents et l’échelle de 0 à 10 sont inventés.",
  values: {}
});
