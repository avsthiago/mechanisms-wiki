M507.tr(479, {
  title: "Gazomètre",
  lede: "Une grande cloche renversée flotte dans un bassin d’eau et contient du gaz. Quand du gaz entre, la cloche monte. Quand du gaz sort, elle descend. Des poids au bout de cordes portent une partie du poids de la cloche, et ils décident de la force avec laquelle le gaz est comprimé.",
  alt: "Une cloche en forme de dôme, au bas ouvert, se tient dans un bassin d’eau ouvert pour montrer l’intérieur. Deux cordes montent de la cloche, passent sur deux poulies et vont à deux lourdes boules. Deux minces tuyaux montent à travers le fond du bassin jusque dans la cloche.",
  parts: {
    bell: { name: "Cloche", note: "Une coupe renversée sans fond. Son bord reste sous l’eau, donc le gaz ne peut pas s’échapper. Regarde la bande rouge monter et descendre." },
    weights: { name: "Contrepoids", note: "Deux lourdes boules au bout de cordes. Elles soutiennent une partie du poids de la cloche, pas tout." },
    ropes: { name: "Cordes et poulies", note: "Chaque corde va de la cloche à une boule en passant sur une poulie. Quand la cloche monte, les boules descendent." },
    pipes: { name: "Tuyaux de gaz", note: "Un tuyau amène le gaz et l’autre l’emporte. Les deux se terminent au-dessus de l’eau, dans la cloche." }
  },
  controls: { cw: { label: "Contrepoids", options: { small: "Petits", mid: "Moyens", large: "Grands" } } },
  readouts: { g: "Débit", v: "Gaz", p: "Poussée" },
  closed: "Bassin",
  how: [
    "Le gaz entre dans la cloche par un tuyau. La cloche n’a pas de fond, donc le gaz pousse le toit vers le haut et la cloche monte. Quand le gaz sort par l’autre tuyau, la cloche descend. L’eau ferme le bord dans toutes les positions.",
    "Regarde l’eau à l’intérieur de la cloche. Elle est plus basse que l’eau à l’extérieur. Le gaz doit repousser l’eau vers le bas pour faire de la place, et l’écart montre à quel point le gaz est comprimé. Cette compression est le poids que le gaz porte, réparti sur le toit.",
    "Les boules enlèvent du poids au gaz. Essaie des petites boules, puis des grandes. Avec de grandes boules, la cloche est plus légère, la compression est plus douce et l’eau à l’intérieur est presque au niveau de l’eau à l’extérieur. Choisis Fermé pour voir le gazomètre comme il est vu de l’extérieur."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Le bassin est rond et ouvert sur le devant pour que tu voies l’intérieur. Les montants qui tiennent les poulies, les dimensions, la longueur des cordes et les trois tailles de boules sont inventés. Le niveau d’eau à l’extérieur est maintenu constant, et les points de gaz montrent seulement la quantité de gaz dans la cloche.",
  values: { "In": "Entre", "Out": "Sort", "Still": "Immobile", " %": " %", " mm": " mm" },
  text: "Gazomètre. Le récipient à fond ouvert, A, est placé dans le bassin d’eau, B, et partiellement équilibré par des poids, C, C. Le gaz entre dans le gazomètre par l’un des deux tuyaux traversant le fond du bassin et en sort par l’autre. À mesure que le gaz entre, le récipient A monte, et inversement. La pression est réglée en ajoutant des poids C, C ou en en retirant."
});
