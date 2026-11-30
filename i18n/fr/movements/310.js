M507.tr(310, {
  title: "Échappement à gravité à trois branches",
  lede: "Un poids essaie de faire tourner une roue à trois branches minces. Deux cadres suspendus, appelés palettes, arrêtent une branche tour à tour. La roue soulève un peu chaque palette, puis la palette pousse le pendule de son propre poids en retombant. La roue ne touche jamais le pendule, donc chaque poussée est la même.",
  alt: "Deux longs cadres pendent côte à côte à des chevilles près du haut et s’écartent plus bas, puis se courbent de nouveau pour se rejoindre de part et d’autre d’une tige de pendule. Entre eux, aux deux tiers de la hauteur environ, il y a une petite roue à trois branches minces et trois chevilles autour de son centre. Chaque cadre a un petit bloc sombre où une branche se repose, et un court bras qui avance jusqu’aux chevilles. Une longue lame plate, le volant, tourne derrière la roue.",
  parts: {
    wheel: { name: "Roue d’échappement", note: "Trois branches minces sur un arbre. Un poids, qu’on ne voit pas, essaie sans cesse de la faire tourner dans le sens des aiguilles d’une montre. Les deux palettes arrêtent une branche tour à tour. Regarde la branche rouge." },
    pins: { name: "Chevilles de levée", note: "Trois chevilles près du milieu de la roue. Quand la roue tourne, une cheville pousse une palette un peu vers l’extérieur, puis l’y maintient." },
    pallets: { name: "Palettes", note: "Deux cadres qui pendent à des chevilles près du haut. Chacun a un arrêt sombre pour les branches, un bras pour les chevilles de levée et une cheville en bas qui pousse le pendule." },
    pend: { name: "Pendule", note: "Il oscille entre les chevilles du bas des deux palettes. Il écarte chaque palette de sa branche, et il est repoussé par le poids de la palette." },
    fly: { name: "Volant", note: "Une lame plate sur l’arbre de la roue. Elle doit fendre l’air en tournant, donc la roue ne peut pas sauter trop vite et cogner contre les arrêts." }
  },
  controls: { drive: { label: "Force du poids sur la roue", presets: { "0.5": "Faible", "1": "Moyenne", "2": "Forte" } } },
  readouts: { beat: "Battements", swing: "Oscillation", jump: "Durée du pas" },
  how: [
    "Commence par la palette dont l’arrêt porte une branche. La roue ne peut pas tourner. Une cheville verte près du milieu maintient cette palette un peu poussée vers l’extérieur.",
    "Le pendule s’écarte et rencontre la cheville du bas de cette palette. Il porte la palette encore plus loin, et l’arrêt glisse hors de la branche. La roue saute en avant. En tournant, une autre cheville verte pousse l’autre palette vers l’extérieur, et la branche suivante tombe sur l’arrêt de cette palette. Puis le pendule revient et la première palette retombe avec lui. Sa cheville de levée s’est éloignée, donc elle tombe plus bas qu’elle n’avait été portée. Cette chute en plus est la poussée qui entretient l’oscillation du pendule.",
    "La poussée vient du poids de la palette, pas de la roue. Essaie Faible, puis Forte. La roue saute plus vite, mais le pendule oscille aussi loin qu’avant. Une horloge de ce genre garde bien l’heure même quand la traction sur sa roue change."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Les chevilles de levée sont plus grosses et plus loin du milieu que Brown ne les montre, pour que tu les voies agir. La roue est sur la ligne du milieu, alors que Brown la dessine un peu d’un côté. Le pendule pend devant, là où Brown le montre derrière. Le volant est plus court que dans le dessin et il est fixé à la roue. Les éperons au bout des branches, la plaque du fond, les chevilles de repos, la lentille, le socle et toutes les dimensions sont inventés. Le poids qui fait tourner la roue est omis. Rien ne frotte dans ce modèle. Seul l’air ralentit le pendule et le volant.",
  values: { " a min": " par min" },
  text: "Échappement à gravité à trois branches. La levée des palettes A et B est faite par les trois chevilles près du centre de la roue d’échappement, les palettes vibrant autour de deux centres près du point de suspension du pendule. La roue d’échappement est bloquée au moyen des arrêts D et E, sur les palettes."
});
