M507.tr(298, {
  title: "Échappement de montre ancienne",
  lede: "Une roue dentée est entraînée par le ressort de la montre. Deux lames inclinées sur une tige oscillante la laissent passer une dent à la fois. Des engrenages relient la tige à un grand balancier, qui oscille d’avant en arrière et ralentit l’ensemble.",
  alt: "Une petite roue verticale à dents de scie sur tout son pourtour, placée en bas à gauche. Une fine tige passe juste au-dessus de son sommet, avec deux petites lames inclinées posées dessus au-dessus des dents. À son bout droit, la tige porte un engrenage dont les dents sont sur la face. Cet engrenage fait tourner un petit engrenage sur une tige verticale, et un très grand anneau plat, le balancier, est posé sur le haut de la tige verticale comme un dessus de table.",
  parts: {
    wheel: { name: "Roue d’échappement", note: "Le ressort de la montre, non montré, cherche toujours à la faire tourner. Ses dents du haut passent sous la tige oscillante. Regarde le point rouge tourner par petits pas." },
    verge: { name: "Tige, lames et engrenage", note: "La tige oscille d’avant en arrière. Ses deux lames sont inclinées en sens contraires, et chaque dent doit coincer une lame de côté pour passer. L’engrenage au bout a ses dents sur la face." },
    balance: { name: "Balancier", note: "Un grand anneau sur une tige verticale munie d’un petit engrenage. Les engrenages le font osciller trois fois plus loin que la tige oscillante. C’est son poids qui fait durer chaque battement." }
  },
  controls: { tau: { label: "Traction du ressort", presets: { "60": "Faible", "100": "Moyenne", "160": "Forte" } } },
  readouts: { beat: "Battements", swing: "Oscillation" },
  how: [
    "Le ressort fait tourner la roue d’échappement, donc les dents du haut passent sous la tige de droite à gauche. Une dent rencontre la première lame. La lame est inclinée, donc la dent la coince de côté, et cela fait tourner la tige. Les engrenages transmettent la rotation au grand balancier.",
    "La lame s’écarte jusqu’à ce que la dent passe son bord. La roue saute en avant, mais une autre dent rencontre aussitôt la seconde lame. Cette lame est inclinée dans l’autre sens, donc la tige est maintenant repoussée. Le lourd balancier met un moment à s’arrêter, et pendant ce temps, la lame repousse même un peu la roue en arrière. Puis le balancier oscille dans l’autre sens. Chaque poussée et chaque passage est un battement.",
    "Rien ici ne donne le rythme, sauf le poids du balancier. Si le ressort tire plus fort, le balancier est lancé plus vite d’avant en arrière, et la montre avance. C’est pourquoi les montres anciennes gardaient mal l’heure. Essaie Faible, puis Forte, et compte les battements."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown ne donne aucune description, donc le fonctionnement des deux palettes est la meilleure lecture possible de son image. Elles sont faites ici comme des lames plates posées en biais sur la tige. Les piliers, le socle, le nombre de dents et les dimensions sont inventés. Le pont qui tient le haut du balancier dans une vraie montre est omis, et le ressort qui entraîne la roue aussi. Le frottement qui garde l’oscillation régulière est une simple estimation.",
  values: { " a min": " par minute" },
  text: "Un échappement de montre à l’ancienne."
});
