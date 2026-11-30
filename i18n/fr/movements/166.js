M507.tr(166, {
  title: "Manivelle et tige à fente",
  lede: "Un disque fait tourner une cheville en cercle. La cheville est dans une longue fente au bout d’une tige. La tige tire un moule d’avant en arrière, mais à chaque bout de la course la cheville glisse le long de la fente et le moule attend. Une presse à briques s’en sert pour laisser à l’argile le temps de tomber dedans.",
  alt: "Un grand disque rond avec une cheville rouge près de son bord. Une tige plate passe en travers du disque avec une boucle arrondie à fente autour de la cheville, et va vers la droite jusqu’à un moule vert sur une table.",
  parts: {
    disc: { name: "Disque de manivelle et arbre", note: "Un disque rond sur un arbre. Il porte la cheville, donc la cheville décrit un cercle quand le disque tourne." },
    pin: { name: "Bouton de manivelle", note: "La cheville rouge fixée au disque. Regarde-la glisser le long de la fente à chaque bout de la course." },
    rod: { name: "Tige à fente", note: "Une tige avec une longue fente au bout. La cheville ne la tire ou ne la pousse que lorsqu’elle arrive à un bout de la fente. Entre les deux, la tige attend." },
    mould: { name: "Moule à briques", note: "Le bloc au bout éloigné de la tige. Il glisse sur une table et s’arrête à chaque bout de sa course." }
  },
  controls: { w: { label: "Longueur de la fente", options: { 10: "Courte", 23: "Comme sur le dessin", 45: "Longue" } } },
  readouts: { x: "Position du moule", s: "Course" },
  how: [
    "Le disque tourne et la cheville rouge décrit un cercle. La tige a une longue fente au bout, et la cheville y est placée. Le bout éloigné de la tige est attaché à un moule qui glisse sur une table.",
    "Vers le milieu de la course, la cheville appuie sur un bout de la fente et entraîne la tige et le moule. Près de chaque bout de la course, la cheville se déplace plus en travers que dans le sens de la tige, donc elle glisse seulement dans la fente et le moule reste immobile. Dans une presse à briques, le moule attend à un bout pendant que l’argile tombe, et à l’autre pendant qu’on retire la brique.",
    "Essaie Courte, puis Longue. Une fente courte donne une longue course et de courts repos. Une fente longue donne une courte course et de longs repos. Regarde l’affichage de la course passer de En mouvement à À l’arrêt."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. La table, le moule, la plaque derrière le disque et toutes les dimensions ont été inventés. Les fentes courte et longue ont été ajoutées pour comparer.",
  values: { "Moving": "En mouvement", "Resting": "À l’arrêt" },
  text: "La rotation du disque portant le bouton de manivelle donne un mouvement de va-et-vient à la bielle, et la fente permet à la tige de rester au repos à la fin de chaque course ; on l’a employé dans une presse à briques, où la bielle tire un moule en arrière et en avant, et lui permet de rester au repos à la fin de chaque course, afin que l’argile y soit déposée et que la brique en soit retirée."
});
