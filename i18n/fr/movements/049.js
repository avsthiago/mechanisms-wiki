M507.tr(49, {
  title: "Rochets qui tournent dans un seul sens depuis un arbre oscillant",
  lede: "Un arbre couché oscille d’avant en arrière, comme le bras d’une pompe. Deux rochets changent cette oscillation en rotation régulière d’un arbre debout. L’arbre debout tourne toujours dans le même sens, quel que soit le sens où la poignée bouge.",
  alt: "Deux engrenages coniques se font face sur un arbre couché et engrènent tous les deux avec un engrenage conique sur un arbre debout au-dessus d’eux. À l’extérieur de chaque engrenage latéral se trouve une roue à rochet, et un bras sur l’arbre porte un cliquet qui repose dessus. Une poignée pend au milieu de l’arbre couché.",
  parts: {
    shaft: { name: "Arbre oscillant", note: "La poignée fait osciller cet arbre dans un sens, puis dans l’autre. Les deux bras y sont fixés et bougent avec lui." },
    gears: { name: "Engrenages latéraux et rochets", note: "Deux engrenages libres sur l’arbre oscillant. Chacun a une roue à dents inclinées fixée à lui, appelée roue à rochet." },
    pawl: { name: "Cliquets", note: "Un cliquet est un doigt qui repose sur les dents du rochet. Il pousse dans un sens et glisse dans l’autre. Regarde celui qui devient rouge : il pousse." },
    top: { name: "Arbre entraîné", note: "L’arbre debout, entraîné tour à tour par les deux engrenages latéraux. L’aiguille sombre montre qu’il va toujours dans le même sens." }
  },
  controls: { swing: { label: "Débattement de la poignée", presets: { 15: "Minuscule", 40: "Petit", 90: "Large" } } },
  speed: { label: "Vitesse d’oscillation", unit: " par minute" },
  readouts: { in: "Poignée", out: "Debout" },
  how: [
    "La poignée fait osciller l’arbre couché dans un sens, puis dans l’autre. Deux engrenages inclinés sont libres sur cet arbre, face à face. Les deux s’engrènent avec un troisième engrenage sur l’arbre debout. Chaque engrenage libre a une roue à dents inclinées fixée à lui, appelée roue à rochet.",
    "Un bras à chaque bout de l’arbre oscillant porte un doigt appelé cliquet. Quand l’arbre oscille dans un sens, un cliquet attrape une dent du rochet et pousse son engrenage. L’autre cliquet glisse sur les dents inclinées et les franchit en cliquetant. Quand l’arbre revient, les cliquets échangent leurs rôles. Les deux engrenages sont de part et d’autre de l’engrenage debout, donc les deux poussées le font tourner dans le même sens.",
    "Le cliquet qui pousse devient rouge. Après chaque changement de sens, il y a une courte attente pendant que le cliquet retombe sur une dent. Essaie le débattement Minuscule. Les cliquets n’arrivent plus à atteindre la dent suivante, donc l’arbre debout s’arrête. Puis essaie Large et compare."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown ne montre pas de poignée, donc une a été ajoutée pour faire osciller l’arbre. Le bâti, la barre qui tient le haut de l’arbre debout, le disque avec l’aiguille sombre, les tailles et le nombre de dents ont été inventés. Un vrai arbre debout continuerait un peu sur sa lancée entre les poussées. Ici il s’arrête aussitôt.",
  values: { " turns": " tours" },
  text: "Le mouvement circulaire alternatif de l’arbre horizontal produit un mouvement de rotation continu de l’arbre vertical, au moyen des roues à rochet fixées aux engrenages coniques, les dents de rochet des deux roues étant disposées en sens contraires, et les cliquets agissant en sens opposés. Les engrenages coniques et les roues à rochet sont libres sur l’arbre, et les cliquets sont fixés à des bras solidement attachés à l’arbre."
});
