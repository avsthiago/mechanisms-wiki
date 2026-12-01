M507.tr(199, {
  title: "Crémaillère à rappel à lanterne",
  lede: "Une roue avec des chevilles d’un seul côté tourne régulièrement dans un sens, et pourtant le cadre qui l’entoure glisse vers la droite, puis revient vers la gauche. Les chevilles poussent des dents le long du haut de l’ouverture, puis des dents le long du bas. Les calandres, des machines qui pressent le linge mouillé, s’en servaient pour faire aller et venir un lourd coffre.",
  alt: "Un long cadre plat avec une ouverture en son milieu. Une rangée de dents pend du haut de l’ouverture et une autre se dresse du bas. Chaque rangée commence par une longue dent. Un petit pignon à lanterne, un disque pâle avec cinq chevilles rondes sortant d’un côté, est placé dans l’ouverture. Quatre galets tiennent le cadre en haut et en bas.",
  parts: {
    pinion: { name: "Pignon à lanterne", note: "De courtes chevilles bleues qui sortent d’un disque pâle, sur moins de la moitié de son bord. Un arbre venant de derrière le fait tourner toujours dans le même sens. Regarde la cheville rouge." },
    frame: { name: "Cadre", note: "Il glisse d’avant en arrière. Des dents pendent du haut de son ouverture et se dressent du bas. Une longue première dent sur chaque rangée attrape les chevilles à leur arrivée." },
    rollers: { name: "Galets", note: "Quatre roues qui tiennent le cadre par ses bords du haut et du bas. Elles le laissent glisser de côté, mais pas monter ni descendre." }
  },
  controls: { dir: { label: "Le pignon tourne", options: { cw: "Dans le sens horaire", ccw: "Dans le sens antihoraire" } } },
  readouts: { pos: "Cadre", dir: "Déplacement" },
  how: [
    "Un arbre venant de derrière fait tourner un petit disque dont sortent des chevilles rondes. On l’appelle pignon à lanterne, car les anciens ressemblaient à une lanterne. Pendant que les chevilles passent en haut, elles attrapent les dents du haut et poussent le cadre dans un sens.",
    "Les chevilles couvrent moins de la moitié du disque. Quand elles arrivent aux dents du bas, elles ont donc déjà lâché celles du haut. Elles poussent alors le cadre dans l’autre sens. Un instant, pendant que les chevilles tournent à l’extrémité, aucune cheville ne touche aucune dent et le cadre reste immobile. La longue première dent de chaque rangée garantit que la première cheville tombe dans le bon creux.",
    "Essaie Dans le sens horaire, puis Dans le sens antihoraire. Regarde quelle dent la première cheville rencontre chaque fois."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Les supports des galets, la planche derrière et toutes les tailles sont inventés. Les chevilles ne sont tenues qu’à l’arrière, pour qu’elles et les dents restent visibles. Les chevilles lâchent une rangée juste avant d’atteindre l’autre, donc les dents doivent être peu profondes. La forme de chaque dent a été calculée d’après les trajectoires des chevilles, si bien qu’aucune cheville ne heurte jamais une dent.",
  values: { "Still": "À l’arrêt", "Right": "Vers la droite", "Left": "Vers la gauche" },
  text: "Une autre forme de crémaillère à rappel. Le pignon à lanterne tourne continuellement dans un seul sens, et donne un mouvement de va-et-vient au cadre carré, guidé par des galets ou des rainures. Le pignon n’a de dents que sur moins de la moitié de sa circonférence, de sorte que, pendant qu’il engrène un côté de la crémaillère, la moitié sans dents est dirigée contre l’autre. La grosse dent au début de chaque crémaillère est faite pour assurer que les dents du pignon soient bien en prise."
});
