M507.tr(253, {
  title: "Crochets d’arrêt centrifuges",
  lede: "Un dispositif de sécurité pour le tambour qui enroule la corde d’une mine. Si le tambour tourne un jour trop vite, des crochets s’en écartent et s’accrochent à des chevilles fixes. Le tambour s’arrête avant que la charge ne s’écrase au fond du puits.",
  alt: "Une grande plaque ronde avec trois chevilles rondes. Devant elle, un tambour tourne et porte un disque plus petit avec trois longs crochets montés sur des chevilles. Une corde passe sur le tambour et pend des deux côtés.",
  parts: {
    drum: { name: "Tambour et disque", note: "La corde s’enroule sur le tambour. Le disque derrière lui tourne avec le tambour et porte les crochets." },
    hooks: { name: "Crochets", note: "Trois crochets sur des chevilles près du milieu du disque. Des ressorts les tiennent repliés. Regarde-les s’écarter quand le tambour va trop vite." },
    springs: { name: "Ressorts", note: "Chaque ressort tire son crochet contre une petite butée. Un tambour plus rapide lance le crochet plus fort vers l’extérieur, et au-delà d’une certaine vitesse, le ressort perd." },
    frame: { name: "Bâti et chevilles", note: "Une plaque fixée au côté du puits de mine, avec trois solides chevilles. Un crochet qui s’écarte s’accroche à l’une d’elles." },
    rope: { name: "Corde", note: "Elle passe sur le tambour et descend dans le puits. Les marques rouges montrent dans quel sens elle va." }
  },
  controls: { run: { label: "Tambour", options: { safe: "Vitesse normale", fast: "Emballé" } } },
  readouts: { w: "Tambour", h: "Crochets" },
  how: [
    "Le tambour enroule la corde qui descend une cage ou une charge de minerai. À vitesse normale, les crochets restent repliés contre le disque. Leurs bouts passent à l’intérieur des chevilles, donc rien ne se touche.",
    "Chaque crochet est tiré vers l’intérieur par un ressort. Quand le tambour tourne, le crochet est aussi lancé vers l’extérieur, comme une pierre qu’on fait tourner au bout d’une ficelle. Cette poussée vers l’extérieur grandit vite : à deux fois la vitesse, elle est quatre fois plus forte. Au-delà d’une certaine vitesse, elle l’emporte sur le ressort, et le crochet s’écarte.",
    "Un crochet sorti dépasse les chevilles. La première cheville qu’il rencontre se loge dans le creux du crochet, et le tambour s’arrête net. Essaie la vitesse normale, puis emballé, et regarde quel crochet s’accroche."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown montre les crochets écartés ; la position repliée, les ressorts et les petites butées ont été ajoutés pour montrer comment ils sont retenus à vitesse normale. Les bouts de la corde, les dimensions et les vitesses sont inventés. Brown dit aussi que le tambour devrait avoir son propre ressort pour adoucir la secousse à l’arrêt ; cela a été laissé de côté, donc ici il s’arrête d’un coup.",
  values: { "caught": "accroché", "freeing": "se libère", "held in": "replié", "folding in": "se replie", "flying out": "s’écarte" },
  text: "Crochets d’arrêt centrifuges, pour prévenir les accidents en cas de rupture de la machine qui monte et descend les ouvriers, les minerais, etc., dans les mines. A est un bâti fixé au côté du puits de la mine, et auquel sont attachées des chevilles fixes D. Le tambour sur lequel s’enroule la corde est muni d’un rebord B, auquel sont attachés les crochets d’arrêt. Si le tambour prend une vitesse dangereusement rapide, les crochets s’écartent par la force centrifuge, et l’un d’eux, ou plusieurs, ou tous, saisissent les chevilles D, arrêtent le tambour et stoppent la descente de ce qui est attaché à la corde. Le tambour devrait en outre avoir un ressort qui lui soit appliqué, sans quoi la secousse venant de l’arrêt soudain de la corde pourrait produire de pires effets que son mouvement rapide."
});
