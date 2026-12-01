M507.tr(311, {
  title: "Échappement à gravité double à trois branches",
  lede: "Un poids essaie de faire tourner deux roues à trois branches sur un même arbre. Deux cadres suspendus, appelés palettes, arrêtent une branche tour à tour. Les roues soulèvent un peu chaque palette, puis la palette pousse le pendule de son propre poids en retombant. Les roues ne touchent jamais le pendule, donc chaque poussée est la même.",
  alt: "Deux longs cadres pendent côte à côte à des chevilles en haut et se bombent vers l’extérieur comme un grand losange, pour se rejoindre en bas de part et d’autre d’une tige de pendule. Au milieu du losange, il y a deux roues à trois branches minces chacune, l’une devant les cadres et l’autre derrière, et trois petites chevilles autour de leur centre. Chaque cadre a un petit bloc sombre à son point le plus large, où une branche se repose, et un bras qui avance jusqu’aux chevilles.",
  parts: {
    front: { name: "Roue avant", note: "Trois branches minces sur l’arbre de la roue. Un poids, qu’on ne voit pas, essaie sans cesse de la faire tourner dans le sens des aiguilles d’une montre. Ses branches sont arrêtées par la palette de droite. Regarde la branche rouge." },
    back: { name: "Roue arrière", note: "Trois autres branches sur le même arbre, placées à mi-chemin entre celles de devant. Ses branches sont arrêtées par la palette de gauche. Elle porte aussi les chevilles de levée." },
    pins: { name: "Chevilles de levée", note: "Trois chevilles entre les deux roues. Quand les roues tournent, une cheville pousse une palette un peu vers l’extérieur, puis l’y maintient." },
    pallets: { name: "Palettes", note: "Deux cadres qui pendent à des chevilles en haut, entre les deux roues. Chacun a un arrêt sombre pour les branches, un bras pour les chevilles de levée et une cheville en bas qui pousse le pendule." },
    pend: { name: "Pendule", note: "Il oscille entre les chevilles du bas des deux palettes. Il écarte chaque palette de sa branche, et il est repoussé par le poids de la palette." },
    fly: { name: "Volant", note: "Une lame plate sur l’arbre des roues. Elle doit fendre l’air en tournant, donc les roues ne peuvent pas sauter trop vite et cogner contre les arrêts." }
  },
  controls: { drive: { label: "Force du poids sur les roues", presets: { "0.5": "Faible", "1": "Moyenne", "2": "Forte" } } },
  readouts: { beat: "Battements", swing: "Oscillation", jump: "Durée du pas" },
  how: [
    "Commence par la palette dont l’arrêt porte une branche. Les roues ne peuvent pas tourner. Une cheville verte près du milieu maintient cette palette un peu poussée vers l’extérieur.",
    "Le pendule s’écarte et rencontre la cheville du bas de cette palette. Il porte la palette encore plus loin, et l’arrêt glisse hors de la branche. Les roues sautent en avant. En tournant, une autre cheville verte pousse l’autre palette vers l’extérieur, et une branche de l’autre roue tombe sur son arrêt. Puis le pendule revient et la première palette retombe avec lui. Sa cheville de levée s’est éloignée, donc elle tombe plus bas qu’elle n’avait été portée. Cette chute en plus est la poussée qui entretient l’oscillation du pendule.",
    "La poussée vient du poids de la palette, pas des roues. Essaie Faible, puis Forte. Les roues sautent plus vite, mais le pendule oscille aussi loin qu’avant. Une horloge de ce genre garde bien l’heure même quand la traction sur ses roues change."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Les chevilles de levée sont plus grosses et plus loin du milieu que Brown ne les montre, pour que tu les voies agir. Le pendule pend devant, là où Brown le montre derrière. Le volant est plus court que dans le dessin et il est fixé aux roues. Les éperons au bout des branches, la forme des bras, la plaque du fond, les chevilles de repos, la lentille, le socle et toutes les dimensions sont inventés. Le poids qui fait tourner les roues est omis. Rien ne frotte dans ce modèle. Seul l’air ralentit le pendule et le volant.",
  values: { " a min": " par min" },
  text: "Échappement à gravité double à trois branches. Deux roues de blocage, A, B, C, et a, b, c, sont ici utilisées avec un seul jeu de chevilles de levée entre elles. Les deux roues sont assez écartées pour laisser les palettes se placer entre elles. Les dents de la première roue de blocage sont arrêtées par une dent d’arrêt D, sur une palette, et celles de l’autre par une dent d’arrêt E, sur l’autre palette."
});
