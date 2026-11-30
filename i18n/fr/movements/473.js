M507.tr(473, {
  title: "Pompe à air à eau",
  lede: "Une pompe simple pour aspirer le mauvais air d’une fosse profonde. Une cuve pend à l’envers dans une cuve plus grande remplie d’eau, et deux leviers la soulèvent et la descendent. Deux clapets qui ne s’ouvrent que vers le haut font passer l’air dans un seul sens.",
  alt: "Un bâti de bois avec deux longs leviers au sommet. Des cordes partant des leviers se croisent et tiennent un tonneau posé à l’envers dans une plus grande cuve d’eau. Les deux cuves sont ouvertes en leur milieu. Un tuyau monte à travers le fond de la grande cuve jusqu’un peu au-dessus de l’eau.",
  parts: {
    vat: { name: "Cuve à eau", note: "La grande cuve, remplie d’eau presque jusqu’en haut. L’eau ferme le bas de la cuve du haut pour qu’aucun air ne se glisse dessous." },
    bell: { name: "Cuve du haut", note: "Elle est posée à l’envers dans l’eau. Elle a un court tuyau avec un clapet sur le dessus. La soulever fait de la place pour l’air à l’intérieur ; la baisser chasse l’air." },
    pipe: { name: "Tuyau d’aspiration", note: "Il vient de la fosse et monte à travers l’eau jusqu’un peu au-dessus de sa surface. Il se termine par un clapet." },
    flaps: { name: "Clapets", note: "Deux petits couvercles qui ne s’ouvrent que vers le haut. Regarde-les se relayer : celui du bas s’ouvre quand la cuve monte, celui du haut quand elle descend." },
    levers: { name: "Leviers", note: "Deux longues barres sur des chevilles au sommet du bâti. Tirer vers le bas les poignées qui pendent soulève la cuve du haut par ses cordes croisées." }
  },
  controls: { stroke: { label: "Course", options: { short: "Courte", full: "Complète" } } },
  speed: { label: "Pompage", unit: " par min" },
  readouts: { p: "Intérieur", v: "Gaz aspiré" },
  closed: "Cuves",
  how: [
    "Regarde la cuve du haut monter et descendre dans l’eau. Quand elle monte, le clapet du tuyau s’ouvre et le gaz de la fosse monte dans la cuve. Quand elle descend, ce clapet se ferme, le clapet du dessus s’ouvre, et le gaz est chassé à l’air libre.",
    "L’eau sert de joint. L’air ne peut pas entrer sous le bord de la cuve du haut, donc les seuls passages sont les deux clapets. Soulever la cuve laisse plus de place à l’intérieur, donc l’air s’y raréfie et le gaz de la fosse est poussé dedans pour la remplir. Abaisser la cuve comprime ce gaz, et il ne peut s’échapper que par le haut. Brown dit que cette pompe a servi à évacuer un gaz lourd et suffocant d’un puits profond.",
    "Essaie une course courte, puis une complète. Compte combien de gaz chaque course aspire. Choisis Fermées pour voir les cuves comme elles sont vues de l’extérieur."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Les deux cuves sont ouvertes en leur milieu pour que l’intérieur se voie. Le bâti est dessiné avec deux poutres en haut pour que les cordes puissent passer entre elles, et la planche sous la cuve, la façon dont le tuyau quitte la cuve et toutes les dimensions sont inventées. Les points montrent le gaz. L’eau à l’intérieur de la cuve du haut descend et monte un peu avec la pression ; cela est exagéré pour que tu le voies.",
  values: { " kPa": " kPa", " L": " L" },
  keep: ["kPa"],
  text: "Pompe à air de construction simple. Une petite cuve renversée dans une plus grande. Cette dernière contient de l’eau jusqu’à la ligne pointillée supérieure, et le tuyau venant du puits ou de l’espace à vider la traverse jusqu’à quelques pouces au-dessus de l’eau, et se termine par une soupape s’ouvrant vers le haut. La cuve supérieure a un court tuyau et une soupape s’ouvrant vers le haut à son sommet, et est suspendue par des cordes à des leviers. Quand la cuve supérieure descend, une grande partie de l’air qu’elle contient est chassée par la soupape supérieure, de sorte que, lorsqu’on la relève ensuite, la raréfaction à l’intérieur fait monter le gaz ou l’air par la soupape inférieure. Cette pompe a été employée avec succès pour tirer l’acide carbonique d’un puits large et profond."
});
