M507.tr(131, {
  title: "Bras à rainure et secteur denté",
  lede: "Un disque qui tourne a une cheville qui glisse dans une longue rainure. La rainure est taillée dans un bras qui oscille d’un côté à l’autre. Le bras porte une partie d’engrenage, appelée secteur. Il pousse d’un côté à l’autre une barre droite à dents, appelée crémaillère.",
  alt: "Un disque rond avec une cheville rouge près de son bord. La cheville se trouve dans une longue rainure d’un bras qui pointe vers le haut et la droite. Le bras oscille sur un pivot sous le disque. Une pièce d’engrenage en forme d’éventail est jointe au bras et s’engrène avec une barre dentée posée en travers, en bas, sur une tige ronde.",
  parts: {
    disc: { name: "Disque", note: "Le disque rond tourne à vitesse constante. C’est la seule pièce qui est entraînée." },
    pin: { name: "Bouton de manivelle", note: "La cheville rouge sur le disque. Elle monte et descend dans la rainure en tournant. Regarde comment elle pousse le bras d’un côté puis de l’autre." },
    arm: { name: "Bras à rainure et secteur", note: "Le bras et l’éventail de dents ne forment qu’une seule pièce. Ils oscillent ensemble sur un seul pivot." },
    rack: { name: "Crémaillère", note: "La barre droite avec des dents, sur une tige ronde qui glisse dans deux blocs. Elle va et vient. Regarde la bande rouge sur la tige." }
  },
  controls: { r: { label: "Distance de la cheville au centre", presets: { "25": "Près", "40": "Moyenne", "54": "Loin" } } },
  readouts: { d: "Disque", a: "Secteur", x: "Crémaillère" },
  how: [
    "Le disque tourne sans cesse. Sa cheville rouge glisse le long de la rainure et pousse le bras vers la gauche, puis vers la droite. Le bras et le secteur oscillent ensemble, et les dents du secteur poussent les dents de la crémaillère.",
    "Le disque fait le tour complet, mais le bras ne fait que balancer d’un côté à l’autre. Donc la crémaillère ne tourne pas. Elle glisse dans un sens, puis revient. Plus la cheville est loin du centre du disque, plus le bras se balance largement, et plus la crémaillère glisse loin.",
    "Essaie Près, puis Loin. Regarde la bande rouge sur la tige, et vois jusqu’où elle va chaque fois."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. La plaque de fond, le socle, la cheville du pivot, les deux blocs qui tiennent la tige, les dimensions et le nombre de dents ont été inventés. Les fenêtres du secteur sont laissées de côté. Le choix de la distance de la cheville a été ajouté pour montrer ce qu’il change.",
  text: "En faisant tourner le disque qui porte le bouton de manivelle travaillant dans le bras à rainure, un mouvement rectiligne alternatif est communiqué à la crémaillère du bas par la vibration du secteur denté."
});
