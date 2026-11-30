M507.tr(144, {
  title: "Pantographe à ciseaux",
  lede: "Des bandes de métal se croisent comme des ciseaux et sont jointes par des chevilles. Quand on pousse un peu le bout de droite vers l’intérieur et vers l’extérieur, le bout de gauche bouge beaucoup plus loin. Des jouets à pince et d’anciennes pompes l’utilisaient pour atteindre loin avec une petite poussée.",
  alt: "Un zigzag de barres croisées jointes par des chevilles, avec un anneau à chaque bout et une tige qui sort de chaque anneau. Un bloc est placé sous le croisement le plus proche du bout de droite et le tient immobile.",
  parts: {
    input: { name: "Tige menante", note: "La tige que tu pousses et tires. Elle ne bouge que sur un court trajet." },
    link: { name: "Barres croisées", note: "Des barres égales jointes au milieu et aux bouts. Elles s’ouvrent et se ferment comme des ciseaux." },
    pin: { name: "Chevilles", note: "Chaque cheville est une charnière. Regarde les chevilles du haut et du bas. Elles s’écartent et se rapprochent quand les barres s’ouvrent et se ferment." },
    output: { name: "Tige menée", note: "La tige au bout lointain du zigzag. Elle bouge beaucoup plus loin que la tige de droite." }
  },
  controls: { n: { label: "Croisements" } },
  readouts: { i: "Tige de droite", o: "Tige de gauche" },
  how: [
    "Toutes les barres ont la même longueur. Là où deux barres se croisent, une cheville les joint au milieu. Le bloc tient immobile le croisement le plus proche du bout de droite. Les deux tiges ne peuvent que s’en éloigner ou s’en rapprocher.",
    "Quand la tige de droite sort un peu, chaque losange du zigzag s’élargit un peu. Tous les élargissements s’additionnent le long de la chaîne. La tige de gauche a plus de losanges entre elle et le bloc, donc elle bouge plus loin.",
    "Essaie 3 croisements, puis 5, puis 7. Compare les deux mesures. La tige de gauche bouge trois, cinq ou sept fois plus loin que la tige de droite."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Le bloc, son socle, les deux couches de barres, la longueur des tiges et toutes les dimensions ont été inventés. Brown montre quatre losanges. Les différents nombres de croisements ont été ajoutés pour comparer.",
  text: "Un système de leviers croisés, appelé « pantographe à ciseaux » (Lazy Tongs). Un court mouvement rectiligne alternatif de la tige de droite donnera un mouvement semblable mais beaucoup plus grand à la tige de gauche. Il est fréquemment utilisé dans les jouets d’enfants. Il a été appliqué en France à une machine pour renflouer des navires coulés ; appliqué aussi aux pompes de navires, il y a trois quarts de siècle."
});
