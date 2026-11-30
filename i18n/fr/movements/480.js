M507.tr(480, {
  title: "Gazomètre à tube de guidage",
  lede: "Une cloche flottante garde du gaz au-dessus de l’eau, montant quand du gaz entre et descendant quand il sort. Un tube fixé à la cloche coulisse sur un tube dressé dans le bassin. Le tube dressé maintient la cloche droite et d’aplomb, donc elle ne peut ni s’incliner ni se coincer.",
  alt: "Une cloche en forme de dôme, au bas ouvert, se tient dans un bassin rond d’eau ouvert pour montrer l’intérieur. Un grand tube mince se dresse au milieu du bassin et traverse le toit de la cloche. Un tube plus large pend du toit autour de lui. Deux minces tuyaux de gaz montent du fond de chaque côté.",
  parts: {
    bell: { name: "Cloche et son tube", note: "Une coupe renversée sans fond, et un court tube joint à son toit qui coulisse vers le bas sur le tube dressé. Regarde la bande rouge monter et descendre." },
    post: { name: "Tube dressé", note: "Fixé au fond du bassin. Il reste immobile et guide la cloche, comme un rail." },
    pipes: { name: "Tuyaux de gaz", note: "Un tuyau amène le gaz et l’autre l’emporte. Les deux se terminent au-dessus de l’eau, dans la cloche." }
  },
  controls: { ld: { label: "Poids de la cloche", options: { light: "Léger", mid: "Moyen", heavy: "Lourd" } } },
  readouts: { g: "Débit", v: "Gaz", p: "Poussée" },
  closed: "Bassin",
  how: [
    "Le gaz entre dans la cloche par un tuyau, donc la cloche monte. Quand le gaz sort par l’autre tuyau, la cloche descend. Son bord ouvert reste toujours sous l’eau, ce qui enferme le gaz.",
    "La cloche n’a pas de poids, donc son propre poids comprime le gaz. Regarde l’eau à l’intérieur de la cloche. Elle est plus basse que l’eau à l’extérieur, et l’écart montre la compression. Un étroit canal entre les deux tubes garde l’eau au niveau extérieur.",
    "Le tube de la cloche coulisse sur le tube dressé, donc la cloche ne peut bouger que tout droit, de haut en bas. Essaie une cloche légère, puis une lourde. La cloche lourde comprime le gaz plus fort et repousse l’eau de l’intérieur plus bas. Choisis Fermé pour voir le gazomètre comme il est vu de l’extérieur."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Le bassin est rond et ouvert sur le devant pour que tu voies l’intérieur. Les dimensions, l’écart entre les deux tubes et les trois poids de cloche sont inventés. L’eau à l’extérieur est maintenue à un seul niveau, et les points de gaz montrent seulement la quantité de gaz dans la cloche.",
  values: { "In": "Entre", "Out": "Sort", "Still": "Immobile", " %": " %", " mm": " mm" },
  text: "Un autre genre de gazomètre. Le récipient A porte fixé à demeure à l’intérieur un tube central, a, qui coulisse sur un tube fixe, b, au centre du bassin."
});
