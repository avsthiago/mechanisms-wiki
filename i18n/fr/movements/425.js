M507.tr(425, {
  title: "Machine rotative à excentrique",
  lede: "Cette machine à vapeur n’a pas de piston qui monte et descend. Un piston rond est placé hors du centre de l’arbre et touche la paroi du cylindre en un seul endroit. La vapeur pousse un côté et fait tourner l’arbre sans arrêt.",
  alt: "Un cylindre rond sur un pied, dessiné sans son couvercle avant. À l’intérieur, un grand disque orange est monté hors du centre sur un arbre et touche la paroi en bas. Une plaque jaune descend d’une longue fente en haut et repose sur le disque, entre deux tuyaux.",
  parts: {
    case: { name: "Cylindre", note: "L’enveloppe ronde avec un tuyau de chaque côté du haut. Elle ne bouge pas. Le couvercle avant est enlevé pour que tu voies l’intérieur." },
    piston: { name: "Piston", note: "Un disque rond fixé hors du centre sur l’arbre. Regarde sa bande rouge. Il touche toujours la paroi en un seul endroit, et cet endroit fait le tour." },
    gate: { name: "Plaque coulissante", note: "Une plaque qui glisse de haut en bas dans une fente entre les deux tuyaux. Elle repose sur le piston et sépare la vapeur neuve de la vapeur usée." }
  },
  controls: { steam: { label: "La vapeur entre par le", options: { left: "Tuyau de gauche", right: "Tuyau de droite" } } },
  readouts: { rpm: "Arbre", lift: "Plaque soulevée" },
  closed: "Cylindre",
  how: [
    "Regarde le piston orange. L’arbre ne passe pas par son milieu, donc le piston tourne hors du centre. Il touche toujours la paroi du cylindre en un seul endroit, et cet endroit fait le tour de la paroi.",
    "Une plaque jaune descend du haut et repose sur le piston. La plaque et l’endroit de contact partagent l’espace en deux pièces. La vapeur arrive à côté de la plaque et remplit une pièce, montrée par des points bleu foncé. Elle ne peut pas passer la plaque, donc elle pousse le piston. Les points pâles dans l’autre pièce sont de la vapeur usée, qui part par l’autre tuyau.",
    "La plaque doit monter et descendre une fois à chaque tour pour laisser passer le piston sous elle. L’indicateur montre de combien elle est soulevée. Maintenant, laisse entrer la vapeur par le tuyau de gauche. Les pièces s’échangent et l’arbre tourne dans l’autre sens. Choisis Fermé pour voir la machine comme elle est de l’extérieur."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Le couvercle avant est enlevé, et la vapeur est dessinée en petites boules bleues pour que tu la voies bouger. Brown ne montre pas ce qui maintient la plaque sur le piston, donc ici elle le suit simplement. Les dimensions, la forme du pied et le choix du tuyau ont été inventés.",
  text: "Une des nombreuses formes de machine rotative. A est le cylindre, que l’arbre B traverse en son centre. Le piston C est simplement un excentrique calé sur l’arbre et travaillant au contact du cylindre en un point. L’admission et l’évacuation de la vapeur se font comme l’indiquent les flèches, et la pression de la vapeur sur une face du piston produit sa rotation et celle de l’arbre. La butée coulissante D, entre les lumières d’admission et d’évacuation, s’efface devant le piston pour le laisser passer."
});
