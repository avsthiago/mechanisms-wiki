M507.tr(83, {
  title: "Arcs dentés sur un arbre oscillant",
  lede: "Une tige glisse d’avant en arrière et fait osciller un arbre. Deux arcs dentés sur l’arbre se relaient pour pousser une roue dentée à plat. La roue tourne donc toujours dans le même sens, avec seulement de courtes pauses.",
  alt: "Une roue est couchée à plat, avec une couronne de dents inclinées sur sa face supérieure. Au-dessus, un arbre va de l’avant vers l’arrière. Un arc denté pend de l’arbre à l’avant de la roue et un autre à l’arrière. Un court levier se dresse au bout avant de l’arbre, et une tige inclinée le relie à un guide à droite.",
  parts: {
    rod: { name: "Tige coulissante", note: "Elle glisse de va-et-vient dans un guide qui peut basculer sur une cheville. Elle fait osciller le levier à l’avant de l’arbre." },
    wheel: { name: "Roue à rochet", note: "Une roue plate avec des dents inclinées sur sa face supérieure, appelée rochet. Regarde la bande rouge : elle ne tourne jamais que dans un sens." },
    arcs: { name: "Arcs dentés", note: "Deux arcs à dents inclinées, l’un au-dessus de l’avant de la roue et l’autre au-dessus de l’arrière. Leurs dents sont inclinées en sens contraires. Celui qui pousse devient rouge." },
    shaft: { name: "Arbre oscillant", note: "Il oscille de va-et-vient, portant le levier et un support pour chaque arc. Chaque arc peut glisser de haut en bas dans son support." },
    springs: { name: "Ressorts", note: "Ils pressent chaque arc vers le bas sur la roue. Ils laissent un arc se soulever quand il glisse en arrière sur les dents." }
  },
  controls: { stroke: { label: "Course de la tige", presets: { "2": "Minime", "8": "Courte", "26": "Longue" } } },
  speed: { label: "Vitesse de la tige", unit: " par min" },
  readouts: { in: "Tige", out: "Roue" },
  how: [
    "La tige glisse et fait osciller l’arbre de va-et-vient. Les deux arcs oscillent avec lui, donc leurs dents les plus basses vont à gauche et à droite au-dessus de la roue. L’arc de devant se trouve au-dessus du bord avant de la roue et l’arc de derrière au-dessus du bord arrière.",
    "Quand les arcs oscillent vers la droite, les dents de l’arc de devant attrapent les dents de la roue et poussent le bord avant vers la droite. Quand ils oscillent vers la gauche, l’arc de derrière attrape et pousse le bord arrière vers la gauche. Les deux poussées font tourner la roue dans le même sens. L’arc qui ne pousse pas monte par-dessus les dents inclinées, et ses ressorts le repressent vers le bas.",
    "Regarde quel arc devient rouge, et regarde l’autre se soulever. Essaie Minime. Les arcs oscillent de moins d’une dent, donc ils n’attrapent jamais une nouvelle dent et la roue s’arrête. Puis essaie Courte et Longue, et compare de combien la roue tourne."
  ],
  note: "Ce modèle est reconstruit d’après la description et le dessin de Brown. Brown ne dessine que l’arc de devant ; celui de derrière est ajouté comme il le décrit. Le bâti au-dessus de la roue, le guide de la tige, les supports qui laissent monter chaque arc, les ressorts, le nombre de dents et toutes les tailles ont été inventés. Un arc oscille en cercle alors que les dents de la roue sont à plat, donc les deux séries de dents ne peuvent pas coïncider parfaitement. Les dents de l’arc ont été faites un peu plus étroites, un peu plus courtes et un peu plus espacées, pour que chaque arc tombe bien dans les dents avant de pousser. Une vraie roue continuerait un peu sur son élan entre les poussées. Ici elle s’arrête aussitôt.",
  values: { " turns": " tours" },
  text: "Un mouvement rotatif presque continu est donné à la roue, D, par deux arcs à dents de rochet, C, travaillant un de chaque côté de la roue à rochet, D. Ces arcs (dont un seul est représenté) sont fixés sur le même arbre oscillant, B, et ont leurs dents disposées en sens contraires. L’arbre oscillant est actionné en donnant un mouvement rectiligne alternatif à la tige, A. Les arcs devraient être munis de ressorts, afin que chacun puisse se soulever pour laisser ses dents glisser sur celles de la roue en se déplaçant dans un sens."
});
