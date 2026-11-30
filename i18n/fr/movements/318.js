M507.tr(318, {
  title: "Raquette de montre",
  lede: "Un petit levier, sur une montre, permet de la faire avancer plus vite ou plus lentement. Deux chevilles sur le levier tiennent le ressort spiral du balancier. Déplacer le levier change la longueur de ressort libre de plier.",
  alt: "Un balancier à trois bras, vu de face. Un fin ressort spiral est posé sur son milieu, son bout extérieur tenu dans un petit bloc à gauche. Un long levier tourne autour du centre et pointe vers le bas, devant la roue, vers une échelle courbe. Deux petites chevilles sur le levier tiennent la spire extérieure du ressort. L’échelle porte « lent » à gauche et « rapide » à droite.",
  parts: {
    balance: { name: "Balancier", note: "Il oscille dans un sens, puis dans l’autre, et règle le rythme de la montre. Regarde le point rouge sur sa jante." },
    spring: { name: "Ressort de balancier", note: "Une fine lame enroulée. Son bout intérieur tourne avec la roue et son bout extérieur est tenu immobile. Seule la partie à l’intérieur des chevilles plie ; la partie sombre au-delà reste immobile." },
    lever: { name: "Levier de raquette", note: "Il tourne sur une bague fixe autour du centre. Les deux petites chevilles qu’il porte, appelées chevilles de raquette, tiennent le ressort entre elles." },
    stud: { name: "Piton", note: "Un petit bloc qui tient le bout extérieur du ressort. Il ne bouge pas." }
  },
  controls: { lev: { label: "Levier", presets: { "-5": "Lent", "0": "Milieu", "5": "Rapide" } } },
  readouts: { len: "Ressort utilisé", beat: "Battements", gain: "Avance" },
  how: [
    "Le balancier oscille de part et d’autre, et le ressort spiral s’enroule et se déroule avec lui. Le ressort ramène toujours la roue vers le milieu, c’est pourquoi elle continue d’osciller. Chaque oscillation fait avancer la montre d’un tic.",
    "Les deux chevilles du levier pincent la spire extérieure du ressort. Le ressort ne peut plier qu’entre la roue et les chevilles ; au-delà des chevilles, il est tenu immobile. Déplace le levier vers la droite et les chevilles glissent le long du ressort vers son milieu. Moins de ressort est libre de plier, donc il est plus raide, et un ressort plus raide fait osciller la roue plus vite.",
    "Un petit déplacement fait une grande différence pour une montre, parce qu’elle fait tic-tac des centaines de fois par minute toute la journée. Essaie Lent, puis Rapide, et regarde de combien la montre avance ou retarde en une journée."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. La plaque du fond, le pont qui tient le piton et la bague, et les dimensions sont inventés. La roue oscille bien plus lentement qu’une vraie pour que tu puisses la suivre. La marche est calculée à partir de la seule longueur libre du ressort, et l’échelle sur la plaque n’a pas de vraies unités.",
  values: { "Slow": "Lent", "Fast": "Rapide", " a min": " par min", " min a day": " min par jour", "middle": "milieu", "slow": "lent", "fast": "rapide" },
  text: "Raquette de montre. Le ressort de balancier est attaché par son bout extérieur à un piton fixe R, et par son bout intérieur à l’axe du balancier. Un point neutre est formé dans le ressort en P en l’insérant entre deux chevilles de raquette du levier, monté pour tourner sur une bague fixe concentrique à l’axe du balancier, et le ressort ne vibre qu’entre ce point neutre et l’axe du balancier. En déplaçant le levier vers la droite, les chevilles de raquette réduisent la longueur de la partie agissante du ressort, et les vibrations du balancier deviennent plus rapides ; et en le déplaçant vers la gauche, on produit l’effet contraire."
});
