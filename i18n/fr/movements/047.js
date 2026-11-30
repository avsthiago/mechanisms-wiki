M507.tr(47, {
  title: "Embrayage à friction",
  lede: "Deux arbres se rejoignent bout à bout. Un cône sur l’un peut être poussé dans une coupe sur l’autre, et le frottement fait tourner le second arbre. Une lourde machine démarre alors doucement au lieu d’une secousse brutale.",
  alt: "Un arbre avec une large coupe à son bout, montrée avec un quart enlevé. Un cône sur un second arbre se loge dans la coupe. Un levier en dessous fait glisser le cône dedans et dehors.",
  parts: {
    drive: { name: "Coupe motrice", note: "Une large coupe fixée au bout de l’arbre moteur. Un quart est enlevé pour que tu voies l’intérieur. Sa paroi intérieure est inclinée comme l’intérieur d’un bol." },
    cone: { name: "Cône coulissant", note: "Il se loge dans la coupe. Il glisse le long de l’arbre entraîné mais tourne toujours avec lui. Regarde la bande sombre sur sa face." },
    out: { name: "Arbre entraîné", note: "Il porte une longue clavette, appelée languette, le long de laquelle glisse le cône. Son bout tourne librement dans un trou de la coupe." },
    lever: { name: "Levier", note: "Il pousse le cône dans la coupe ou l’en retire. Son haut est dans une bague logée dans une gorge autour du moyeu du cône." }
  },
  controls: { clutch: { label: "Embrayage", options: { in: "Enclenché", out: "Débrayé" } } },
  readouts: { in: "Arbre moteur", out: "Arbre entraîné" },
  closed: "Coupe",
  how: [
    "L’arbre moteur et sa coupe tournent tout le temps. L’arbre entraîné ne tourne que quand le cône est enfoncé dans la coupe. Alors le côté incliné du cône et la paroi inclinée de la coupe frottent fort l’un contre l’autre.",
    "Le frottement n’est pas une prise ferme. Au début la coupe glisse sur le cône, et l’arbre entraîné prend de la vitesse peu à peu. Quand les deux tournent à la même vitesse, ils cessent de glisser et tournent d’un bloc. Retire le cône et l’arbre entraîné ralentit lentement.",
    "Essaie Débrayé et attends que l’arbre entraîné s’arrête. Puis essaie Enclenché. Regarde sa vitesse monter dans l’affichage au lieu de sauter. Choisis Fermé pour voir la coupe entière, telle qu’elle est vue de l’extérieur."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown, qui montre l’embrayage coupé en deux. Ici seul un quart de la coupe est enlevé, pour que tu voies le cône à l’intérieur. Les tailles, la pente du cône, les supports et la forme du levier ont été inventés. Brown ne montre pas où finit l’arbre entraîné ; ici il tourne dans un trou du moyeu de la coupe. L’accélération est un modèle simple : le frottement ajoute la même vitesse chaque seconde jusqu’à ce que les deux arbres s’égalent.",
  values: {},
  text: "Un manchon d’embrayage à friction, embrayé et débrayé par le levier du bas. On l’emploie pour relier et séparer de lourdes machines. L’œil du disque de droite a une fente qui glisse sur une longue clavette ou languette fixée sur l’arbre."
});
