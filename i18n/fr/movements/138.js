M507.tr(138, {
  title: "Came sous une tige",
  lede: "Une plaque plate à trois pointes tourne sur son centre. Une tige droite repose sur son bord et glisse de haut en bas dans deux guides. La tige monte sur chaque pointe et descend dans chaque creux, donc un tour donne trois levées.",
  alt: "Une plaque plate à trois lobes pointus avec des creux courbes entre eux, qui tourne dans un disque rond pâle. Une tige droite au pied pointu repose sur son bord du haut. Deux petits blocs de guidage sur un montant tiennent la tige droite.",
  parts: {
    cam: { name: "Came à trois pointes", note: "Une plaque plate avec trois pointes et un creux entre chaque paire. Son bord est la seule chose que touche la tige." },
    rod: { name: "Tige", note: "Elle repose sur la came par son propre poids. Deux guides la gardent droite, donc elle ne peut que glisser de haut en bas." },
    mark: { name: "Bague repère", note: "Une bague sur la tige. Regarde-la : elle monte et descend trois fois à chaque tour de la came." }
  },
  controls: { lift: { label: "Hauteur des pointes", options: { "30": "Basse", "55": "Comme sur le dessin", "80": "Haute" } } },
  readouts: { lift: "Levée de la tige", vel: "Vitesse de la tige" },
  how: [
    "Regarde le pied pointu de la tige. Au début, il est dans un creux, là où le bord de la came est le plus près du centre. Quand la came tourne, le bord s’écarte vers une pointe, et il pousse la tige vers le haut.",
    "Quand la pointe passe sous la tige, la tige est à son point le plus haut. Puis le bord s’éloigne de nouveau et la tige redescend. La montée est rapide près des pointes et lente aux creux, donc la tige se déplace à une vitesse qui change. Elle s’arrête un instant en haut et en bas.",
    "Fais faire un tour complet à la came et compte les levées : trois, une pour chaque pointe. Essaie Basse, Comme sur le dessin et Haute, et regarde la mesure de la levée."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Les dimensions, la courbe du bord, le pied pointu, les deux guides, le montant, la plaque du fond et le socle ont été inventés. Brown dessine les pointes régulièrement espacées, et elles le sont ici. Le disque pâle tourne avec la came. Brown ne dit pas ce qui garde la tige en bas, donc elle n’est tenue que par son poids. La hauteur de la tige est calculée exactement d’après le bord de la came. Le choix de la hauteur des pointes a été ajouté pour comparer.",
  text: "En faisant tourner la came du bas, un mouvement rectiligne alternatif variable est communiqué à la tige qui repose sur elle."
});
