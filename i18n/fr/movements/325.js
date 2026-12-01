M507.tr(325, {
  title: "Règle à parallèles à bras oscillants",
  lede: "Deux règles sont reliées par deux bras de même longueur qui oscillent comme des portes. Les règles peuvent s’ouvrir ou se fermer, mais leurs bords restent toujours parallèles. Un crayon passé le long du bord trace des lignes qui ne se rencontrent jamais.",
  alt: "Deux longues règles plates l’une au-dessus de l’autre sur une feuille de papier, reliées par deux bras inclinés avec une cheville à chaque bout. Un crayon trace des lignes le long du bord du haut de la règle supérieure.",
  parts: {
    held: { name: "Règle inférieure", note: "Appuyée sur le papier et maintenue immobile." },
    moving: { name: "Règle supérieure", note: "Elle monte et se décale de côté quand les bras tournent, mais ne penche jamais." },
    arms: { name: "Bras oscillants", note: "Deux bras de même longueur, fixés par des chevilles aux deux bouts. Ils restent toujours parallèles entre eux." },
    pencil: { name: "Crayon", note: "Il trace le long du bord du haut de la règle supérieure. Regarde les lignes s’accumuler." }
  },
  controls: { step: { label: "Espace entre les lignes", presets: { "6": "Serré", "12": "Moyen", "16": "Large" } } },
  speed: { label: "Vitesse", unit: " cycles/min" },
  readouts: { g: "Écart", n: "Lignes" },
  how: [
    "Chaque règle a deux chevilles, et les deux bras les relient deux à deux. La distance entre les chevilles est la même sur les deux règles, et les bras ont la même longueur. Ces quatre chevilles et ces deux règles forment toujours une boîte penchée, un parallélogramme.",
    "Dans un parallélogramme, les côtés opposés restent parallèles, quelle que soit l’inclinaison. La règle supérieure glisse donc vers le haut et un peu de côté, et elle ne tourne jamais. Le crayon trace des lignes parallèles.",
    "Essaie l’espace serré, puis large. Regarde les bras se redresser et la règle supérieure se décaler de côté."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. La feuille de papier et le crayon ont été ajoutés pour montrer les lignes. La longueur des bras, la place des chevilles et les épaisseurs sont inventées. Dans l’usage réel, tu tiens une règle et tu pousses l’autre ; ici, celle du bas reste immobile.",
  values: { "of": "sur" },
  text: "Règle à parallèles composée de deux règles simples A, B, reliées par deux bras oscillants à pivots C, C."
});
