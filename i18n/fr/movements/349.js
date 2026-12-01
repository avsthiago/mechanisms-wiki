M507.tr(349, {
  title: "Règle parallèle à bras articulés",
  lede: "Deux règles sont reliées par des bras articulés qui plient en leur milieu, et une barre circule entre elles. Quand les règles s’ouvrent ou se ferment, leurs bords et leurs bouts restent tous parallèles. Un crayon le long du bord trace des lignes qui ne se rencontrent jamais.",
  alt: "Deux longues règles plates l’une au-dessus de l’autre sur une feuille de papier, avec une barre pointue entre elles. Deux paires de bras articulés, chacune pliée comme un V couché, relient les règles à la barre. Un crayon trace des lignes le long du bord haut de la règle du haut.",
  parts: {
    held: { name: "Règle du bas", note: "Pressée sur le papier et gardée immobile." },
    moving: { name: "Règle du haut", note: "Se déplace droit vers le haut et vers le bas de la page. Ses bouts restent alignés avec la règle du bas." },
    bar: { name: "Barre du milieu", note: "Circule entre les règles. Les articulations des bras sont fixées sur elle, donc elle fait plier les bras de manière égale." },
    arms: { name: "Bras articulés", note: "Chaque paire a deux bras égaux fixés ensemble par l’articulation du milieu. Un bout est fixé à chaque règle." },
    pencil: { name: "Crayon", note: "Trace le long du bord haut de la règle du haut. Regarde les lignes s’accumuler." }
  },
  controls: { step: { label: "Espace entre les lignes", presets: { 4: "Serrées", 8: "Moyennes", 12: "Larges" } } },
  speed: { label: "Vitesse", unit: " cycles/min" },
  readouts: { g: "Écart", n: "Lignes" },
  values: { " of ": " sur " },
  how: [
    "Chaque paire de bras est fixée aux deux règles et à la barre du milieu. Les deux bras ont la même longueur, donc la barre est toujours à mi-chemin entre les règles. Les règles ne peuvent pas se tordre, parce que les deux paires de bras plient de la même quantité.",
    "Quand les règles se ferment, les bras plient davantage et la barre glisse sur le côté. Quand elles s’ouvrent, les bras se redressent et la barre glisse en sens inverse. Les règles elles-mêmes ne font que monter et descendre, donc chaque ligne de crayon est parallèle à la précédente.",
    "Essaie l’espace Serrées, puis Larges. Regarde la barre glisser sur le côté pendant que les règles restent alignées."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. La feuille de papier et le crayon ont été ajoutés pour montrer les lignes. Les longueurs, les épaisseurs et les positions des chevilles sont inventées. En vrai, on tient une règle et on pousse l’autre ; ici, celle du bas reste immobile.",
  text: "Une autre forme de règle parallèle. Les bras sont articulés au milieu et reliés à une barre intermédiaire, grâce à quoi les bouts de la règle, comme les côtés, sont maintenus parallèles."
});
