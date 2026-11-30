M507.tr(368, {
  title: "Tracer une spirale sur un cylindre",
  lede: "Une seule manivelle fait tourner un cylindre et, en même temps, fait descendre une pointe à traçage le long de lui. La pointe trace une ligne qui s’enroule autour du cylindre comme le filet d’une vis. Comme une seule manivelle commande les deux, la rotation et la descente restent toujours accordées.",
  alt: "Sur une table, une manivelle fait tourner un arbre horizontal portant un engrenage droit et un engrenage conique. L’engrenage conique fait tourner un engrenage conique à plat et son arbre vertical, qui traverse la table vers le bas jusqu’à un cylindre clair en dessous. L’engrenage droit entraîne une barre dentée verticale qui glisse vers le bas à travers la table et porte un bras avec une pointe rouge touchant le cylindre, qui trace une ligne sombre inclinée.",
  parts: {
    drive: { name: "Manivelle et engrenage droit", note: "Tourner la manivelle fait tourner l’arbre horizontal, l’engrenage droit qu’il porte et l’engrenage conique vertical à son bout." },
    bevel: { name: "Engrenages coniques", note: "Deux engrenages aux dents obliques qui font tourner le mouvement au coin. Celui qui est à plat fait tourner l’arbre vertical du cylindre." },
    cyl: { name: "Cylindre", note: "Il pend sous la table sur l’arbre vertical et tourne avec l’engrenage conique à plat." },
    rack: { name: "Barre dentée", note: "Une barre verticale à dents, appelée crémaillère. Les dents de l’engrenage droit la poussent vers le bas à travers la table, avec le bras." },
    point: { name: "Pointe à tracer", note: "Elle est portée par le bras et appuie sur le cylindre. Regarde-la tracer la ligne." }
  },
  controls: { ratio: { label: "Rotation du cylindre", options: { "1": "Comme la manivelle", "2": "Deux fois plus vite" } } },
  readouts: { turns: "Cylindre", down: "Pointe déplacée" },
  how: [
    "Tourne la manivelle et deux choses se passent en même temps. Les engrenages coniques font tourner le cylindre. L’engrenage droit pousse la barre dentée vers le bas, et la pointe à tracer descend le long du cylindre.",
    "Les deux mouvements viennent de la même manivelle, donc ils restent toujours accordés. À chaque tour du cylindre, la pointe descend de la même hauteur. Cela fait une spirale régulière, appelée hélice, comme le filet d’une vis. Quand la pointe arrive en bas, la manivelle repart en sens inverse et la pointe remonte le long de la même ligne.",
    "Les engrenages coniques règlent de combien le cylindre tourne pendant que la pointe descend. Essaie Comme la manivelle, puis Deux fois plus vite. Quand le cylindre tourne plus vite, la ligne s’enroule davantage et est plus à plat."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Les pieds, le palier au sol sous le cylindre, le montant derrière la barre dentée, les dimensions et le nombre de dents ont été inventés. Le second engrenage conique, plus petit, est un ajout pour comparer. La manivelle repart en sens inverse toute seule à chaque bout, pour que le modèle continue.",
  values: { " turns": " tours" },
  text: "Tracé d’une ligne spirale sur un cylindre. L’engrenage droit qui entraîne les engrenages coniques, et donne ainsi un mouvement de rotation au cylindre, s’engrène aussi avec la crémaillère dentée, et fait ainsi parcourir à la pointe à tracer toute la longueur du cylindre, d’un bout à l’autre."
});
