M507.tr(324, {
  title: "Règle à parallèles à bras croisés",
  lede: "Deux règles sont reliées par deux bras qui se croisent comme une paire de ciseaux. Quand les règles s’ouvrent ou se ferment, leurs bords restent parallèles et leurs bouts restent alignés. Un crayon passé le long du bord trace des lignes qui ne se rencontrent jamais.",
  alt: "Deux longues règles plates l’une au-dessus de l’autre sur une feuille de papier, reliées par deux bras croisés avec une cheville à leur croisement. Les bras finissent par des chevilles qui glissent dans une fente, à gauche de chaque règle. Un crayon trace des lignes le long du bord du haut de la règle supérieure.",
  parts: {
    held: { name: "Règle inférieure", note: "Appuyée sur le papier et maintenue immobile. Elle a une fente près de son bout gauche." },
    moving: { name: "Règle supérieure", note: "Elle se déplace tout droit vers le haut et vers le bas de la page. Ses bouts restent alignés avec ceux de la règle inférieure." },
    arms: { name: "Bras croisés", note: "Deux bras égaux avec une cheville à leur croisement. Un bout de chaque bras est fixé par une cheville à une règle. L’autre bout a une cheville qui glisse dans une fente." },
    pencil: { name: "Crayon", note: "Il trace le long du bord du haut de la règle supérieure. Regarde les lignes s’accumuler." }
  },
  controls: { step: { label: "Espace entre les lignes", presets: { "6": "Serré", "12": "Moyen", "16": "Large" } } },
  speed: { label: "Vitesse", unit: " cycles/min" },
  readouts: { g: "Écart", n: "Lignes" },
  how: [
    "Les deux bras ont la même longueur et se croisent en leur milieu. Quand les règles s’écartent, les bras s’ouvrent également des deux côtés du croisement. La règle supérieure monte donc tout droit et ne penche jamais.",
    "Le bout de chaque bras qui n’est pas fixé par une cheville glisse dans une fente. En s’ouvrant, les bras se redressent, donc ils portent moins loin de côté. Les chevilles glissent le long des fentes pour le permettre.",
    "Essaie l’espace serré, puis large. Regarde les chevilles glisser dans les fentes pendant que les lignes du crayon restent parallèles."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. La feuille de papier et le crayon ont été ajoutés pour montrer les lignes. La longueur des fentes, la longueur des bras et les épaisseurs sont inventées. Dans l’usage réel, tu tiens une règle et tu pousses l’autre ; ici, celle du bas reste immobile.",
  values: { "of": "sur" },
  text: "Règle à parallèles composée, formée de deux règles simples A, A, reliées par deux bras croisés pivotant ensemble au milieu de leur longueur, chacun pivotant à un bout sur l’une des règles, et relié à l’autre par une fente et une cheville coulissante, comme on le voit en B. Ici, les bouts aussi bien que les bords sont maintenus parallèles. On met à profit le principe de construction des diverses règles représentées dans la formation de certaines parties de machines."
});
