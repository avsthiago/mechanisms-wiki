M507.tr(322, {
  title: "Règle à parallèles à triangles",
  lede: "Deux triangles sont découpés dans un même rectangle et posés bord à bord par leurs côtés en pente. L’un glisse le long de l’autre, et son bord du bas pointe toujours dans la même direction. Un crayon passé le long de ce bord trace des lignes qui ne se rencontrent jamais.",
  alt: "Deux triangles plats à angle droit posés sur une feuille de papier, bord à bord le long de leur grand côté en pente, avec un trou pour le doigt dans chacun. Un crayon trace des lignes horizontales le long du bas du triangle inférieur pendant qu’il glisse.",
  parts: {
    held: { name: "Triangle tenu", note: "Appuyé à plat sur le papier et maintenu immobile. Son bord en pente est le rail." },
    moving: { name: "Triangle glissant", note: "Il glisse le long du rail. Son bord du bas descend sur la page mais ne tourne jamais." },
    pencil: { name: "Crayon", note: "Il trace le long du bord du bas du triangle glissant. Regarde les lignes s’accumuler." }
  },
  controls: { step: { label: "Espace entre les lignes", presets: { "8": "Serré", "14": "Moyen", "20": "Large" } } },
  speed: { label: "Vitesse", unit: " cycles/min" },
  readouts: { s: "Glissé", n: "Lignes" },
  how: [
    "Regarde les longs bords en pente. Ils sont face à face, donc le triangle glissant ne peut bouger que le long de cette ligne. Il ne peut pas tourner pendant qu’il glisse.",
    "Comme il ne fait que glisser, chaque bord garde sa direction. Le crayon passe chaque fois le long du bord du bas, donc toutes les lignes pointent dans la même direction et ne se rencontrent jamais. Plus le triangle glisse loin, plus les lignes sont éloignées.",
    "Essaie l’espace serré, puis large. Une glissade plus longue donne des écarts plus larges, mais les lignes restent parallèles."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. La feuille de papier et le crayon ont été ajoutés pour montrer les lignes. Les deux triangles ont la même épaisseur, chacun avec un trou pour le doigt comme dans le dessin. Dans l’usage réel, tu appuies un triangle avec une main et tu pousses l’autre ; ici, celui du haut reste immobile. Les dimensions sont inventées.",
  values: { "of": "sur" },
  text: "Une construction de règle à parallèles très commode pour le dessin, faite en coupant un quadrilatère selon la diagonale, ce qui forme deux triangles rectangles A et B. On s’en sert en faisant glisser l’hypoténuse de l’un sur celle de l’autre."
});
