M507.tr(387, {
  title: "Escalier de quai à niveau automatique",
  lede: "Une échelle relie un quai à un bateau flottant. Quand la marée baisse, le bateau descend et l’échelle devient de plus en plus inclinée. Ses marches restent à plat tout le temps, donc on peut toujours s’y tenir en sûreté.",
  alt: "Un quai avec une rambarde à droite et un bateau sur l’eau à gauche. Une échelle faite de deux longues barres, l’une au-dessus de l’autre, va d’un montant du quai à un montant du bateau. Des marches plates pendent entre les barres du bas, chacune tenue par une tige oblique venant de la barre du haut.",
  parts: {
    posts: { name: "Montants du quai", note: "Des montants dressés au bord du quai. Les barres de l’échelle tournent sur des chevilles qu’ils portent." },
    bars: { name: "Limons et mains courantes", note: "Les barres du bas portent les marches ; celles du haut sont les mains courantes. Les quatre barres et les deux paires de montants forment un cadre dont les côtés restent parallèles." },
    steps: { name: "Marches", note: "Chaque marche tourne sur une cheville à son bord arrière. Regarde la bande rouge sur une marche : elle reste à plat." },
    rods: { name: "Tiges", note: "Chaque tige pend de la main courante et soutient le bord avant d’une marche." },
    boat: { name: "Bateau et ses montants", note: "Il monte et descend avec la marée. Ses montants restent verticaux, et il se rapproche un peu quand l’échelle s’incline." }
  },
  controls: { low: { label: "Hauteur dont la marée baisse", presets: { "50": "Un peu", "110": "Normale", "140": "Beaucoup" } } },
  speed: { label: "Vitesse de la marée", unit: " par min" },
  readouts: { t: "Marée basse", s: "Pente de l’échelle" },
  how: [
    "À marée haute, le bateau est au niveau du quai et l’échelle est à plat. Quand l’eau baisse, le bateau descend et le bout éloigné de l’échelle descend. Les marches restent pourtant à plat.",
    "Chaque marche tourne sur une cheville à son bord arrière, dans la barre du bas. Une tige pend de la main courante, juste au-dessus de cette cheville, et tient le bord avant. La tige, la marche et le morceau de montant entre les barres forment un triangle qui ne peut pas se déformer. Les barres ne font que déplacer ce triangle sans le faire tourner, parce que les montants du bateau restent verticaux comme ceux du quai.",
    "Essaie une petite baisse de marée, puis une grande. L’échelle s’incline davantage, mais la marche rouge reste à plat."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown, qui montre l’échelle à marée haute et à marée basse. Ici, la marée passe de l’une à l’autre. Le bateau peut se rapprocher du quai quand l’échelle s’incline, puisque l’échelle ne peut pas s’allonger. La largeur de l’échelle, les chevilles, le quai et toutes les dimensions ont été inventés.",
  values: {},
  text: "Échelle à marches à réglage automatique pour les quais où la marée monte et descend. Les marches sont articulées par un bord dans des barres de bois formant limons, et leur autre bord est soutenu par des tiges suspendues à des barres formant mains courantes. Les marches restent horizontales quelle que soit la position que prend l’échelle."
});
