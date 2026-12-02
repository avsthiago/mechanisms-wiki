M507.tr(323, {
  title: "Règle à parallèles à roulettes",
  lede: "Une large règle porte une tige avec une roue striée à chaque bout. Les roues roulent sur le papier et tournent toujours dans le même sens, donc la règle ne peut rouler que tout droit. Un crayon passé le long de son bord trace des lignes qui ne se rencontrent jamais.",
  alt: "Une large règle plate posée sur une feuille de papier. Une tige court le long de son milieu, avec une grande roue striée à chaque bout, chacune dans une petite monture. La règle roule vers le haut de la page pendant qu’un crayon trace des lignes le long de son bord.",
  parts: {
    ruler: { name: "Règle", note: "Une large planche plate. La tige est tenue dans des montures à ses bouts, et son long bord guide le crayon." },
    wheels: { name: "Roues striées", note: "Elles se logent dans des fentes de la règle et dépassent un peu en dessous. Les stries accrochent le papier, donc les roues ne peuvent pas glisser de côté." },
    axle: { name: "Tige", note: "Elle relie les deux roues pour qu’elles tournent toujours ensemble et à la même vitesse." },
    pencil: { name: "Crayon", note: "Il trace le long du bord arrière de la règle, donc les lignes restent visibles pendant qu’elle roule. Regarde les lignes s’accumuler." }
  },
  controls: { step: { label: "Espace entre les lignes", presets: { "8": "Serré", "16": "Moyen", "24": "Large" } } },
  speed: { label: "Vitesse", unit: " cycles/min" },
  readouts: { s: "Roulé", n: "Lignes" },
  how: [
    "Les deux roues sont sur une même tige, donc elles tournent ensemble à la même vitesse. Les deux bouts de la règle avancent de la même longueur. C’est pourquoi la règle ne peut pas pivoter.",
    "Les stries mordent dans le papier, donc les roues roulent au lieu de glisser. Le crayon passe chaque fois le long du même bord, et chaque ligne est parallèle à la précédente.",
    "Essaie l’espace serré, puis large. La règle roule plus loin pour des écarts plus larges, et les roues tournent davantage."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. La feuille de papier et le crayon ont été ajoutés pour montrer les lignes. Les stries des roues sont simplement dessinées, et toutes les dimensions sont inventées.",
  values: { "of": "sur" },
  text: "Règle à parallèles composée d’une simple règle droite B, avec un essieu attaché C, et d’une paire de roues A, A. Les roues, qui ne dépassent que très peu à travers la face inférieure de la règle, ont leurs bords entaillés pour mordre le papier et garder la règle toujours parallèle à toutes les lignes tracées avec elle."
});
