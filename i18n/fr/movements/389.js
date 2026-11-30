M507.tr(389, {
  title: "Cric à excentrique",
  lede: "Un cric pour soulever des charges lourdes peu à peu. Chaque coup de la poignée pousse une barre dentée d’une dent vers le haut. Un second crochet, appelé cliquet d’arrêt, retient la barre en haut pendant que la poignée revient.",
  alt: "Un grand support, dessiné coupé en deux, avec une barre verticale qui glisse dans une fente en son milieu. La barre a des dents de scie sur son bord droit et une coupelle en haut. À droite, un disque rond sur un arbre porte un bras courbe dont la pointe se place sous une dent. Au-dessus, un petit cliquet d’arrêt courbe s’appuie aussi contre les dents.",
  parts: {
    stand: { name: "Poignée et disque", note: "La poignée fait tourner un arbre. Le disque rond est fixé sur l’arbre hors de son centre, donc il monte et descend en oscillant. Ce disque décentré s’appelle un excentrique." },
    bar: { name: "Barre dentée", note: "Elle glisse vers le haut dans la fente du support et porte la charge dans sa coupelle. Regarde la dent rouge monter." },
    pawl: { name: "Cliquet", note: "Un anneau autour du disque avec un bras courbe. Sa pointe pousse vers le haut sous une dent à la fois. Un crochet qui pousse ainsi s’appelle un cliquet." },
    stop: { name: "Cliquet d’arrêt", note: "Il tourne sur une cheville fixe. Il glisse sur les dents à la montée et tombe sous l’une d’elles, donc la barre ne peut pas redescendre." }
  },
  controls: { swing: { label: "Course de la poignée", options: { "35": "Courte", "75": "Longue" } } },
  speed: { label: "Vitesse de la poignée", unit: " par min" },
  readouts: { n: "Coups", y: "Hauteur levée" },
  how: [
    "Lève la poignée et le disque soulève son anneau et le bras courbe. La pointe du bras est sous une dent, donc la barre et sa charge montent aussi. Près du haut, le cliquet d’arrêt glisse au-delà d’une dent.",
    "Baisse la poignée et le bras descend. La barre voudrait descendre aussi, mais le cliquet d’arrêt est sous une dent, donc la barre repose sur lui. La pointe du bras glisse vers le bas sur les dents et tombe sous la suivante. Puis la poignée est prête à soulever de nouveau.",
    "Le disque est près de l’arbre, donc une longue course de la poignée ne déplace le bras que de peu. C’est ce qui rend la poussée forte. Essaie Courte, puis Longue : une course courte soulève d’une dent, une longue de deux."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown, qui montre le support coupé en deux. La poignée, la plaque arrière qui porte les arbres, le nombre de dents et toutes les dimensions ont été inventés. La pesanteur, ou un petit ressort, garde les pointes des deux cliquets contre les dents. Quand la barre approche du haut, les deux cliquets sont soulevés et la barre est redescendue, pour que le levage puisse recommencer.",
  values: {},
  text: "Cric actionné par un excentrique, un cliquet et un rochet. Le cliquet du haut est un arrêt. :"
});
