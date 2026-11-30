M507.tr(373, {
  title: "Essai de frottement de Roberts",
  lede: "Un chariot chargé repose sur une grande roue qui tourne, relié à un dynamomètre à ressort avec un cadran. Le cadran montre à quel point la roue entraîne le chariot. Il prouve que la traction dépend de la charge, pas de la vitesse.",
  alt: "Une grande roue à rayons sur un bâti en bois, tournée par une courroie sur une plus petite poulie devant elle. Un petit chariot à quatre roues plein de bûches repose sur le dessus de la grande roue. Une tige part du chariot jusqu’à un cadran rond avec une aiguille, posé sur une étagère fixée à un montant.",
  parts: {
    wheel: { name: "Grande roue", note: "Elle tourne sous le chariot comme une route en mouvement. Son sommet se déplace vers la gauche." },
    drive: { name: "Courroie et poulies", note: "La petite poulie fait tourner la grande poulie par la courroie. La grande poulie est fixée à la grande roue." },
    wagon: { name: "Chariot", note: "Il reste en place pendant que ses roues tournent sur la grande roue. Plus la grande roue va vite, plus elles tournent vite." },
    load: { name: "Charge", note: "Des bûches empilées dans le chariot. Une lourde charge appuie plus fort les roues du chariot sur leurs essieux et sur la grande roue." },
    rod: { name: "Tige", note: "Elle retient le chariot. Elle tire sur un cordon à l’intérieur du cadran." },
    dial: { name: "Cadran à ressort", note: "Un ressort en spirale à l’intérieur s’enroule quand la tige tire. Regarde l’aiguille rouge pour lire la traction." }
  },
  controls: { load: { label: "Charge du chariot", options: { light: "Légère", heavy: "Lourde" } } },
  speed: { label: "Grande roue" },
  readouts: { v: "Vitesse de la jante", f: "Traction du ressort" },
  how: [
    "La courroie fait tourner la grande roue, et son sommet passe sous les roues du chariot. Les roues du chariot tournent, mais le chariot n’avance pas. La tige le retient.",
    "Les roues ne roulent jamais sans frottement. Leurs essieux frottent et leurs jantes s’écrasent un peu. La grande roue entraîne donc le chariot vers la gauche. La tige tire en arrière sur un ressort dans le cadran, et l’aiguille montre avec quelle force.",
    "Accélère la grande roue ou ralentis-la, et regarde l’aiguille. Elle reste où elle est. Passe maintenant à une charge lourde. L’aiguille tourne tout de suite, car la traction augmente avec le poids, pas avec la vitesse."
  ],
  note: "Ce modèle est reconstruit d’après le dessin et la description de Brown. La petite poulie motrice et sa manivelle, le cordon dans le cadran, les dimensions et la force avec laquelle la roue entraîne le chariot ont été inventés. Brown dessine une vis traversant le montant derrière le cadran ; elle est omise. Les pieds inclinés du bâti sont dessinés droits.",
  values: {},
  text: "Dispositif de Roberts pour prouver que le frottement d’une voiture à roues n’augmente pas avec la vitesse, mais seulement avec la charge. Un chariot chargé est porté par la surface d’une grande roue, et relié à un indicateur construit avec un ressort en spirale, pour montrer la force nécessaire pour maintenir la voiture immobile quand la grande roue est mise en mouvement. On a constaté que la différence de vitesse ne produisait aucune variation de l’indicateur, mais que la différence de poids en produisait aussitôt une."
});
