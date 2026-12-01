M507.tr(305, {
  title: "Échappement à cheville unique",
  lede: "La plupart des roues d’échappement ont beaucoup de dents. Celle-ci est un tout petit disque avec une seule cheville, placée hors du centre. Le disque fait un demi-tour à chaque oscillation du pendule, et la cheville donne une poussée au pendule en passant.",
  alt: "Un pendule plat en forme de poire, étroit en haut où il pend à une cheville et large plus bas. Dans la partie large, il y a une ouverture. Deux blocs carrés se dressent dans l’ouverture, l’un dans son coin en haut à gauche et l’autre dans son coin en bas à droite. Derrière l’ouverture, il y a un petit disque avec une cheville près de son bord, et la cheville se trouve entre les deux blocs. Deux poids ronds sont fixés près du bas de la plaque, et une tige avec une lentille pend en dessous.",
  parts: {
    wheel: { name: "Disque et cheville", note: "Un poids, qu’on ne voit pas, essaie sans cesse de faire tourner le petit disque dans le sens inverse des aiguilles d’une montre. La cheville rouge sort de sa face, loin du centre. Regarde la cheville faire un demi-tour à la fois." },
    pallets: { name: "Palettes", note: "Deux blocs fixés dans l’ouverture du pendule. Chacun a une face horizontale, où la cheville se repose, et une face verticale, où la cheville pousse." },
    pend: { name: "Pendule", note: "Une plaque plate qui oscille sur la cheville du haut et porte les deux palettes. Sa longueur règle la vitesse à laquelle il oscille." }
  },
  controls: { len: { label: "Longueur du pendule", presets: { "350": "Court", "400": "Moyen", "450": "Long" } } },
  readouts: { beat: "Battements", swing: "Oscillation" },
  how: [
    "Le disque essaie toujours de tourner dans le sens inverse des aiguilles d’une montre. La cheville est à droite du disque et veut monter, mais elle est arrêtée sous la face horizontale de la palette du haut. Le pendule continue son oscillation, et la face horizontale glisse simplement sur la cheville. Le disque reste complètement immobile.",
    "Quand le pendule va vers la gauche, le coin de la palette du haut glisse hors de la cheville. La cheville est libre de passer par le haut de son cercle. En chemin, elle appuie sur la face verticale de la palette et pousse le pendule encore plus vers la gauche. Un demi-tour plus tard, la cheville descend à gauche et tombe sur la face horizontale de la palette du bas. Au retour de l’oscillation, cette palette s’écarte, et la cheville passe en dessous et pousse le pendule vers la droite.",
    "Le pendule donne le rythme, et le disque fait un demi-tour à chaque battement. Un long pendule oscille plus lentement, donc les battements sont plus espacés. Essaie Court, puis Long, et compte les battements."
  ],
  note: "Ce modèle est reconstruit d’après le dessin et la description de Brown. La forme des deux palettes a été déduite de ses mots, comme de simples blocs avec une face horizontale et une face verticale. Les faces horizontales sont très légèrement courbes, comme des parties de cercles autour de la cheville du haut, pour que la cheville au repos ne soit pas déplacée. La tige et la lentille sous la plaque, la plaque du fond, le socle et les dimensions sont inventés. Les deux pièces rondes près du bas de la plaque sont supposées être des poids. Le poids qui fait tourner le disque est omis et sa traction est supposée régulière. La cheville glisse sur les palettes sans frotter, et seuls le pendule et le disque sont un peu ralentis.",
  values: { " a min": " par min" },
  text: "Un échappement à pendule à cheville unique. La roue d’échappement est un très petit disque avec une seule cheville excentrée ; elle fait un demi-tour à chaque battement du pendule, donnant l’impulsion sur les faces verticales des palettes, dont les faces horizontales sont des faces de repos. Cela peut aussi être adapté aux montres."
});
