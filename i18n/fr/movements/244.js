M507.tr(244, {
  title: "Dynamomètre à frottement",
  lede: "Un dynamomètre mesure la puissance que donne une machine. Une roue sur l’arbre de la machine tourne dans une pince. La pince est fixée à un long levier, et des poids pendent au bout du levier. Les poids qui tiennent le levier horizontal te disent avec quelle force la roue tire.",
  alt: "Une roue sur un arbre tourne dans un boîtier suspendu à un long levier horizontal. Trois boulons se dressent sur le levier. Deux petits blocs se trouvent au-dessus et au-dessous du levier, près de son extrémité droite. Du bout droit du levier, un plateau suspendu à des cordes porte des poids.",
  parts: {
    pulley: { name: "Poulie", note: "Fixée sur l’arbre de la machine testée. Elle tourne sans arrêt. Regarde la bande rouge." },
    blocks: { name: "Blocs de serrage", note: "Un boîtier autour de la poulie. Les boulons le serrent, donc il frotte sur la poulie et essaie de tourner avec elle." },
    lever: { name: "Levier", note: "Une longue barre fixée au boîtier. Elle est entraînée avec la poulie, et les poids la tirent en sens inverse." },
    scale: { name: "Plateau et poids", note: "Il pend au bout du levier. Ajoute des poids jusqu’à ce que le levier flotte à l’horizontale entre les deux butées." }
  },
  controls: { w: { label: "Poids dans le plateau", presets: { 3: "Trop léger", 5: "Équilibré", 7: "Trop lourd" } } },
  speed: { label: "Vitesse de la poulie", unit: "tr/min" },
  readouts: { l: "Levier", p: "Puissance" },
  how: [
    "La poulie tourne dans le boîtier et frotte contre lui. Le frottement entraîne le boîtier, et le levier avec lui, dans le sens où la poulie tourne. Les poids dans le plateau tirent le levier dans l’autre sens.",
    "Si les poids sont trop légers, le frottement l’emporte et le levier monte jusqu’à la butée du haut. S’ils sont trop lourds, le levier descend jusqu’à la butée du bas. Quand ils s’équilibrent, le levier flotte à l’horizontale entre les butées. Les poids te donnent alors la force du frottement. Multiplie-la par la vitesse de rotation de la poulie et tu obtiens la puissance.",
    "Essaie Trop léger, puis Équilibré, puis Trop lourd, et regarde le levier. Ensuite, change la vitesse de la poulie quand le levier est horizontal et regarde la puissance changer."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown dessine la poulie, le boîtier, le levier, les deux butées et le plateau. Le mur auquel ils sont suspendus, les boulons, le nombre de poids et la longueur du levier ont été inventés. Les boulons sont réglés pour qu’un nombre précis de poids équilibre le frottement. Le levier ne s’incline que peu, comme les butées le permettent. La puissance est calculée comme le poids multiplié par la longueur du levier et par la vitesse de rotation.",
  values: { "Level": "Horizontal", "Up": "Monte", "Down": "Descend" },
  text: "Un dynamomètre, ou instrument servant à déterminer la quantité d’effet utile fournie par une force motrice quelconque. On s’en sert ainsi :— A est une poulie parfaitement tournée, fixée sur un arbre aussi près que possible de la force motrice. Deux blocs de bois s’ajustent sur cette poulie, ou bien un bloc de bois et une série de sangles attachées à une bande ou à une chaîne, comme sur le dessin, au lieu d’un bloc ordinaire. Les blocs, ou le bloc et les sangles, sont disposés de façon à pouvoir mordre ou presser sur la poulie au moyen des vis et des écrous placés sur le dessus du levier D. Pour estimer la quantité de force transmise par l’arbre, il suffit de déterminer la quantité de frottement du tambour A lorsqu’il est en mouvement, et le nombre de tours effectués. À l’extrémité du levier D est suspendu un plateau B, dans lequel on place des poids. Les deux butées C, C’ servent à maintenir le levier aussi près que possible de l’horizontale. Supposons maintenant l’arbre en mouvement : on serre les vis et on ajoute des poids dans B, jusqu’à ce que le levier prenne la position montrée sur le dessin, au nombre de tours voulu. L’effet utile serait donc égal au produit des poids par la vitesse avec laquelle le point de suspension des poids tournerait si le levier était fixé à l’arbre."
});
