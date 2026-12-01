M507.tr(489, {
  title: "Roue à aubes à augets verticaux",
  lede: "Une roue à aubes dont les aubes restent toujours pendantes à la verticale. Elles entrent dans l’eau par la tranche et en sortent de la même façon, sans la frapper.",
  alt: "Roue à aubes à huit bras. Chaque auget pend à la verticale, tenu par une manivelle reliée à un anneau sur un excentrique fixe.",
  parts: {
    a: { name: "Augets", note: "Les aubes. Chacune peut pivoter là où elle rejoint les bras. L’une est marquée en rouge pour que tu la suives." },
    b: { name: "Bras", note: "Fixés à l’arbre. Ils portent les aubes dans leur tour." },
    c: { name: "Manivelles", note: "Un petit levier fixé à chaque aube. Tourne la manivelle et l’aube tourne avec elle." },
    d: { name: "Anneau", note: "Un anneau libre avec ses propres bras. Chaque bras tient le bout d’une manivelle." },
    e: { name: "Excentrique", note: "Un disque rond qui ne tourne pas. Il est un peu décalé d’un côté de l’arbre, et l’anneau tourne autour." }
  },
  controls: { buckets: { label: "Type d’augets", options: { upright: "Augets verticaux", fixed: "Augets fixes" } } },
  readouts: { ang: "Angle de la roue", tilt: "Inclinaison de l’auget marqué", rpm: "Vitesse" },
  viewLabels: { side: "De bout" },
  how: [
    "L’arbre fait tourner les bras, et les bras portent les aubes en un grand cercle. L’anneau tourne à la même vitesse. Mais le centre de l’anneau n’est pas sur l’arbre. Le disque fixe le tient un peu d’un côté.",
    "Chaque manivelle est exactement aussi longue que cet écart latéral. Grâce à cela, la manivelle pointe toujours dans la même direction en tournant, comme un siège de grande roue qui reste toujours à l’horizontale. L’aube est fixée à sa manivelle, donc elle reste droite aussi.",
    "Passe aux augets fixes pour voir une roue ordinaire. Ses aubes frappent l’eau en entrant et soulèvent de l’eau en sortant. Les deux gaspillent de l’effort."
  ],
  note: "Ce modèle est reconstruit d’après la description de Brown. Le nombre de bras, les tailles et le bâti gris qui tient le disque sont inventés.",
  values: {}
});
