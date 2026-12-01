M507.tr(460, {
  title: "Écope de Fairbairn",
  lede: "Une longue écope creuse est articulée sur la berge basse, avec un seau profond à son bout éloigné dans une fosse d’eau. Un balancier sur la berge haute la soulève avec une tige. L’eau coule en arrière le long de l’écope et se déverse à la charnière, dans un canal un peu plus haut que la fosse.",
  alt: "Une fosse d’eau entre deux berges. Sur la berge haute, à droite, un balancier bascule sur un poteau, avec une rangée d’encoches sous son bout gauche. Une tige pend d’une encoche jusqu’au côté d’une longue écope. L’écope est articulée sur la berge basse, à gauche, et son bout profond en forme de V plonge dans la fosse.",
  parts: {
    beam: { name: "Balancier", note: "Il bascule de haut en bas sur son poteau, entraîné par une machine. Sous son bout gauche se trouve une rangée d’encoches pour la tige." },
    rod: { name: "Tige", note: "Elle relie le balancier à l’écope. Son bout supérieur est placé dans une des encoches du balancier." },
    scoop: { name: "Écope", note: "Une longue auge creuse, articulée sur la berge basse. Son bout éloigné est un seau profond qui se remplit dans la fosse. Regarde la marque rouge sur le seau." }
  },
  controls: { notch: { label: "Tige dans l’encoche", options: { "1": "Proche", "2": "Milieu", "3": "Éloignée" } } },
  readouts: { fill: "Écope", out: "Versé" },
  how: [
    "Le balancier bascule de haut en bas. Quand son bout gauche est bas, le seau au bout de l’écope est profondément dans la fosse et se remplit.",
    "Quand le balancier monte, la tige soulève l’écope autour de sa charnière. Dès que l’écope penche vers la charnière, l’eau coule en arrière le long d’elle et se déverse dans le canal à gauche. Ce canal est plus haut que la fosse.",
    "Essaie la tige dans l’encoche Proche, puis dans l’encoche Éloignée. Près du poteau, le balancier ne déplace la tige que très peu, donc l’écope s’incline à peine et ne verse qu’un filet. L’encoche éloignée la soulève haut et verse beaucoup plus."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Les dimensions, le balancement du balancier, le canal et les supports sont inventés. Brown montre le balancier d’une machine, donc ici un rythme régulier le fait basculer. L’écope est laissée ouverte sur le devant pour que l’eau à l’intérieur se voie.",
  values: { " L": " L" },
  text: "L’écope de Fairbairn, pour élever l’eau sur de courtes distances. L’écope est reliée par une bielle à l’extrémité d’un levier ou du balancier d’une machine à simple effet. La hauteur d’élévation peut être modifiée en plaçant l’extrémité de la tige dans les encoches montrées sur la figure."
});
