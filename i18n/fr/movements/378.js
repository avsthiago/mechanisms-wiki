M507.tr(378, {
  title: "Scie à pendule",
  lede: "Un lourd poids au bout d’une longue tige se balance d’avant en arrière, comme une balançoire. Un cordon relie la tige à une scie, donc chaque oscillation tire la scie. La scie entaille un peu plus profond une bûche couchée à chaque passe.",
  alt: "Un support à trois pieds tient une longue tige oscillante avec un lourd poids en bas. Un cordon va de la tige à une scie à arc suspendue dans un cadre ouvert. Deux cordes partent de la scie, passent sur deux petites roues du cadre et portent deux poids. Sous la scie se trouve une bûche ronde.",
  parts: {
    pend: { name: "Pendule", note: "Une tige qui oscille depuis le haut d’un support, avec un lourd bloc près du bas. Elle oscille à son propre rythme régulier." },
    saw: { name: "Scie", note: "Une scie à arc avec une poignée à chaque bout. Elle glisse d’avant en arrière et s’enfonce à mesure que l’entaille devient plus profonde. Regarde la poignée rouge." },
    rope: { name: "Cordon et cordes", note: "Un cordon relie la tige à la scie. Deux cordes tiennent la scie d’en haut et passent sur de petites roues jusqu’aux poids." },
    weight: { name: "Poids", note: "Ils pendent aux cordes et tiennent la scie légèrement. Ils montent et descendent quand la scie glisse." },
    log: { name: "Bûche", note: "La bûche qu’on coupe. La fente sombre montre jusqu’où la scie est entrée." }
  },
  controls: { len: { label: "Où se place le bloc sur la tige", presets: { "120": "Haut", "150": "Milieu", "170": "Bas" } } },
  readouts: { a: "Oscillation", n: "Passes", d: "Profondeur de coupe" },
  how: [
    "La tige oscille depuis le haut du support. Quand elle va vers la droite, elle lâche le cordon. Quand elle va vers la gauche, elle tire le cordon, et la scie est tirée vers la gauche avec lui. Les poids des cordes ramènent la scie en arrière.",
    "Un pendule oscille à un rythme qui ne dépend que de sa longueur. Un pendule plus long oscille plus lentement. Une petite poussée à chaque oscillation l’entretient. Ici la poussée est intégrée, donc personne n’est nécessaire. Chaque passe laisse la scie mordre un peu plus profond.",
    "Fais glisser le bloc vers le haut de la tige, puis vers le bas, et compte les passes par minute. Un bloc placé plus haut fait un pendule plus court. Il oscille plus vite, donc la scie fait plus de passes et la coupe s’approfondit plus tôt."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. L’oscillation est calculée d’après le vrai mouvement d’un pendule, avec une petite poussée intégrée à chaque oscillation à la place d’une personne. Le support, le cadre, les poids, les dimensions et la vitesse de coupe ont été inventés. Le cadre est plus simple que sur le dessin, et la scie pend à des cordes sans cadre de guidage autour d’elle.",
  values: { " a min": " par min" },
  text: "Scie pour couper les arbres par le mouvement d’un pendule, représentée en train de couper un arbre couché."
});
