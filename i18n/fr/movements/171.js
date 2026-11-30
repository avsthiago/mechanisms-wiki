M507.tr(171, {
  title: "Changement de marche d’une machine oscillante",
  lede: "Deux tiges, chacune menée par son propre excentrique, balancent une coulisse courbe. Un coulisseau dans la coulisse actionne un tiroir, et le tiroir commande la soupape de la machine. Mettre le coulisseau à un bout de la coulisse fait tourner la machine dans un sens, et le mettre à l’autre bout la fait tourner à l’envers.",
  alt: "En haut, un arbre porte deux disques ronds dans deux anneaux. Une tige pend de chaque anneau jusqu’aux bouts d’une coulisse courbe à fente. Une poignée sort de la coulisse à gauche. Une tige droite pend d’un coulisseau dans la fente jusqu’à une arche courbe à fente, autour d’un palier rond appelé tourillon. Deux montants verticaux guident l’arche, et un bras arrive de la gauche jusqu’à une cheville dans sa fente.",
  parts: {
    disc: { name: "Disques excentriques", note: "Deux disques ronds fixés sur l’arbre, chacun décentré. Ils tournent dans les anneaux et poussent les tiges de haut en bas." },
    rod: { name: "Barres d’excentrique", note: "Chaque tige a un anneau en haut qui entoure un disque. L’autre bout est attaché par une cheville à un bout de la coulisse." },
    link: { name: "Coulisse à fente", note: "Une barre courbe avec une fente dans sa longueur. Les deux tiges la balancent. La poignée à gauche la déplace de côté." },
    block: { name: "Coulisseau et tige", note: "Un coulisseau glisse dans la fente de la coulisse et porte une tige droite. Regarde-le. Il suit celle des deux tiges dont il est le plus proche." },
    slide: { name: "Glissière courbe", note: "Une arche autour du tourillon, avec une fente courbe. Elle monte et descend entre deux montants quand la tige la pousse." },
    arm: { name: "Bras de soupape", note: "Un bras sur l’arbre à bascule avec une cheville dans la fente de la glissière. La cheville monte et descend avec la glissière, et cela actionne la soupape." }
  },
  controls: { b: { label: "Coulisseau dans la fente", options: { "-1": "Bout gauche", 0: "Milieu", 1: "Bout droit" } } },
  readouts: { v: "Soupape", s: "Course", d: "Machine" },
  how: [
    "L’arbre fait tourner deux disques ronds fixés de façon décentrée, appelés excentriques. Chaque disque pousse sa propre tige de haut en bas. Les deux tiges tiennent les bouts d’une coulisse courbe, donc la coulisse se balance. Regarde le coulisseau rouge.",
    "Le coulisseau est dans la fente de la coulisse et il est sur une tige droite. Quand il est à un bout de la fente, il copie la tige de ce bout. Quand il est à l’autre bout, il copie l’autre tige, et la soupape travaille dans l’autre sens. Au milieu, les deux tiges s’annulent et la soupape bouge à peine. La tige pousse une glissière courbe, et une cheville dans la fente de la glissière transmet le mouvement à la soupape. La fente est courbée autour du tourillon, donc la machine peut osciller sans déplacer la cheville.",
    "Essaie Bout gauche, puis Milieu, puis Bout droit. Regarde le coulisseau rouge et l’affichage de la machine."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Le bâti, les montants, le pilier de l’arbre à bascule, la taille des disques et la poignée de la coulisse ont été inventés. Le levier de Brown sort du dessin, donc ici c’est une courte poignée fixée à la coulisse. L’oscillation du cylindre sur son tourillon n’est pas montrée. Le bras qui actionne la soupape est dessiné droit.",
  values: { "Still": "À l’arrêt", "Forward": "En avant", "Reverse": "En arrière" },
  text: "Distribution et changement de marche employés dans les machines marines oscillantes. Les deux barres d’excentrique donnent un mouvement oscillant à la coulisse à fente qui actionne la glissière courbe sur le tourillon. Dans la fente de la glissière courbe se trouve une cheville fixée au bras d’un arbre à bascule qui donne le mouvement à la soupape. La courbure de la fente de la glissière est un arc de cercle décrit du centre du tourillon, et comme elle se déplace avec le cylindre, elle ne gêne pas la course de la soupape. Les deux excentriques et la coulisse sont comme ceux de la distribution à coulisse employée dans les locomotives."
});
