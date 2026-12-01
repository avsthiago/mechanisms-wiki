M507.tr(395, {
  title: "Robinet à quatre voies",
  lede: "Un boisseau rond tourne dans un corps muni de quatre tuyaux. Deux passages courbes percés dans le boisseau relient les tuyaux deux à deux. Un quart de tour change les paires, et la vapeur va donc à l’autre bout du cylindre.",
  alt: "Une coupe d’un boisseau rond logé dans un corps carré. Quatre tuyaux sortent du corps en haut, en bas, à gauche et à droite. Deux passages courbes du boisseau relient des tuyaux voisins. Ils sont colorés pour montrer la vapeur qui entre et la vapeur usée qui sort.",
  parts: {
    plug: { name: "Boisseau", note: "La pièce ronde qui tourne. Le point rouge montre de combien elle a tourné. Les deux passages courbes sont percés dedans." },
    steam: { name: "Vapeur fraîche", note: "Elle arrive par le tuyau du haut, traverse un passage du boisseau et sort vers un bout du cylindre." },
    exhaust: { name: "Vapeur usée", note: "Elle revient de l’autre bout du cylindre, traverse l’autre passage et sort par le tuyau du bas." }
  },
  controls: { pos: { label: "Position du boisseau", options: { "1": "Vapeur à gauche", "2": "Vapeur à droite" } } },
  closed: "Corps",
  readouts: { in: "La vapeur va à", out: "L’échappement sort de" },
  how: [
    "La vapeur arrive par le tuyau du haut. Les tuyaux de gauche et de droite vont aux deux bouts d’un cylindre à vapeur. Le tuyau du bas laisse s’échapper la vapeur usée. Le boisseau a deux passages courbes. Chacun relie deux tuyaux voisins.",
    "Dans la première position, un passage relie le tuyau du haut au tuyau de gauche. La vapeur fraîche pousse le piston par la gauche. L’autre passage relie le tuyau de droite au tuyau du bas, donc la vapeur du côté droit est chassée.",
    "Tourne le boisseau d’un quart de tour et les passages se déplacent vers la paire de tuyaux suivante. Maintenant la vapeur fraîche va au bout droit et le bout gauche s’échappe. Choisis chaque position et regarde les couleurs. Choisis Fermé pour voir le robinet comme on le voit de l’extérieur."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown, qui montre les deux positions côte à côte. Ici, un seul boisseau tourne entre elles. Le corps, sa plaque arrière et la longueur des tuyaux ont été inventés. Le boisseau et le corps sont coupés pour que tu voies les passages. Le cylindre vers lequel mènent les tuyaux n’est pas dessiné. Dans la réalité, le boisseau est tourné par un levier à main, ce qui est laissé de côté.",
  values: { "Left end": "Bout gauche", "Right end": "Bout droit", "Shut": "Fermé" },
  text: "Robinet à quatre voies, employé autrefois sur les machines à vapeur pour admettre et évacuer la vapeur du cylindre. Les deux positions représentées sont obtenues par un quart de tour du boisseau. En supposant que la vapeur entre par le haut, dans la figure du haut l’échappement se fait par le bout droit du cylindre, et dans la figure du bas il se fait par le bout gauche, la vapeur entrant, bien entendu, par l’orifice opposé."
});
