M507.tr(408, {
  title: "Centrolinéaire",
  lede: "Une longue lame a deux jambes plates fixées à son bout, sous un angle donné. Les jambes s’appuient contre deux pointes plantées dans le papier. Quel que soit le déplacement de l’outil, la lame vise toujours un même point lointain, hors de la page. Un crayon le long de la lame trace des lignes qui se rejoignent toutes en ce point.",
  alt: "Vu de dessus : une longue lame plate se termine par un disque rond, avec deux jambes plates qui s’écartent du disque vers le haut à gauche et vers le bas à gauche. Deux pointes plantées dans le papier touchent les bords intérieurs des jambes. Un faisceau de lignes au crayon est tracé le long de la lame.",
  parts: {
    blade: { name: "Lame et disque", note: "La longue règle à bout rond. Son bord supérieur est le bord de tracé. Il passe exactement par le centre du disque." },
    legs: { name: "Deux jambes", note: "Des bras plats fixés au disque sous un angle donné. Leurs bords intérieurs passent aussi par le centre du disque." },
    pins: { name: "Deux pointes", note: "Plantées dans le papier. Les bords intérieurs des jambes s’appuient contre elles, donc le disque ne peut suivre qu’un seul chemin courbe." },
    pencil: { name: "Crayon", note: "Il trace le long du bord supérieur de la lame. Regarde les lignes rouges. Si elles étaient plus longues, elles se croiseraient toutes en un seul point." }
  },
  controls: { d: { label: "Pointes à l’articulation", presets: { "70": "Près", "95": "Moyen", "115": "Loin" } } },
  speed: { label: "Vitesse", unit: " cycles par min" },
  readouts: { a: "Lame tournée", n: "Lignes", f: "Point de rencontre" },
  how: [
    "Les jambes sont fixées au disque, et leurs bords intérieurs appuient sur les deux pointes. L’outil n’a donc qu’une seule façon de bouger. Il glisse le long d’un chemin courbe en tournant.",
    "Pendant qu’elle bouge, la lame tourne juste assez pour viser toujours le même point. Ce point est très loin à gauche, au-delà du bord du papier. Chaque ligne tracée au crayon est une partie d’une droite qui passe par lui, donc les lignes s’ouvrent en éventail à partir de là.",
    "Les pointes fixent la place de ce point. Essaie les pointes près de l’articulation, puis loin d’elle, et regarde comment l’éventail s’ouvre plus ou moins."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown dessine la lame, le disque, les jambes et les boutons de serrage. Les fentes courbes et les boutons sont laissés de côté et les jambes sont fixes. Le papier, les deux pointes et le crayon ont été ajoutés pour montrer le fonctionnement. Sur le dessin, les pointes ne sont qu’un schéma. Les tailles ont été inventées.",
  values: { " of ": " sur " },
  text: "Centrolinéaire pour tracer des lignes vers un point inaccessible ou trop éloigné, employé surtout en perspective. Le bord supérieur ou de tracé de la lame et le dos des jambes mobiles doivent couper le centre de l’articulation. Un diagramme géométrique indique la manière de régler l’instrument ; les jambes qui le forment peuvent faire des angles inégaux avec la lame. À chaque extrémité de la ligne pointillée qui coupe la ligne centrale, une pointe est plantée verticalement pour que l’instrument travaille contre elle. S’il est incommode de prolonger les lignes convergentes jusqu’à leur rencontre, même provisoirement, pour régler l’instrument comme indiqué, une convergence correspondante peut être trouvée entre elles en traçant une ligne parallèle à chacune, vers l’intérieur."
});
