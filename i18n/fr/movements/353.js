M507.tr(353, {
  title: "Marteau à bascule en levier du premier genre",
  lede: "Une roue à pointes tourne à côté du bout court d’un long levier. Chaque pointe pousse le bout court vers le bas, donc la lourde tête de marteau à l’autre bout se soulève. Quand la pointe glisse, la tête tombe sur l’enclume.",
  alt: "Un long bras de bois repose sur un pivot en son milieu. Un lourd bloc est à son bout gauche au-dessus d’une enclume. Son bout court à droite touche une roue à quatre pointes qui se dresse sur un montant.",
  parts: {
    wheel: { name: "Roue à pointes", note: "Une roue avec des pointes autour de sa jante. Elle tourne tout le temps. Chaque pointe pousse le bout court du bras vers le bas." },
    helve: { name: "Bras oscillant", note: "Le long bras, appelé manche. Le pivot est entre ses deux bouts, donc pousser un bout vers le bas soulève l’autre." },
    head: { name: "Tête de marteau", note: "Le lourd bloc au bout long. Regarde-la monter lentement et tomber vite." },
    pivot: { name: "Pivot", note: "La cheville sur laquelle le bras oscille. Elle reste immobile." },
    anvil: { name: "Enclume", note: "Le bloc que la tête frappe. Il ne bouge pas." }
  },
  controls: { n: { label: "Pointes sur la roue", options: { 2: "2 pointes", 4: "4 pointes", 6: "6 pointes" } } },
  speed: { label: "Vitesse" },
  readouts: { h: "Tête soulevée", b: "Coups" },
  how: [
    "La roue tourne. Une pointe rencontre le bout court du bras et le pousse vers le bas. Comme le pivot est entre les bouts, le bout long avec la lourde tête monte.",
    "La pointe n’atteint qu’une certaine distance. Quand son bout glisse au-delà du bout du bras, rien ne retient le bras en haut. La tête tombe par son propre poids et frappe l’enclume. Un instant plus tard, la pointe suivante arrive.",
    "Le bout long se déplace beaucoup plus que le bout court. Une petite poussée sur le bout court donne un grand mouvement de la tête. Essaie 2 pointes, puis 6, et compte les coups à chaque tour de la roue."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Les montants qui tiennent le pivot et la roue, la base, la forme de l’enclume et toutes les dimensions ont été inventés. Les pointes sont dessinées comme de simples pointes. La tête tombe seulement sous son propre poids et rebondit un peu sur l’enclume. Le choix de 2 ou 6 pointes a été ajouté pour comparer.",
  text: "Une modification du marteau à bascule ou à came, illustré par le 74. Ici, le manche du marteau est un levier du premier genre. Dans le 74, c’est un levier du troisième genre."
});
