M507.tr(482, {
  title: "Régulateur de gaz",
  lede: "La pression dans la conduite de gaz d’une ville monte et descend, et le nombre de lampes allumées change aussi. Ce régulateur garde pourtant une pression régulière pour le gaz qui va aux becs. Une cloche flottante sent la pression et actionne une petite soupape.",
  alt: "Une boîte ronde coupée en deux, avec un couvercle bombé. À l’intérieur, une grande cloche retournée a son bord plongé dans un anneau de mercure. Une tige de la cloche actionne un levier dont l’autre bout porte une petite soupape en forme de coupe au-dessus du bout du tuyau d’arrivée. Le bord entaillé de la soupape plonge dans son propre anneau de mercure. Le tuyau de sortie part en bas à gauche.",
  parts: {
    bell: { name: "Cloche", note: "Une grande coupe retournée. Le gaz qui va aux becs la remplit et pousse sur son toit. Son bord plonge dans le mercure, donc aucun gaz ne fuit autour." },
    valve: { name: "Soupape", note: "Une petite coupe retournée au-dessus du bout du tuyau d’arrivée. Le gaz s’échappe par des entailles dans son bord, juste au-dessus du mercure. Quand elle est poussée vers le bas, les entailles s’enfoncent et laissent passer moins de gaz." },
    lever: { name: "Levier", note: "Bascule sur un montant. Quand la cloche monte, il pousse la soupape vers le bas." },
    mercury: { name: "Mercure", note: "Un métal liquide lourd, dans deux anneaux. Il ferme les bords de la cloche et de la soupape, tout en les laissant monter et descendre." }
  },
  controls: { n: { label: "Becs allumés" } },
  readouts: { m: "Conduite", o: "Becs", v: "Soupape" },
  speed: { label: "Variations de la conduite", unit: " /min" },
  closed: "Boîte",
  how: [
    "Le gaz de la conduite monte par le tuyau de droite et sort par les entailles de la petite soupape. Il remplit l’espace sous la grande cloche, puis il sort par le tuyau de gauche vers les becs. Le gaz sous la cloche pousse sur son toit.",
    "Si la pression monte, la cloche est poussée vers le haut. Le levier pousse alors la soupape vers le bas, ses entailles s’enfoncent dans le mercure et il passe moins de gaz. Si la pression baisse, la cloche descend et la soupape s’ouvre plus grand. La cloche se fixe là où le gaz soutient tout juste son poids, donc la pression vers les becs reste presque la même.",
    "La cloche est bien plus grande que la soupape, donc la poussée sur la cloche l’emporte. Regarde la pression de la conduite varier pendant que la pression aux becs change à peine. Puis allume 2 becs, puis 12, et regarde de combien la soupape s’ouvre. Choisis Fermée pour voir le régulateur comme il est vu de l’extérieur."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. La boîte est ronde et coupée en deux pour que tu voies l’intérieur. Le montant du levier, les tailles, le poids de la cloche et les pressions sont inventés, et la vue extérieure de la soupape est laissée de côté. Le mercure est dessiné à niveau ; dans un vrai régulateur, le gaz le repousse un peu plus bas à l’intérieur de la cloche et de la soupape.",
  values: {},
  keep: ["kPa"],
  text: "Régulateur de gaz (brevet de Powers) pour égaliser l’alimentation en gaz de tous les becs d’un bâtiment ou d’un appartement, malgré les variations de pression dans la conduite, ou les variations produites en ouvrant ou en fermant le gaz pour un nombre quelconque de becs. La soupape de régulation, D, dont on donne une vue extérieure séparée, est disposée au-dessus du tuyau d’arrivée, E, et reliée par un levier, d, à une coupe renversée, H, dont les bords inférieurs, comme ceux de la soupape, plongent dans des canaux contenant du mercure. Il n’y a pas de fuite de gaz autour de la coupe, H, mais il y a des entailles, b, dans la soupape pour permettre au gaz de passer sur la surface du mercure. À mesure que la pression du gaz augmente, elle agit sur la surface intérieure de la coupe, H, qui est plus grande que celle de la soupape, et la coupe est ainsi soulevée, ce qui provoque un enfoncement de la soupape dans le mercure, en resserrant l’ouverture des entailles, b, et en diminuant la quantité de gaz qui passe. À mesure que la pression diminue, un résultat opposé se produit. La sortie vers les becs est en F."
});
