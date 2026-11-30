M507.tr(439, {
  title: "Seau qui se vide tout seul",
  lede: "Un seau et un lourd poids sont suspendus aux deux bouts d’une corde passant sur une poulie. L’eau qui tombe dans le seau le rend plus lourd, donc il descend. En bas, une soupape s’ouvre et l’eau s’écoule, et le poids remonte le seau. Un filet d’eau régulier donne un mouvement de va-et-vient vertical.",
  alt: "Une poulie sur un poteau avec une corde passée dessus. Un seau en bois est suspendu à droite sous une auge qui y verse de l’eau. Un lourd poids est suspendu à gauche. Une courte tige de soupape dépasse sous le seau, au-dessus du sol.",
  parts: {
    pulley: { name: "Poulie", note: "Une roue sur un poteau, sur laquelle passe la corde. Elle tourne dans un sens quand le seau descend et dans l’autre quand il remonte." },
    cord: { name: "Corde", note: "Elle relie le seau au poids. Quand un côté descend, l’autre monte." },
    bucket: { name: "Seau", note: "Il se remplit par l’auge. Son poids change quand l’eau entre et sort, et c’est ce qui le fait bouger." },
    weight: { name: "Contrepoids", note: "Plus lourd que le seau vide, plus léger que le seau plein. Il l’emporte quand le seau est vide et perd quand il est plein." },
    valve: { name: "Tige de soupape", note: "Une courte tige sous le seau. Quand elle heurte le sol, elle est repoussée vers le haut et ouvre le trou, donc l’eau s’écoule. Regarde-la." }
  },
  controls: { flow: { label: "Eau versée", presets: { 1: "Un filet", 2: "Régulier", 5: "Un torrent" } } },
  readouts: { w: "Eau", v: "Soupape", n: "Allers-retours" },
  how: [
    "L’eau coule de l’auge dans le seau. Quand le seau s’alourdit, il commence à descendre, et le poids de l’autre côté de la poulie est tiré vers le haut.",
    "Quand la tige sous le seau heurte le sol, elle est repoussée et ouvre un trou au fond. L’eau s’écoule. Maintenant le seau est plus léger que le poids, donc le poids descend et le seau est remonté jusqu’à l’auge. La soupape se ferme quand elle quitte le sol.",
    "Essaie un filet : le seau met longtemps à se remplir, donc il attend en haut. Essaie un torrent : il se remplit si vite pendant la montée qu’il repart avant d’arriver en haut."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Le poteau derrière la poulie, le sol et l’auge ont été inventés pour que la machine tienne debout. Les poids, la taille du trou et les vitesses sont choisis pour que le cycle marche. Un anneau au pied du seau laisse l’eau s’écouler en dessous. Le mouvement est calculé d’après les poids, avec un peu de résistance de l’air et de la poulie.",
  values: { "open": "ouverte", "shut": "fermée" },
  text: "Une méthode pour obtenir un mouvement alternatif à partir d’une chute d’eau continue, au moyen d’une soupape dans le fond du seau qui s’ouvre en heurtant le sol et vide ainsi le seau, lequel est amené à remonter par l’action d’un contrepoids placé de l’autre côté de la poulie sur laquelle il est suspendu."
});
