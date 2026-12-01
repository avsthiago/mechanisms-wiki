M507.tr(7, {
  title: "Embrayage, débrayage et inversion de marche",
  lede: "Une seule courroie peut faire tourner un arbre vertical dans un sens, dans l’autre, ou pas du tout. Il suffit de glisser la courroie de côté sur une autre poulie. Le moteur du haut n’a jamais besoin de s’arrêter ni de changer de sens.",
  alt: "Une large poulie en haut entraîne une courroie qui descend vers trois poulies étroites sur un arbre horizontal. Un arbre mince passe à l’intérieur d’un arbre creux. Deux engrenages coniques placés sur eux se font face et engrènent tous deux avec un troisième engrenage conique sur un arbre vertical. Une fourchette tient la courroie.",
  parts: {
    drive: { name: "Poulie motrice", note: "Une large poulie sur l’arbre du haut, entraînée par un moteur. Elle tourne toujours dans le même sens. Elle est assez large pour la courroie, quelle que soit sa position." },
    hollow: { name: "Arbre creux", note: "Un tube avec la poulie de gauche fixée à un bout et l’engrenage conique de droite à l’autre. La bande foncée montre qu’il tourne." },
    out: { name: "Arbre vertical", note: "Entraîné par l’engrenage conique du haut, placé entre les deux engrenages du bas. Regarde l’aiguille rouge pour voir dans quel sens il tourne." },
    belt: { name: "Courroie et fourchette", note: "La courroie transmet la rotation vers l’une des trois poulies étroites. La fourchette la glisse de côté d’une poulie à la suivante." },
    loose: { name: "Poulie folle", note: "La poulie du milieu. Elle n’est pas fixée à son arbre. Avec la courroie dessus, elle tourne seule dans le vide." },
    inner: { name: "Arbre intérieur", note: "Il passe à l’intérieur du tube et dépasse aux deux bouts. La poulie de droite est fixée à un bout et l’engrenage conique de gauche à l’autre." }
  },
  controls: { belt: { label: "Position de la courroie", options: { fwd: "Avant", loose: "Libre", rev: "Arrière" } } },
  readouts: { b: "Creux", a: "Intérieur", c: "Vertical" },
  how: [
    "Trois poulies étroites sont côte à côte sous la courroie. Seule celle qui est sous la courroie est entraînée. La fourchette glisse la courroie d’une poulie à la suivante, pendant que la poulie du haut continue de tourner dans le même sens.",
    "La poulie de gauche est fixée à un tube creux, qui porte un engrenage conique. La poulie de droite est fixée à un arbre mince qui passe dans le tube et porte un second engrenage conique à l’autre bout. Ces deux engrenages se font face de chaque côté de l’engrenage du haut. L’un fait donc tourner l’arbre vertical dans un sens, et l’autre le fait tourner dans l’autre sens.",
    "La poulie du milieu est folle, donc elle tourne seule et rien d’autre ne bouge. Essaie avant, puis libre, puis arrière, et regarde l’aiguille rouge. Un signe moins veut dire qu’un arbre tourne dans le sens contraire de la courroie. L’arbre intérieur et l’arbre creux tournent toujours en sens contraires."
  ],
  note: "Ce modèle est reconstruit d’après le dessin et la description de Brown. Les tailles, le nombre de dents et le bâti sont inventés. Brown ne montre pas comment la courroie est déplacée, donc la fourchette coulissante a été ajoutée. Il ne dit pas sur quoi tourne la poulie du milieu ; ici, elle est folle sur l’arbre creux.",
  text: "Une méthode pour embrayer, débrayer et inverser l’arbre vertical à gauche. La courroie est montrée sur la poulie du milieu des trois poulies des arbres du bas, a, b ; cette poulie est folle, et par conséquent aucun mouvement n’est communiqué à ces arbres. Quand la courroie est déplacée sur la poulie de gauche, qui est fixe sur l’arbre creux, b, portant l’engrenage conique, B, le mouvement est communiqué dans un sens à l’arbre vertical ; et quand elle est déplacée sur la poulie de droite, le mouvement est transmis par l’engrenage, A, fixe sur l’arbre, a, qui passe à l’intérieur de b, et le sens de l’arbre vertical est inversé."
});
