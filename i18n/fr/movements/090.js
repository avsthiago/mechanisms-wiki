M507.tr(90, {
  title: "Excentrique avec étrier",
  lede: "Un disque rond est fixé sur un arbre, mais décalé de son centre. On appelle cela un excentrique. Il tourne à l’intérieur d’un long cadre plat appelé étrier, et le pousse d’un côté à l’autre. Les tiges de l’étrier glissent dans des guides droits et ne s’inclinent jamais.",
  alt: "Un disque rond sur un arbre, décentré, à l’intérieur d’un haut cadre ovale. Une tige droite dépasse de chaque côté du cadre et glisse dans un guide fixe.",
  parts: {
    disc: { name: "Disque excentrique", note: "Un disque rond fixé sur l’arbre loin de son centre. La cheville rouge marque le centre du disque. Regarde-la tourner autour de l’arbre." },
    yoke: { name: "Étrier", note: "Un haut cadre dont les côtés intérieurs droits touchent juste le disque. Le disque peut glisser de haut en bas à l’intérieur, mais il pousse l’étrier vers la gauche et la droite." },
    rods: { name: "Tiges", note: "Fixées à l’étrier de chaque côté. Elles glissent dans des guides fixes, donc elles se déplacent en ligne droite." }
  },
  controls: { e: { label: "Excentration du disque", options: { "14": "Petite", "28": "Comme dessinée", "38": "Grande" } } },
  readouts: { x: "Course de la tige" },
  how: [
    "L’arbre tourne, et le disque tourne avec lui. Le disque n’est pas centré sur l’arbre, donc son centre décrit un petit cercle. Regarde la cheville rouge.",
    "Les côtés intérieurs de l’étrier sont droits et verticaux. Quand le centre du disque monte ou descend, le disque glisse simplement le long d’eux. Quand il va à gauche ou à droite, il pousse l’étrier avec lui. L’étrier et ses tiges ne vont donc qu’à gauche et à droite, et les tiges ne s’inclinent jamais.",
    "Les tiges parcourent le double de la distance entre le centre du disque et l’arbre. Essaie Petite, puis Grande, et regarde la course changer."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Les guides des tiges, le palier derrière l’arbre, la base et les tailles ont été inventés. L’étrier est assez haut pour la plus grande excentration. Les autres excentrations ont été ajoutées pour comparer.",
  text: "Une modification de ce qui précède ; un étrier allongé est substitué au collier circulaire, pour éviter tout mouvement de vibration de la tige qui travaille dans des guides fixes."
});
