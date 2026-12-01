M507.tr(398, {
  title: "Roue intermittente commandée par came",
  lede: "Un disque à rainure à trois lobes tourne régulièrement. Une cheville dans la rainure pousse un cadre vers l’extérieur et vers l’intérieur, et une tige du cadre fait tourner une roue. La roue tourne par saccades et s’arrête deux fois à chaque tour.",
  alt: "À gauche, un disque rond avec une rainure en forme de trèfle à trois feuilles. Une cheville, au bout d’une tige, glisse dans la rainure. La tige est fixée à un petit cadre coulissant avec une bobine en son milieu. Du cadre, une longue tige va vers la droite jusqu’à une courte manivelle sur une grande roue.",
  parts: {
    cam: { name: "Came", note: "Un disque qui tourne régulièrement. Une rainure à trois lobes est creusée dans sa face." },
    slide: { name: "Cadre coulissant", note: "Sa cheville glisse dans la rainure. Il ne peut coulisser que vers la gauche et vers la droite, entre les deux rails fixes." },
    rod: { name: "Bielle et manivelle", note: "La longue bielle relie le cadre à une courte manivelle sur la roue." },
    wheel: { name: "Roue", note: "Elle est tournée par la manivelle. Regarde le rayon rouge : il s’arrête, puis repart." }
  },
  controls: { dw: { label: "Arrêts dans la rainure", options: { short: "Courts", long: "Longs" } } },
  speed: { label: "Vitesse de la came" },
  readouts: { w: "Roue", n: "Tours" },
  how: [
    "La came tourne régulièrement. Sa cheville ne peut pas quitter la rainure, et le cadre ne peut que coulisser de côté. Quand la distance de la rainure au centre change, le cadre est donc poussé vers l’extérieur puis tiré vers l’intérieur. La bielle transmet cela à la manivelle de la roue.",
    "Chaque lobe de la rainure pousse le cadre vers l’extérieur puis le ramène une fois, ce qui fait faire un tour à la manivelle. Trois lobes donnent donc trois tours de roue pour un tour de came. Entre les mouvements, des parties de la rainure sont des cercles autour du centre. Là, la cheville reste à la même distance, le cadre est immobile, et la roue aussi.",
    "Essaie Courts, puis Longs. Avec Longs, la rainure a des parties circulaires plus longues : la roue attend plus longtemps, puis va plus vite."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Les rails, la plaque arrière, la forme exacte de la rainure et toutes les tailles ont été inventés. Brown ne dit pas où la roue s’arrête. Ici, elle s’arrête avec la manivelle à angle droit avec la bielle, donc elle ne s’arrête jamais à un point mort. La bobine du cadre est dessinée comme Brown la montre, mais ne sert à rien ici.",
  text: "Mouvement circulaire continu converti en mouvement circulaire intermittent, la came, C, étant l’organe menant."
});
