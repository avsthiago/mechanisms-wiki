M507.tr(22, {
  title: "Poulies suspendues chacune à sa propre corde",
  lede: "Plusieurs poulies pendent l’une au-dessus de l’autre, chacune dans sa propre boucle de corde. Chaque poulie divise la force par deux, donc avec trois poulies tu soulèves huit fois ce que tu tires. En échange, la charge monte très lentement.",
  alt: "Une poutre avec une poulie fixe à son bout droit. En dessous, trois poulies pendent en ligne oblique, chacune dans une boucle de corde attachée à la poutre et à la poulie du dessus. Une charge pend à la poulie la plus basse, et le bout libre de la corde descend de la poulie fixe jusqu’à un treuil à manivelle.",
  parts: {
    frame: { name: "Poulie du haut", note: "Fixée sous la poutre. Elle ne fait que renvoyer la corde, pour que tu tires vers le bas au lieu de vers le haut." },
    pulleys: { name: "Poulies mobiles", note: "Chacune pend dans sa propre boucle de corde. Chacune monte deux fois moins vite que celle du dessus." },
    rope: { name: "Cordes", note: "Chaque boucle est attachée à la poutre par un bout et à la poulie du dessus par l’autre. Regarde la marque rouge pour voir de combien le bout libre est tiré." },
    weight: { name: "Charge", note: "100 kg, suspendus à la poulie la plus basse. C’est elle qui monte le plus lentement." },
    winch: { name: "Treuil", note: "Un tambour tourné par une manivelle. Il enroule le bout libre de la corde, pour que tu voies combien de corde est tirée." }
  },
  controls: { n: { label: "Poulies mobiles" } },
  readouts: { r: "Corde tirée", l: "Charge montée" },
  how: [
    "Regarde la poulie la plus basse. Elle pend dans une boucle de corde. Un bout est attaché à la poutre et l’autre à la poulie du dessus. Deux cordes la tiennent donc, et chacune porte la moitié de la charge.",
    "La poulie du dessus fait de même. Elle n’a à tenir que cette moitié, et ses deux cordes se la partagent encore. Avec 3 poulies, 100 kg deviennent 50, puis 25, puis 12,5 kg dans ta main. Cela fait 2 × 2 × 2 = 8 fois moins.",
    "Regarde maintenant les vitesses. Chaque poulie monte deux fois moins vite que celle du dessus. Tire 8 cm de corde et les poulies montent de 4 cm, 2 cm et 1 cm. Essaie 2 poulies, puis 4, et compare de combien la charge bouge."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown, qui montre 3 poulies mobiles ; la commande te permet aussi d’essayer 2 ou 4. Brown laisse pendre le bout de la corde ; ici, il descend tout droit jusqu’à un treuil. Le treuil, les cadres autour des poulies, les anneaux et la charge sont inventés. De vraies poulies frottent sur leurs axes et ont leur propre poids, donc une vraie traction est un peu plus grande.",
  text: "Ce sont différentes dispositions de poulies. La règle suivante s’applique à ces poulies :—Dans un système de poulies où chaque poulie est embrassée par une corde attachée à un bout à un point fixe et à l’autre au centre de la poulie mobile, l’effet de l’ensemble sera égal au nombre 2, multiplié par lui-même autant de fois qu’il y a de poulies mobiles dans le système."
});
