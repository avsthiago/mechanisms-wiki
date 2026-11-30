M507.tr(280, {
  title: "Treuil actionné par levier",
  lede: "Un moyen de faire tourner un lourd treuil en balançant un long levier à main. Un court levier saisit le bord de la roue, la pousse un peu, puis la lâche et revient en glissant pour la poussée suivante. Rien n’a de dents, sauf le rochet qui empêche la roue de reculer.",
  alt: "Une grande roue à large jante se dresse devant un bâti de bois. Un bloc enjambe le côté droit de la jante, et un court levier rouge, monté sur une cheville dans le bloc, touche l’extérieur de la jante. Une longue tige monte du court levier jusqu’à un grand levier à main articulé au sommet du montant de droite. Deux cliquets d’arrêt pendent du montant du milieu et reposent sur une roue dentée derrière la grande roue.",
  parts: {
    hand: { name: "Levier à main", note: "Le long levier qu’une personne balance d’avant en arrière. Son court bras, en haut, soulève et abaisse la tige." },
    link: { name: "Tige", note: "Elle relie le levier à main au bout extérieur du court levier." },
    lever: { name: "Court levier", note: "Il tourne un peu sur une cheville dans le bloc. Son bout rond appuie sur l’extérieur de la jante. Regarde le petit jeu s’ouvrir et se fermer." },
    block: { name: "Bloc de serrage", note: "Un bloc de fonte à deux mâchoires, une de chaque côté de la jante. Un rebord sur chaque mâchoire passe sous la jante et touche sa face intérieure." },
    wheel: { name: "Roue", note: "La roue du treuil, avec une large jante à saisir. Elle ne tourne jamais que dans un sens." },
    ratchet: { name: "Roue à rochet et cliquets d’arrêt", note: "Une roue à dents de scie sur le même arbre, derrière la grande roue. Deux crochets, appelés cliquets d’arrêt, reposent dessus et l’empêchent de tourner en arrière." }
  },
  controls: { sw: { label: "Amplitude du levier à main", presets: { "5": "Courte", "12": "Comme dessiné", "16": "Longue" } } },
  readouts: { st: "Court levier", per: "Dernière course", tot: "Roue" },
  speed: { label: "Courses", unit: " par minute" },
  how: [
    "Balance le levier à main et la tige monte et descend. À la montée, le court levier tourne d’abord sur sa cheville jusqu’à ce que son bout rond touche la jante. Alors la jante est coincée entre ce bout et les rebords à l’intérieur. Le bloc, le court levier et la roue tournent ensemble.",
    "À la descente, le court levier se retourne et son bout quitte la jante. Plus rien ne serre, donc le bloc redescend en glissant le long de la jante. La roue reste en place, car les cliquets d’arrêt derrière elle tombent dans les dents du rochet. Plus tu soulèves fort, plus la jante est serrée, donc elle ne glisse pas.",
    "La première partie de chaque montée sert à fermer le petit jeu au bout rond. Seul le reste de la montée fait tourner la roue. Essaie une amplitude courte et regarde combien la roue bouge peu. Puis essaie une longue."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown parle du rochet et des cliquets d’arrêt mais ne montre pas le rochet ; ici il est derrière la roue, et les deux tiges dessinées sur le montant du milieu sont lues comme les cliquets d’arrêt. Le tambour et la corde du treuil sont omis, comme dans le dessin. Le palier de l’arbre de la roue, les chevilles fixes, les dimensions et le jeu du court levier sont inventés.",
  values: { "Gripping": "Serre", "Sliding back": "Glisse en arrière", "Turning on pin": "Tourne sur sa cheville" },
  text: "Une manière de manœuvrer un treuil. Par le mouvement alternatif du long levier à main, à droite, le mouvement est communiqué au court levier, dont le bout est en contact direct avec la jante de la roue. Le court levier a un mouvement très limité sur une cheville, fixée dans un bloc de fonte, qui est fait avec deux mâchoires, ayant chacune un rebord dirigé vers l’intérieur en contact avec la surface intérieure de la jante de la roue. Par le mouvement vers le haut du bout extérieur du court levier, la jante de la roue est coincée entre le bout du levier et les rebords du bloc, de manière à causer un frottement suffisant pour faire tourner la roue par la poursuite du mouvement vers le haut du levier. Le mouvement en arrière de la roue est empêché par une roue à rochet ordinaire et des cliquets ; quand le court levier est poussé vers le bas, il libère la roue et glisse librement sur elle."
});
