M507.tr(211, {
  title: "Pignon intermittent avec courbe de verrouillage",
  lede: "Une grande roue tourne tout le temps, mais la petite roue à côté, appelée pignon, ne tourne que de temps en temps. Chaque fois que la grande fait un tour, la petite fait exactement un tour, puis s’arrête. Pendant qu’elle attend, elle est bloquée et ne peut pas glisser.",
  alt: "Une grande roue avec des dents sur une partie seulement de son bord, le reste du bord étant lisse. À côté, à gauche, une petite roue avec un bras courbe à l’avant et une plaque verte derrière, dont le bord est creusé pour épouser le bord lisse. Une petite cheville se dresse sur la face de la grande roue, juste avant ses dents.",
  parts: {
    wheel: { name: "Grande roue", note: "Elle tourne régulièrement. Elle a des dents sur environ un tiers de son bord et un bord lisse sur le reste. La cheville rouge sur sa face est celle qu’il faut regarder." },
    pinion: { name: "Petite roue", note: "Elle a des dents sur tout son pourtour. Elle fait un tour chaque fois que les dents de la grande roue passent, puis elle attend." },
    guide: { name: "Pièce de guidage", note: "Un bras à l’avant de la petite roue. La cheville de la grande roue le frappe et fait partir la petite roue, pour que les premières dents s’engrènent bien." },
    lock: { name: "Plaque de verrouillage", note: "Une plaque derrière la petite roue. Son bord est creusé selon la même courbe que le bord lisse de la grande roue. Elle tient donc la petite roue immobile pendant que le bord glisse." }
  },
  readouts: { out: "Petite roue", n: "Tours" },
  how: [
    "La grande roue tourne régulièrement. Pendant presque tout son tour, la petite roue reste immobile. Puis la cheville rouge de la grande roue frappe le bras courbe de la petite. La petite roue se met en mouvement, les dents s’engrènent et lui font faire un tour complet. Ensuite, elle s’arrête de nouveau.",
    "Derrière la petite roue, il y a une plaque verte. Son bord est creusé selon la même courbe que le bord lisse de la grande roue. Pendant que le bord lisse passe, il glisse dans ce creux. La plaque ne peut pas tourner sans mordre sur le bord, donc la petite roue est bloquée. Là où la grande roue a des dents, le disque lisse derrière elles est découpé, et la plaque verte est libre de tourner.",
    "Regarde le compteur de tours. Chaque tour de la grande roue en ajoute exactement un. Ralentis beaucoup la vitesse et regarde la cheville faire partir la petite roue avant l’arrivée de la première dent."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. La plaque et le socle qui portent les arbres, les dimensions, le nombre de dents et la forme de la pièce de guidage ont été inventés. La pièce de verrouillage et le guide de Brown sont difficiles à distinguer. Ici, la plaque de verrouillage est donc derrière la petite roue, et le bord lisse de la grande roue est un disque derrière ses dents. Le mouvement a été calculé pour que la cheville et les dents fassent faire à la petite roue exactement un tour, sans que rien ne frotte. Comme dans une vraie machine, la petite roue part et s’arrête avec un petit choc.",
  values: { " turns": " tours", " turn": " tour" },
  text: "Un mouvement rotatif continu de la grande roue donne un mouvement rotatif intermittent à l’arbre du pignon. La partie du pignon représentée à côté de la roue est taillée selon la même courbe que la partie lisse de la circonférence de la roue, et sert donc de verrou pendant que la roue accomplit une partie de révolution, jusqu’à ce que la cheville de la roue frappe la pièce de guidage du pignon, moment où l’arbre du pignon commence une autre révolution."
});
