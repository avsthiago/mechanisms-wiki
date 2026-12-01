M507.tr(160, {
  title: "Pédale, ressort et courroie",
  lede: "Une pédale tire une courroie, et la courroie est enroulée une fois autour d’une roue. Chaque poussée fait tourner la roue dans un sens. Un ressort courbe relève la pédale, et la roue tourne en sens inverse.",
  alt: "Une pédale plate monte en pente vers la droite depuis un petit support posé au sol. Une fine courroie en part, monte droit devant une roue ronde vue de bout et est attachée au bout de droite d’un long ressort courbe au-dessus. La courroie est enroulée une fois autour de la roue.",
  parts: {
    treadle: { name: "Pédale", note: "Une planche plate qui tourne autour d’une cheville à son bout de gauche. Le pied appuie sur son bout de droite." },
    band: { name: "Courroie", note: "Une fine courroie attachée à la pédale et au ressort, et enroulée une fois autour de la roue. Regarde la perle rouge voyager avec elle." },
    wheel: { name: "Poulie", note: "Une roue autour de laquelle la courroie est enroulée. La courroie ne peut pas glisser, donc la roue tourne d’abord dans un sens, puis dans l’autre. Regarde la bande rouge." },
    spring: { name: "Ressort", note: "Une longue bande courbe de métal élastique, tenue fermement à son bout éloigné. La courroie la plie vers le bas. Quand le pied se lève, elle se détend et relève la pédale." }
  },
  controls: { wheel: { label: "Poulie", options: { wide: "Large", narrow: "Étroite" } } },
  speed: { label: "Coups", unit: " par minute" },
  readouts: { drop: "Pédale", rpm: "Poulie" },
  how: [
    "Enfonce la pédale. Elle tire la courroie vers le bas avec elle, et la courroie ne peut pas glisser sur la roue, donc elle entraîne la roue. La courroie plie aussi le ressort vers le bas.",
    "Relâche et le ressort se détend. Il tire la courroie vers le haut et relève la pédale, prête pour la poussée suivante. Alors la roue tourne dans l’autre sens. La perle rouge sur la courroie montre que la courroie bouge de la même distance que la pédale.",
    "Une roue qu’on fait tourner d’avant en arrière comme ça peut entraîner un tour ou une meule. Essaie la roue large, puis l’étroite, et compare de combien la roue tourne à chaque poussée."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Le socle, les supports des chevilles, le montant derrière la roue et le mur qui tient le ressort ont été inventés. La courroie monte droit et est attachée au ressort à un endroit fixe, et la pédale bouge toute seule au lieu d’être poussée par un pied. Le ressort se plie comme une lame élastique tenue à un bout. Toutes les dimensions sont inventées. La roue étroite est ajoutée pour montrer l’effet de la taille.",
  values: { " rpm": " tr/min" },
  text: "Mouvement curviligne alternatif transformé en mouvement circulaire alternatif. Quand la pédale a été enfoncée, le ressort du haut la relève pour la course suivante ; la courroie de liaison passe une fois autour de la poulie, à laquelle elle donne le mouvement."
});
