M507.tr(312, {
  title: "Échappement à gravité de Bloxam",
  lede: "Un poids essaie de faire tourner une grande roue et une petite roue sur un même arbre. Deux bras suspendus, appelés palettes, arrêtent tour à tour une dent de la grande roue. La petite roue soulève un peu chaque palette, puis la palette pousse le pendule de son propre poids en retombant. Les roues ne touchent jamais le pendule, donc chaque poussée est la même.",
  alt: "Une grande roue à neuf rayons minces, avec une jante de barres droites et une petite dent pointue à chaque coin. Une petite roue étoilée se trouve en son centre. Deux longs bras pendent à des chevilles haut au-dessus de la roue et s’écartent de chaque côté. Chacun finit par un petit bloc sombre à côté de la jante et envoie une branche vers la petite roue : celle de droite en ligne droite, celle de gauche en crochet par en dessous. Une tige de pendule pend au milieu, entre deux chevilles placées sur les branches.",
  parts: {
    wheel: { name: "Grande roue", note: "Un poids, qu’on ne voit pas, essaie sans cesse de la faire tourner dans le sens des aiguilles d’une montre. Les arrêts des deux palettes retiennent tour à tour l’une de ses neuf dents. Regarde la dent rouge." },
    lift: { name: "Petite roue", note: "Une petite roue étoilée fixée sur le même arbre. En tournant, l’une de ses pointes glisse le long du nez en pente d’une palette et pousse la palette vers l’extérieur." },
    pallets: { name: "Palettes", note: "Deux bras qui pendent à des chevilles en haut. Chacun a un arrêt sombre pour la grande roue, un nez en pente pour la petite roue et une cheville de fourche qui pousse le pendule." },
    pend: { name: "Pendule", note: "Il oscille entre les chevilles de fourche des deux palettes. Il écarte chaque palette de sa dent, et il est repoussé par le poids de la palette." }
  },
  controls: { drive: { label: "Force du poids sur les roues", presets: { "0.5": "Faible", "1": "Moyenne", "2": "Forte" } } },
  readouts: { beat: "Battements", swing: "Oscillation", jump: "Durée du pas" },
  how: [
    "Commence par la palette dont l’arrêt porte une dent de la grande roue. Les roues ne peuvent pas tourner. Une pointe de la petite roue est sous le nez de cette palette et la maintient un peu poussée vers l’extérieur.",
    "Le pendule s’écarte et rencontre la cheville de fourche de cette palette. Il porte la palette encore plus loin, et l’arrêt glisse hors de la dent. Les roues sautent en avant. En tournant, une pointe de la petite roue glisse le long du nez de l’autre palette et la pousse vers l’extérieur, et la dent suivante tombe sur l’arrêt de cette palette. Puis le pendule revient et la première palette retombe avec lui. La pointe qui la retenait s’est éloignée, donc elle tombe plus bas qu’elle n’avait été portée. Cette chute en plus est la poussée qui entretient l’oscillation du pendule.",
    "La poussée vient du poids de la palette, pas des roues. Essaie Faible, puis Forte. Les roues sautent plus vite, mais le pendule oscille aussi loin qu’avant. Une horloge de ce genre garde bien l’heure même quand la traction sur ses roues change."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. La petite roue est plus grande que dans le dessin de Brown, pour que tu la voies soulever les palettes. Les deux palettes pendent à deux chevilles côte à côte, là où Brown n’en dessine qu’une. La forme des nez et des arrêts, la place des chevilles de fourche, le pendule, la plaque du fond, les chevilles de repos, le socle et toutes les dimensions sont inventés. Le poids qui fait tourner les roues est omis. Rien ne frotte dans ce modèle. Seul l’air ralentit le pendule et les roues.",
  values: { " a min": " par min" },
  keep: ["Bloxam"],
  text: "Échappement à gravité de Bloxam. Les palettes sont soulevées tour à tour par la petite roue, et l’arrêt est fait par l’action des arrêts A et B sur la plus grande roue. E et F sont les chevilles de fourche qui embrassent le pendule."
});
