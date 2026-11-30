M507.tr(483, {
  title: "Compteur à gaz sec",
  lede: "Ce compteur mesure le gaz sans aucune eau à l’intérieur. Le gaz remplit tour à tour deux paires de soufflets en cuir et pousse leurs plaques d’avant en arrière. Les plaques actionnent un tiroir qui envoie le gaz vers les soufflets suivants, et chaque remplissage est compté.",
  alt: "Un bâti avec une étagère près du haut. Sous l’étagère, deux soufflets ronds en cuir sont côte à côte, chacun partagé en deux par une plaque ronde au milieu. Des tiges droites derrière les soufflets sont balancées par les plaques. Au-dessus de l’étagère, un tiroir rond se trouve sous un petit pont, avec une manivelle dessus reliée aux tiges par des barres de liaison.",
  parts: {
    bellows: { name: "Soufflets", note: "Des poches de cuir, deux de chaque côté. Chacune se remplit de gaz, puis est écrasée jusqu’à être vide. Leur taille est connue." },
    plates: { name: "Plaques et tiges droites", note: "Chaque plaque mobile est poussée d’avant en arrière par le gaz. Des bras font tourner un peu, de chaque côté, la tige droite placée derrière elle." },
    links: { name: "Manivelle et barres de liaison", note: "Des barres de liaison relient les deux tiges à une manivelle. Ses deux chevilles sont à un quart de tour l’une de l’autre, donc la manivelle ne se bloque jamais. Regarde la marque rouge." },
    valve: { name: "Tiroir", note: "Tourne avec la manivelle. Il laisse entrer le gaz dans les poches qui se remplissent et sortir de celles qui se vident." }
  },
  readouts: { f: "Remplissages", v: "Gaz" },
  speed: { label: "Débit de gaz", unit: " tours/min" },
  how: [
    "Chaque plaque mobile partage son côté en deux poches de cuir. Le tiroir laisse entrer le gaz dans une poche, et le gaz pousse la plaque. La poche de l’autre côté de la plaque est écrasée, et son gaz part vers la maison. Ensuite le tiroir échange les deux.",
    "Les plaques ne peuvent rien faire tourner toutes seules, donc chacune balance une tige droite derrière elle. Des barres de liaison, reliées au haut des deux tiges, font tourner la manivelle, et la manivelle fait tourner le tiroir. Les deux côtés se déplacent avec un quart de tour de décalage, donc une plaque pousse toujours fort pendant que l’autre fait demi-tour au bout de sa course.",
    "Chaque poche contient une quantité de gaz connue, donc chaque remplissage compte la même quantité. Change le débit de gaz : les plaques se déplacent plus vite, mais le gaz compté à chaque remplissage reste le même."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Le tiroir de Brown est un tiroir plat coulissant ; ici il est dessiné comme un tiroir rond qui tourne, et ses passages ne sont pas montrés. Les bras, les barres de liaison, le pont au-dessus du tiroir, les tailles et la quantité de gaz par tour sont inventés. Le compteur est laissé de côté ; les valeurs affichées font son travail.",
  values: {},
  text: "Compteur à gaz sec. Il se compose de deux chambres en forme de soufflets, A, A’, qui sont remplies tour à tour de gaz et vidées par un tiroir, B, semblable au tiroir d’une machine à vapeur, actionné par les chambres, A, A’. La capacité des chambres étant connue, et le nombre de fois où elles sont remplies étant enregistré par un mécanisme à cadran, la quantité de gaz qui passe dans le compteur est indiquée sur les cadrans."
});
