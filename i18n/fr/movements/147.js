M507.tr(147, {
  title: "Régulateur à ailettes",
  lede: "Un bras qui tourne porte deux grandes ailettes plates. Plus il va vite, plus l’air les repousse fort, et plus le bras prend du retard et monte. Cela soulève un levier qui réduit la vapeur, donc la machine garde une vitesse régulière.",
  alt: "Une traverse horizontale avec deux hautes ailettes plates à ses bouts tourne sur une broche verticale. Une lourde boule ronde est posée dessus, avec un anneau au-dessus. Deux petits galets sous les bras reposent sur des marches inclinées d’un plateau rond fixé à la broche. Un long levier part du haut de la boule et finit à un montant à droite, avec une courte tige qui pend.",
  parts: {
    drive: { name: "Arbre menant et plans inclinés", note: "La machine fait tourner cet arbre vertical, appelé broche. Un plateau rond posé dessus a deux marches inclinées, appelées plans inclinés, qui entraînent la traverse." },
    cross: { name: "Traverse et boule", note: "Elle est posée librement sur la broche. Ses galets reposent sur les plans inclinés. Elle est lourde, donc elle redescend quand la vitesse baisse." },
    fans: { name: "Ailettes", note: "Des planches plates au bout des bras. L’air les repousse. Regarde-les prendre du retard sur la broche quand elle accélère." },
    out: { name: "Levier et tige", note: "Un collier au-dessus de la boule soulève un bout du levier. La tige du levier va à la soupape de vapeur de la machine." }
  },
  controls: { weight: { label: "Poids de la traverse", options: { light: "Léger", drawn: "Moyen", heavy: "Lourd" } } },
  speed: { label: "Vitesse de la machine" },
  readouts: { lag: "Retard des ailettes", lift: "Traverse montée" },
  how: [
    "La machine fait tourner la broche. Un plateau rond sur la broche a deux marches inclinées. La traverse est posée librement sur la broche, et deux galets sous ses bras reposent sur les pentes. Donc les pentes poussent la traverse en rotation. Deux grandes ailettes plates sont fixées à ses bras.",
    "L’air repousse les ailettes, et plus elles vont vite, plus il pousse fort. À basse vitesse, la poussée est petite, et le poids garde les galets au bas des pentes. À plus grande vitesse, les ailettes prennent du retard sur la broche, et les galets montent. Cela soulève la traverse et la boule. Le levier tire alors la tige vers le haut, ce qui ferme un peu la soupape de vapeur. Quand la machine ralentit, le poids la tire vers le bas et la soupape s’ouvre.",
    "Fais glisser le curseur de vitesse de lent à rapide et regarde le retard et la montée. Essaie ensuite une traverse lourde. Il lui faut une vitesse plus haute avant de commencer à monter."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown dessine les galets sur des plans inclinés courbes sous les bras. Ici les plans inclinés sont deux marches en pente sur un plateau rond sur la broche. Le socle, la longue plaque de sol, le montant et le pivot du levier, la tige qui pend, les dimensions et la force de la poussée de l’air ont été inventés. La traverse monte en douceur quand la vitesse augmente. Les choix de poids ont été ajoutés pour comparer.",
  text: "Régulateur de machine à vapeur. Le fonctionnement est le suivant :— Au démarrage de la machine, la broche tourne et entraîne la traverse à laquelle sont attachées des ailettes, et sur laquelle sont aussi montés deux galets de friction qui s’appuient sur deux plans inclinés circulaires solidement fixés à l’arbre central, la traverse étant libre sur l’arbre. La traverse est rendue lourde, ou porte une boule ou un autre poids, et elle est entraînée par les plans inclinés circulaires. Quand la vitesse de l’arbre central augmente, la résistance de l’air aux ailes tend à retarder la rotation de la traverse ; les galets de friction montent donc sur les plans inclinés et soulèvent la traverse, à la partie haute de laquelle est relié un levier agissant sur la soupape de réglage de la machine."
});
