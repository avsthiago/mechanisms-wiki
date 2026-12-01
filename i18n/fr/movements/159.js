M507.tr(159, {
  title: "Pédale, cordon et poulie",
  lede: "Une planche pour le pied, appelée pédale, est enfoncée. Un cordon tire une cheville d’un grand disque et le fait tourner. Un cordon ne peut que tirer, donc le poids du disque le fait continuer pendant que la pédale remonte.",
  alt: "Un grand disque sur un support à gauche a une cheville près de son bord. Un cordon va de la cheville vers le haut, passe sur une petite roue, puis descend tout droit jusqu’à une longue planche de pédale articulée sur un support à droite.",
  parts: {
    treadle: { name: "Pédale", note: "Une longue planche articulée à son bout de droite. Un pied appuie sur le bout libre. Le cordon est attaché près du milieu." },
    cord: { name: "Cordon", note: "Un seul cordon, attaché à la pédale et à la cheville. Il peut tirer mais pas pousser. Regarde la marque rouge glisser le long." },
    wheel: { name: "Petite roue", note: "Elle change le chemin du cordon, de haut en bas à le long du disque. Elle tourne avec le cordon, donc le cordon ne frotte pas." },
    disc: { name: "Disque", note: "La grande roue qu’on fait tourner. Son poids la fait continuer quand le cordon ne tire plus." },
    peg: { name: "Bouton de manivelle", note: "Une courte cheville du disque, avec le cordon attaché dessus. Regarde-la faire un cercle." }
  },
  controls: { pin: { label: "Distance du bouton de manivelle au centre", unit: "% du rayon", presets: { 20: "Près du moyeu", 35: "Moyen", 50: "Près du bord" } } },
  speed: { label: "Vitesse du disque", unit: " tr/min" },
  readouts: { drop: "Pédale", cord: "Cordon" },
  how: [
    "Enfonce la pédale. La partie du cordon entre la pédale et la petite roue s’allonge. Donc le cordon de l’autre côté est tiré vers l’intérieur, et il tire la cheville vers le haut et en rond. La marque rouge glisse le long du cordon pendant qu’il bouge.",
    "Un cordon peut tirer mais pas pousser. Quand la cheville a passé le point le plus proche de la petite roue, le cordon ne peut plus tirer. Le poids du disque le fait continuer de tourner. La pédale remonte et le cordon devient lâche et pend. Quand la cheville revient, le cordon se tend et la course suivante commence.",
    "Essaie la cheville près du moyeu, puis près du bord. Près du bord, la cheville fait un plus grand cercle. La pédale doit alors descendre bien plus bas pour la tirer."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Les supports, le socle et le haut montant qui tient la petite roue ont été inventés. La cheville est plus près du moyeu que sur le dessin, pour que la pédale n’ait pas à descendre aussi bas. Le disque tourne à vitesse constante, comme le ferait une lourde roue, et la pédale le suit. Les dimensions et la quantité de mou ont été inventées.",
  values: { "Slack": "Lâche", "Taut": "Tendu" },
  text: "Une modification du n° 158, un cordon et une poulie étant substitués à la bielle."
});
