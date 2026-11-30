M507.tr(246, {
  title: "Pantographe",
  lede: "Quatre barres articulées permettent de copier un dessin à une autre taille. Tu suis le contour avec une pointe, et un crayon dessine la même forme, en plus grand. Les dessinateurs s’en servent pour agrandir ou réduire des plans.",
  alt: "Quatre barres articulées forment un losange. Une longue barre est tenue par un point fixe en bas à gauche, et l’autre porte un crayon à son extrémité en haut à gauche. Une pointe à tracer se trouve au coin gauche du losange. Une petite étoile est suivie avec la pointe, et une étoile plus grande est dessinée par le crayon.",
  parts: {
    bars: { name: "Quatre barres", note: "Quatre barres reliées par des chevilles forment un losange qui peut changer de forme. Les côtés opposés restent toujours parallèles." },
    fixed: { name: "Point fixe", note: "Un montant vissé sur la planche. Tout le cadre pivote autour de lui, et lui ne bouge jamais." },
    slide: { name: "Coulisseaux", note: "Un coulisseau porte le point fixe et un autre porte le crayon. On peut déplacer chacun le long de sa barre pour changer la taille de la copie." },
    tracer: { name: "Pointe à tracer", note: "Tu guides cette pointe le long du contour à copier. La ligne sombre montre où elle est passée." },
    pencil: { name: "Crayon", note: "Regarde la ligne rouge. Elle dessine la même forme que la pointe, mais en plus grand." }
  },
  controls: { k: { label: "Taille de la copie", options: { "1.5": "1,5 fois", "2": "2 fois", "3": "3 fois" } } },
  readouts: { k: "Taille de la copie", t: "Trajet de la pointe", p: "Trajet du crayon" },
  how: [
    "Suis la petite étoile avec la pointe à tracer. Le crayon dessine la même étoile, plus grande, à son propre endroit. La ligne sombre est le passage de la pointe et la ligne rouge est le travail du crayon.",
    "Les quatre barres forment toujours un losange dont les côtés opposés sont parallèles. Cela garde le point fixe, la pointe à tracer et le crayon sur une même droite. Le crayon reste deux fois plus loin du point fixe que la pointe, donc chaque ligne qu’il dessine est deux fois plus longue.",
    "Fais glisser le point fixe et le crayon le long de leurs barres pour changer cela. Essaie 1,5 fois, puis 3 fois, et compare la taille de l’étoile rouge à celle de l’étoile sombre."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. La planche, le papier, l’étoile et l’épaisseur des barres ont été inventés. Les barres sont dessinées juste assez longues pour chaque réglage, et elles sont posées sur deux niveaux pour que les articulations puissent tourner. Les coulisseaux se déplacent tout seuls quand tu choisis une nouvelle taille.",
  values: { " times": " fois" },
  text: "Représente un pantographe pour copier, agrandir et réduire des plans, etc. Un bras est fixé au point fixe C et tourne autour de lui. B est une pointe à tracer en ivoire, et A le crayon. Disposé comme on le voit, si nous suivons les lignes d’un plan avec la pointe B, le crayon le reproduira en double grandeur. En déplaçant le coulisseau attaché au point fixe C, et le coulisseau qui porte le crayon, le long de leurs bras respectifs, on fait varier la proportion dans laquelle le plan est reproduit."
});
