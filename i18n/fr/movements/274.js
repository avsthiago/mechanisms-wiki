M507.tr(274, {
  title: "Régulateur à bras guides courbes",
  lede: "Deux boules tournent avec un axe vertical. De petites roues les portent vers le haut et vers l’extérieur le long de deux bras courbes quand la vitesse monte. La courbe est telle que les boules s’équilibrent presque à une seule vitesse, donc le régulateur tient la machine très près de cette vitesse.",
  alt: "Un axe vertical avec une barre en travers à son sommet. Deux bras courbes pendent des bouts de la barre et descendent en rentrant vers un bloc sur l’axe, comme le contour d’un cœur. Une petite roue est posée sur chaque bras près du bas. Chaque roue porte une boule au bout d’un petit bras et une longue tige qui descend à un manchon sur l’axe. Une bague sous le manchon actionne un levier sur un montant.",
  parts: {
    drive: { name: "Axe et bras courbes", note: "La machine fait tourner l’axe. La barre du haut et les deux bras courbes y sont fixés et tournent avec lui." },
    wheels: { name: "Roues", note: "De petites roues qui roulent sur le bord supérieur des bras courbes. Le rayon sombre montre qu’elles roulent." },
    balls: { name: "Boules", note: "Chaque boule pend au bout d’un petit bras fixé à une roue. Regarde-les grimper sur la courbe quand la vitesse monte." },
    rods: { name: "Tiges et manchon", note: "Les longues tiges relient les roues à un manchon qui glisse sur l’axe. Quand les roues montent, le manchon est tiré vers le haut." },
    lever: { name: "Bague et levier", note: "La bague est sous le manchon et ne tourne pas. Elle soulève le levier, qui irait à la soupape de vapeur." }
  },
  speed: { label: "Vitesse de la machine", unit: " tr/min" },
  readouts: { out: "Boules écartées", lift: "Manchon monté" },
  how: [
    "La machine fait tourner l’axe, et les boules tournent avec lui. Les objets qui tournent cherchent à s’échapper vers l’extérieur. Ici, chaque boule ne peut bouger qu’en faisant rouler sa roue le long d’un bras courbe. Pour aller plus loin, elle doit aussi monter.",
    "Les bras sont courbés comme une cuvette, ce qu’on appelle une parabole. Elle devient plus raide vers l’extérieur. Cette pente augmente aussi vite que la poussée vers l’extérieur. Donc, à une certaine vitesse, les boules s’équilibrent n’importe où sur la courbe. Un peu plus vite, et elles montent jusqu’en haut. Un peu moins vite, et elles redescendent jusqu’en bas. Les tiges tirent le manchon avec elles, et le levier ferme la soupape de vapeur.",
    "Le modèle s’ouvre à la vitesse où les boules sont au repos. Monte le curseur de vitesse d’un cran et regarde-les s’écarter doucement. Puis encore un cran. Ensuite redescends de quelques crans. Un minuscule changement de vitesse fait faire au manchon toute sa course."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Le sol, le palier, la bague sous le manchon, le levier et son montant sont inventés. Le poids des boules et du manchon, la courbe et le frottement qui freine les boules ont été choisis pour que les boules restent là où Brown les a dessinées à la vitesse d’ouverture. Des butées empêchent les roues de quitter la courbe. Le poids du manchon fait monter un peu la vitesse d’équilibre quand les boules s’écartent, donc elle est proche d’une seule vitesse, mais pas exactement.",
  values: {},
  text: "Un régulateur de machine. La montée et la descente des boules K sont guidées par les bras courbes paraboliques B, sur lesquels roulent les roues antifriction L. Les tiges F, qui relient les roues L au manchon, le font monter et descendre le long de l’axe C, D."
});
