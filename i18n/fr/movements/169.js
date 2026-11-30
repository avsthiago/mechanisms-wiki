M507.tr(169, {
  title: "Manivelle, barre de liaison et bielle",
  lede: "Une manivelle qui tourne déplace une longue barre plate, appelée bielle. La barre pousse un levier d’avant en arrière. Une courte barre de liaison relie le bout éloigné de la barre à une seconde manivelle. La seconde manivelle n’est entraînée que par la barre de liaison, et pourtant elle tourne sans arrêt.",
  alt: "Une longue barre plate monte en pente d’un levier en bas à gauche à une courte barre de liaison en haut à droite. Une petite manivelle sur un arbre au milieu tient la barre par sa cheville. La barre de liaison se termine sur le bras d’une seconde manivelle à droite.",
  parts: {
    crank: { name: "Manivelle motrice", note: "La manivelle de l’arbre moteur. C’est la pièce que tu fais tourner. Sa cheville décrit un cercle, montré par les tirets." },
    pitman: { name: "Bielle", note: "La longue barre plate. La cheville de la manivelle motrice la tient près du milieu. Un bout balance le levier et l’autre bout fait osciller la barre de liaison." },
    link: { name: "Courte barre de liaison", note: "Une courte barre qui relie le bout de la bielle à la seconde manivelle. Regarde-la. Elle permet de faire tourner la seconde manivelle sans aucune fente." },
    second: { name: "Seconde manivelle", note: "Une manivelle de longueur fixe sur son propre arbre. La barre de liaison la fait tourner et elle tourne toute seule." },
    lever: { name: "Levier", note: "Le bras à gauche qui porte le travail. La bielle le balance de côté et d’autre." }
  },
  controls: { l: { label: "Longueur de la barre de liaison", options: { 90: "Comme sur le dessin", 120: "Plus longue" } } },
  readouts: { s: "Seconde manivelle", t: "Inclinaison de la bielle", x: "Bout du levier" },
  how: [
    "La cheville de la manivelle motrice décrit un cercle. Elle tient la longue barre près de son milieu, donc la barre glisse et s’incline quand la cheville bouge. Le bout gauche balance le levier. Le bout droit fait osciller la courte barre de liaison, et la barre de liaison fait tourner la seconde manivelle.",
    "La seconde manivelle ne tourne pas à un rythme régulier. Elle accélère et ralentit pendant que la manivelle motrice tourne régulièrement. C’est parce que la barre de liaison pousse la seconde manivelle sous un angle oblique qui change sans cesse.",
    "Essaie la barre de liaison plus longue et regarde la seconde manivelle. Sa vitesse change d’une autre façon, et la barre s’incline de la même façon."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. La plaque du fond, les arbres, les chevilles, l’épaisseur de chaque barre et la longueur du levier ont été inventés. Le pivot du levier est sous l’image et sa longueur a été choisie pour que le modèle tourne complètement sans se bloquer. La barre de liaison plus longue a été ajoutée pour comparer.",
  values: { " rpm": " tr/min" },
  text: "Une modification du n° 168, dans laquelle une barre de liaison sert à relier la bielle à la manivelle principale, supprimant ainsi la fente de ladite manivelle."
});
