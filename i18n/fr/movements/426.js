M507.tr(426, {
  title: "Machine rotative à pistons coulissants",
  lede: "La vapeur fait tourner un moyeu rond dans une enveloppe à deux bosses. Deux pistons plats glissent dans le moyeu et en sortent pour toujours atteindre la paroi. La vapeur pousse les deux pistons en même temps, donc l’arbre est entraîné régulièrement.",
  alt: "Une enveloppe sur un pied, sans son couvercle avant. Un moyeu rond bleu au milieu touche l’enveloppe à gauche et à droite. Deux barres orange sortent du moyeu, l’une vers le haut dans une chambre courbe et l’autre vers le bas dans une autre. Deux tuyaux arrivent de chaque côté.",
  parts: {
    case: { name: "Cylindre", note: "L’enveloppe. Elle gonfle au-dessus et au-dessous du moyeu, et se resserre pour toucher le moyeu à gauche et à droite. Ces deux points de contact ne bougent pas et bloquent la vapeur." },
    hub: { name: "Moyeu", note: "Un bloc rond fixé sur l’arbre. Regarde sa bande rouge. Deux rainures creusées dedans tiennent les pistons." },
    vane: { name: "Pistons coulissants", note: "Deux barres plates qui glissent dans des rainures du moyeu. Chacune sort pour atteindre la paroi et rentre pour passer les points de contact." }
  },
  controls: { steam: { label: "La vapeur du haut entre par le", options: { left: "Tuyau de gauche", right: "Tuyau de droite" } } },
  readouts: { rpm: "Arbre", out: "Piston sorti" },
  closed: "Cylindre",
  how: [
    "Regarde les deux chambres courbes, une au-dessus du moyeu et une au-dessous. Un piston orange se tient en travers de chaque chambre comme une porte. La vapeur arrive derrière le piston, montrée par des points bleu foncé, et le pousse. Les points pâles devant lui sont de la vapeur usée qui s’en va.",
    "À gauche et à droite, l’enveloppe se resserre jusqu’à toucher le moyeu. La vapeur ne peut pas passer là. Mais les pistons doivent passer, donc ils rentrent dans le moyeu. Une fois passés, ils ressortent dans la chambre suivante.",
    "Chaque chambre a son propre tuyau d’arrivée et son propre tuyau de sortie. Les deux pistons sont donc poussés en même temps, de part et d’autre de l’arbre. Regarde de combien un piston dépasse en tournant. Puis échange les tuyaux et l’arbre tourne dans l’autre sens. Choisis Fermé pour voir la machine comme elle est de l’extérieur."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Le couvercle avant est enlevé, et la vapeur est dessinée en petites boules bleues pour que tu la voies bouger. Brown ne montre pas ce qui pousse les pistons contre la paroi, donc ici ils la suivent simplement. Pendant un instant, quand un piston passe devant l’embouchure d’un tuyau, rien ne sépare les deux tuyaux de cette chambre. Les tuyaux droits, la courbe exacte de la paroi, les dimensions et le choix du tuyau ont été inventés.",
  text: "Une autre forme de machine rotative, dans laquelle il y a deux butées fixes D, D, à l’intérieur du cylindre, et où les deux pistons A, A, pour pouvoir passer les butées, glissent radialement dans des rainures du moyeu C de l’arbre principal B. La vapeur agit sur les deux pistons à la fois pour produire la rotation du moyeu et de l’arbre. L’admission et l’évacuation sont indiquées par des flèches."
});
