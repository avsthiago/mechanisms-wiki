M507.tr(273, {
  title: "Tiges à genouillère",
  lede: "Quatre tiges glissent dans des guides, et quatre barres de liaison joignent leurs bouts en losange. Quand on rapproche les deux tiges latérales, le losange devient plus haut et écarte la tige du haut et celle du bas. Écarter les tiges latérales fait l’inverse.",
  alt: "Un losange de quatre barres de liaison. Une tige glisse dans un guide à chaque coin : deux tiges horizontales à gauche et à droite et deux tiges verticales en haut et en bas.",
  parts: {
    side: { name: "Tiges latérales", note: "Les tiges de gauche et de droite. Elles glissent à l’horizontale dans leurs guides et ce sont elles qu’on pousse." },
    upright: { name: "Tiges du haut et du bas", note: "Elles glissent de haut en bas. Elles s’écartent quand les tiges latérales se rapprochent." },
    link: { name: "Barres de liaison", note: "Quatre barres de même longueur qui joignent les bouts des tiges en losange." },
    pin: { name: "Chevilles", note: "Les quatre articulations. Regarde-les : chacune glisse droit dans le guide de sa tige." }
  },
  controls: { shape: { label: "Forme du losange", options: { "54": "Haut", "45": "Carré", "36": "Large" } } },
  speed: { label: "Poussées", unit: " par minute" },
  readouts: { s: "Écart latéral", u: "Écart du haut" },
  how: [
    "Les quatre barres ont la même longueur, donc les coins forment toujours un losange. Les coins latéraux ne peuvent bouger que vers la gauche ou la droite. Les coins du haut et du bas ne peuvent bouger que vers le haut ou le bas.",
    "Si les coins latéraux se rapprochent, le losange doit devenir plus haut. Les coins du haut et du bas s’écartent alors. L’inverse est vrai aussi. Les distances parcourues ne sont pas toujours égales. Un losange haut déplace ses coins du haut et du bas moins que ses côtés.",
    "Essaie les trois formes de losange. Dans la forme carrée, les deux paires de tiges se déplacent de la même distance. Dans les autres, regarde quelle paire bouge le plus."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Les guides, le support en croix derrière eux, la longueur des tiges et la distance de poussée sont inventés. Les barres de liaison sont dessinées sur deux niveaux pour pouvoir se croiser à chaque cheville.",
  values: { " mm": " mm" },
  text: "Mouvement rectiligne transformé en mouvement rectiligne. Quand on rapproche les tiges A et B, les tiges C et D sont repoussées plus loin l’une de l’autre, et inversement."
});
