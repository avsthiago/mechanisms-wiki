M507.tr(264, {
  title: "Deux roues tangentes sur une vis sans fin",
  lede: "Une vis sans fin fait tourner deux roues de même taille côte à côte. Une roue a une dent de plus que l’autre, donc elle tourne un tout petit peu plus lentement. Les deux s’écartent peu à peu, ce qui permet de compter un très grand nombre de tours.",
  alt: "Deux grandes roues dentées côte à côte sur un même arbre horizontal, vues de profil. Une épaisse vis sans fin est posée en travers du haut des deux. Deux fines aiguilles se dressent de l’arbre à côté des roues, une sur chaque roue.",
  parts: {
    worm: { name: "Vis sans fin", note: "Une épaisse vis posée en travers du haut des deux roues. Une roue qu’une vis comme celle-ci fait tourner s’appelle roue à vis sans fin. Chaque tour fait avancer chaque roue d’une dent." },
    w1: { name: "Roue fixe", note: "Fixée à l’arbre. Son aiguille est au bout de l’arbre, le plus loin." },
    w2: { name: "Roue folle", note: "Elle tourne librement sur l’arbre. Elle a une dent de plus, donc elle est un peu plus lente. Son aiguille est sur un tube qui sort de la roue." }
  },
  controls: { n2: { label: "Roue folle", options: { "20": "Même nombre de dents", "21": "Une dent de plus" } } },
  speed: { label: "Vitesse de la vis" },
  readouts: { t: "Vis", g: "Écart" },
  how: [
    "Fais tourner la vis sans fin et les deux roues avancent lentement dans le même sens. Chaque tour de la vis fait avancer chaque roue d’une dent. Au début, les deux aiguilles sont ensemble.",
    "Une dent est un pas plus petit sur la roue qui a plus de dents, parce que ses dents sont plus serrées. Donc cette roue prend un peu de retard à chaque tour. L’écart entre les aiguilles grandit de la même petite quantité à chaque fois. Il faut autant de tours de vis que les deux nombres de dents multipliés ensemble pour qu’une roue gagne un tour complet.",
    "Essaie Même nombre de dents : les aiguilles ne se séparent jamais. Puis essaie Une dent de plus et regarde l’écart grandir. Regarde de côté pour voir les aiguilles."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown emploie des roues de 100 et 101 dents ; ce modèle en utilise beaucoup moins pour qu’on voie la dérive en quelques minutes. Les montants, le socle et les dimensions ont été inventés. Comme le dit Brown, les roues ont la même taille, donc les dents de la roue folle sont un peu plus serrées que le filet de la vis. Une vraie paire taillerait les dents en conséquence.",
  values: { " turns": " tours", " turn": " tour" },
  text: "Deux roues à vis sans fin de même diamètre, mais l’une ayant une dent de plus que l’autre, toutes deux engrenées avec la même vis sans fin. Supposons que la première roue ait 100 dents et la seconde 101 : une roue gagnera un tour sur l’autre pendant le passage de 100 x 101 dents de l’une ou l’autre roue à travers le plan des centres, c’est-à-dire pendant 10 100 tours de la vis sans fin."
});
