M507.tr(48, {
  title: "Manchon d’embrayage avec roue folle",
  lede: "Une roue dentée tourne tout le temps, mais l’arbre sur lequel elle est reste immobile. Pousse un embrayage coulissant contre la roue et l’arbre se met à tourner avec elle. Le moteur n’a jamais besoin de s’arrêter.",
  alt: "Un petit engrenage en haut entraîne un grand engrenage qui est libre sur un arbre. Une moitié d’embrayage à dents est fixée au grand engrenage. Une seconde moitié à dents glisse le long de l’arbre, poussée par un levier coudé en dessous.",
  parts: {
    drive: { name: "Pignon", note: "Le petit engrenage moteur en haut. Il ne cesse jamais de tourner." },
    loose: { name: "Roue folle", note: "Entraînée par le pignon. Elle n’est pas fixée à l’arbre, donc elle tourne seule. Une moitié de l’embrayage, avec des dents carrées appelées mâchoires, est fixée sur son côté." },
    clutch: { name: "Embrayage coulissant", note: "L’autre moitié de l’embrayage. Elle glisse le long de l’arbre sur une longue clavette, appelée languette, donc elle tourne toujours avec l’arbre." },
    out: { name: "Arbre", note: "L’arbre qui est entraîné. Regarde la bande sombre près de son bout droit." },
    lever: { name: "Levier", note: "Il pousse l’embrayage coulissant ou le retire. Une bague dans une gorge laisse l’embrayage tourner pendant que le levier le tient." }
  },
  controls: { clutch: { label: "Embrayage", options: { in: "Enclenché", out: "Débrayé" } } },
  readouts: { in: "Arbre moteur", out: "Arbre entraîné" },
  how: [
    "Un petit engrenage, appelé pignon, fait tourner le grand engrenage tout le temps. La roue est libre sur l’arbre, donc l’arbre reste immobile. Une moitié d’embrayage est fixée sur le côté de la roue et tourne avec elle.",
    "L’autre moitié glisse le long de l’arbre sur une longue clavette. Elle ne peut pas tourner sur l’arbre, seulement glisser. Pousse-la et ses mâchoires entrent entre celles de la moitié qui tourne. Alors la roue, l’embrayage et l’arbre tournent tous ensemble. Le grand engrenage tourne dans l’autre sens que le pignon, donc sa vitesse porte un signe moins.",
    "Essaie Enclenché et regarde les mâchoires. Elles attendent bout à bout que les creux arrivent, puis tombent dedans, et l’arbre saute d’un coup à pleine vitesse. Essaie Débrayé et l’arbre ralentit lentement."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown a dessiné des dents arrondies sur l’embrayage ; des mâchoires carrées sont employées ici. Sur le dessin, le pignon semble être à l’intérieur du bord du grand engrenage, donc ici il engrène sur le côté haut avant de la roue, ce qui a le même aspect de face. Les tailles, le nombre de dents, le support et la poignée ont été inventés.",
  values: {},
  text: "Manchon d’embrayage. Le pignon du haut donne un mouvement de rotation continu à l’engrenage du dessous, auquel est fixée une moitié de l’embrayage, et les deux tournent librement sur l’arbre. Quand on veut donner le mouvement à l’arbre, l’autre partie de l’embrayage, qui glisse sur une clavette ou languette fixée dans l’arbre, est poussée en prise par le levier."
});
