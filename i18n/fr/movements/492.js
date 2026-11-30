M507.tr(492, {
  title: "Crochet de décrochage d’un canot",
  lede: "Un canot est suspendu à des cordes par un crochet qui ne se détache pas tant que le canot est tenu en l’air. Une traction sur une fine corde fait tourner un levier, et le crochet lâche aussitôt. Le canot tombe à l’eau, libéré de ses cordes.",
  alt: "Un montant métallique droit avec un court bras coudé articulé à son sommet. Un crochet d’un palan au-dessus tient une cheville au bout du bras. Un levier courbe pivote au milieu du montant. Son bout haut barre le chemin de la cheville et une fine corde est attachée à son bout bas.",
  parts: {
    standard: { name: "Montant", note: "Le poteau droit boulonné au canot. Le bras et le levier y sont tous deux fixés par des chevilles." },
    tongue: { name: "Languette", note: "Un bras coudé articulé en haut du montant. Le palan tire son bout vers le haut. Regarde la cheville rouge." },
    lever: { name: "Levier et corde", note: "Il tourne au milieu du montant. Son bout haut barre le chemin de la cheville. On tire la fine corde de son bout bas pour lâcher." },
    hook: { name: "Crochet du palan", note: "Le crochet des cordes qui tiennent le canot en l’air. Il reste où il est, et le canot s’en éloigne en tombant." }
  },
  controls: { pull: { label: "Tirer la corde", options: { full: "Jusqu’au bout", part: "Un peu" } } },
  speed: { label: "Vitesse", unit: " cycles par minute" },
  readouts: { lever: "Levier", boat: "Canot" },
  how: [
    "Le canot est suspendu au crochet par la cheville. La cheville est au bout de la languette, et le palan la tire vers le haut. La languette voudrait basculer vers le haut, mais le bout haut du levier lui barre la route. Donc la cheville ne peut pas quitter le crochet.",
    "Tire la fine corde et le levier tourne au milieu du montant. Son bout haut s’abaisse et s’écarte de la cheville. Plus rien ne retient la languette. La traction du palan la fait basculer vers le haut, et la cheville sort du crochet. Le canot se détache des cordes en tombant.",
    "Essaie de tirer seulement un peu. Le levier bouge, mais son bout haut barre encore la route, donc le canot reste au crochet. Puis tire jusqu’au bout et regarde de combien le levier doit tourner avant que le canot soit lâché."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown montre un œil dans le levier que traverse la languette. Ici l’œil est dessiné comme une butée ronde qui barre la route d’une cheville sur la languette, pour qu’on voie le décrochage. La languette est un peu plus longue et son bout plus bas que sur le dessin pour que la cheville puisse se dégager du crochet. Le crochet est montré comme une large coupe ouverte. Les cordes du palan, la poutre au-dessus, la forme du levier et la corde sont inventés. Le canot n’est pas dessiné. Il serait fixé au bas du montant, donc il tombe avec lui.",
  values: { "free": "libre", "letting go": "il lâche", "held": "tenu" },
  text: "Crochet de décrochage de canot (de Brown et Level). Le montant droit est fixé au canot, et la languette articulée à son extrémité haute entre dans un œil du levier qui travaille sur un point d’appui au milieu du montant. Un appareil semblable est appliqué à chaque bout du canot. Les crochets des palans s’accrochent dans les languettes, qui sont sûres jusqu’à ce qu’on veuille détacher le canot ; alors une corde attachée au bout bas de chaque levier est tirée dans une direction telle qu’elle fait glisser l’œil du bout haut du levier hors de la languette, qui, étant alors libérée, glisse hors du crochet du palan et détache le canot."
});
