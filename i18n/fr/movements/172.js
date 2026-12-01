M507.tr(172, {
  title: "Mouvement en forme d’œuf",
  lede: "Une longue barre est poussée en rond par une manivelle, pendant qu’un point de la barre est tenu dans une rotule. Un crayon sur la barre dessine alors une forme arrondie comme un œuf. Cela montre comment un mouvement rond peut être déformé en une autre forme.",
  alt: "Deux disques plats reliés par une courroie en bas à gauche. Une longue barre plate est fixée par une cheville au disque du bas et glisse à travers une rotule à droite. Un crayon rouge sur la barre dessine une ligne foncée en forme d’œuf sur une planche.",
  parts: {
    drive: { name: "Disque moteur et courroie", note: "Le disque du haut, c’est toi qui le fais tourner. La courroie transmet sa rotation au disque du bas." },
    crank: { name: "Disque de manivelle", note: "Le disque du bas a une cheville près de son bord. La cheville décrit un petit cercle et emmène le bout de la barre." },
    bar: { name: "Barre à fente", note: "Une longue barre faite de deux rails avec un espace entre eux. Un bout est sur la cheville de la manivelle. La cheville de la rotule glisse le long de l’espace." },
    pen: { name: "Crayon", note: "Le crayon rouge est fixé à la barre. Regarde-le. Il laisse une ligne foncée en forme d’œuf." },
    post: { name: "Montant de la rotule", note: "Un montant qui ne bouge pas, avec une cheville au sommet. La barre peut tourner sur la cheville et glisser devant elle." }
  },
  controls: { d: { label: "Distance du crayon à la manivelle", presets: { 88: "Près de la manivelle", 105: "Comme sur le dessin", 140: "Près de la rotule" } } },
  readouts: { c: "Manivelle", t: "Inclinaison de la barre", s: "Jusqu’à la rotule" },
  how: [
    "La cheville de la manivelle décrit un petit cercle et emmène un bout de la barre. Plus loin, la barre est tenue par la cheville de la rotule. Donc la barre doit tourner et glisser pendant que la manivelle tourne.",
    "Le crayon est sur la barre, loin de la manivelle. Il bouge avec la cheville de la manivelle, et il monte et descend aussi quand la barre s’incline. Les deux ensemble font une forme plus pleine à un bout, comme un œuf.",
    "Essaie Près de la manivelle, puis Près de la rotule, et compare. Plus le crayon est près de la rotule, plus l’œuf est aplati."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown ne montre ni fente ni planche. Les deux rails qui font la fente, le bras de manivelle, le montant de la rotule, la planche, la courroie et toutes les dimensions ont été inventés. L’œuf en pointillés est dessiné à l’avance pour que tu voies où va le crayon. Les autres positions du crayon ont été ajoutées pour comparer.",
  values: {},
  text: "Une façon d’obtenir un mouvement elliptique en forme d’œuf."
});
