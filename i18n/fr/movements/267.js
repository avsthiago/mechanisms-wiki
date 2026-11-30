M507.tr(267, {
  title: "Poulie à friction à bras excentriques",
  lede: "Une jante de poulie qui entraîne son arbre dans un seul sens. Tournée dans un sens, quatre bras à l’intérieur se coincent contre la jante et l’arbre tourne avec elle. Tournée dans l’autre sens, les bras glissent et l’arbre reste immobile.",
  alt: "Une large jante vue de face, avec un moyeu carré au milieu, sur l’arbre. De chaque coin du moyeu, un bras courbe s’avance, et son large bout repose contre l’intérieur de la jante. De petits ressorts poussent les bras vers l’extérieur. Une flèche au-dessus du haut à droite de la jante indique le sens des aiguilles d’une montre.",
  parts: {
    rim: { name: "Jante", note: "La jante de la poulie. Elle tourne librement sur l’arbre et elle est toujours entraînée." },
    hub: { name: "Moyeu et arbre", note: "Fixé à l’arbre. Il ne tourne que lorsque les bras serrent la jante." },
    arms: { name: "Bras", note: "Chacun tourne sur une cheville à un coin du moyeu. Son bout courbe est façonné de façon que tourner le bras vers l’avant le presse plus fort contre la jante." },
    springs: { name: "Ressorts", note: "De petits ressorts qui gardent le bout de chaque bras légèrement appuyé sur la jante." }
  },
  controls: { dir: { label: "La jante tourne", options: { against: "Contre la flèche", with: "Dans le sens de la flèche" } } },
  readouts: { rim: "Jante", shaft: "Arbre", arms: "Bras" },
  viewLabels: { "3d": "Face", side: "Côté", top: "3D" },
  how: [
    "La jante tourne librement sur l’arbre. Le moyeu est fixé à l’arbre. Quatre bras pendent à des chevilles aux coins du moyeu, et des ressorts appuient leurs bouts courbes sur l’intérieur de la jante.",
    "Chaque bras est un peu penché en arrière par rapport à la position droite. Quand la jante tourne contre la flèche, elle entraîne le bout du bras vers l’avant. Cela essaie de redresser le bras, ce qui demanderait plus de place qu’il n’y en a. Donc le bras se coince fort, et la jante entraîne le moyeu et l’arbre avec elle. Quand la jante tourne dans le sens de la flèche, elle tire le bout du bras en arrière. Cela ne fait que pencher le bras davantage, donc il ne peut pas se coincer. La jante glisse et l’arbre reste immobile.",
    "Essaie contre la flèche, puis dans le sens de la flèche, et regarde l’affichage Arbre. Les bras serrent dans un sens et glissent dans l’autre, donc l’arbre ne tourne jamais que dans un seul sens."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Les formes des bras et du moyeu suivent le dessin de façon approximative. Les bouts de travail des bras sont façonnés de façon à rester penchés en arrière par rapport à la jante du même petit angle partout où ils la touchent, ce qui est moins que l’angle auquel ils glisseraient. Les ressorts, le voile derrière la jante, le palier et le socle ont été inventés. Quand les bras glissent, on suppose qu’une charge sur l’arbre le retient immobile.",
  values: { "Gripping": "Serre", "Slipping": "Glisse" },
  text: "Poulie à friction. Quand la jante tourne dans le sens opposé à la flèche, elle donne le mouvement à l’arbre au moyen des bras excentriques pivotants ; mais quand elle tourne dans le sens de la flèche, les bras tournent sur leurs pivots et l’arbre est au repos. Les bras sont maintenus contre la jante par des ressorts."
});
