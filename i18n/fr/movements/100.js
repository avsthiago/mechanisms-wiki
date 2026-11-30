M507.tr(100, {
  title: "Manivelle à retour rapide",
  lede: "Une manivelle ronde tourne à vitesse constante, et son bouton glisse dans une longue rainure d’un bras oscillant. Le bras pousse un coulisseau vers le bas lentement et le ramène vers le haut vite. Un étau-limeur coupe pendant la course lente et perd le moins de temps possible au retour.",
  alt: "Un disque de manivelle en bas à gauche, avec un bouton rouge qui glisse dans la longue rainure d’un bras. Le bras oscille sur un pivot à droite. Une barre pend du bout court du bras et porte un coulisseau vertical. Le coulisseau glisse entre deux rails, au-dessus d’un bloc de métal.",
  parts: {
    crank: { name: "Manivelle", note: "Un disque avec un bras court. Il tourne à vitesse constante et c’est la seule pièce entraînée." },
    pin: { name: "Bouton de manivelle", note: "Le bouton rouge au bout du bras de manivelle. Il glisse le long de la rainure. Regarde-le faire le tour, et vois à quelle vitesse va le coulisseau quand il est de chaque côté." },
    arm: { name: "Bras à rainure", note: "Un long bras avec une rainure. Il oscille sur son pivot, toujours dirigé vers le bouton. Le bouton glisse de haut en bas dans la rainure en passant." },
    link: { name: "Barre de liaison", note: "Une barre qui relie le bout court du bras au coulisseau." },
    ram: { name: "Coulisseau", note: "Il glisse de haut en bas entre deux rails. L’outil à son bout coupe le bloc en dessous pendant la course lente." }
  },
  controls: { r: { label: "Longueur de la manivelle", presets: { "30": "Courte", "55": "Moyenne", "72": "Longue" } } },
  readouts: { x: "Coulisseau", s: "Course", v: "Vitesse" },
  values: { "Returning": "Retour", "Cutting": "Coupe" },
  how: [
    "La manivelle tourne à vitesse constante. Son bouton rouge glisse le long de la rainure et entraîne le bras d’un côté à l’autre. Le bout court du bras déplace le coulisseau de haut en bas par la barre de liaison.",
    "Le bouton passe la plus grande partie de chaque tour du côté éloigné de la manivelle, loin du pivot. Là, il met longtemps à faire osciller le bras. C’est la course de coupe, lente. Une courte partie seulement de chaque tour se passe du côté proche. Là, le bras oscille vite et le coulisseau revient d’un bond. La manivelle ne change jamais de vitesse, seul le bras en change.",
    "Une manivelle plus longue fait osciller le bras plus loin et rend les deux courses plus inégales. Essaie Courte, puis Longue, et regarde comment la vitesse affichée change entre les deux courses."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown ne montre que la manivelle, le bras à rainure et le début d’une tige. Les dimensions, la plaque de fond, la barre de liaison, le coulisseau, ses rails et le bloc de métal sont inventés. Le coulisseau est dessiné droit pour que la barre le pousse en ligne droite. Un vrai étau-limeur le pose à plat. Les manivelles plus courte et plus longue ont été ajoutées pour comparer.",
  text: "Mouvement de manivelle à retour rapide, applicable aux étaux-limeurs."
});
