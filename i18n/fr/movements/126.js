M507.tr(126, {
  title: "Levier coudé",
  lede: "Une corde tire droit vers le bas. Un levier plié en un coin, appelé levier coudé, transforme cette traction en une traction de côté. C’est ainsi qu’on peut faire passer une traction autour d’un coin, par exemple d’une pédale à un frein éloigné.",
  alt: "Une poulie en haut à gauche avec une corde passée dessus. La corde de droite descend jusqu’à un levier coudé en forme de L. Le levier tourne sur une cheville fixe à son coin. Son autre bout tire une deuxième corde de côté.",
  parts: {
    pulley: { name: "Poulie", note: "Elle tourne sur un arbre fixe. La corde passe dessus, donc une traction d’un côté soulève l’autre côté." },
    rope: { name: "Cordes", note: "Une corde pend de la poulie. Une autre part vers la droite. Les marques rouges montrent de combien chaque corde bouge." },
    crank: { name: "Levier coudé", note: "Un levier à deux bras à angle droit. Il tourne sur une cheville fixe à son coin." },
    pin: { name: "Chevilles", note: "La cheville fixe au coin, et les chevilles où les cordes sont attachées. Regarde celles du bas : elles suivent de petits arcs." }
  },
  controls: { b: { label: "Bras du bas", options: { "60": "Court", "97": "Comme sur le dessin", "150": "Long" } } },
  readouts: { in: "Corde vers le bas", out: "Corde de côté", ang: "Rotation du levier" },
  how: [
    "Le bras du haut du levier coudé est attaché à la corde qui pend de la poulie. Le bras du bas est attaché à une deuxième corde qui part de côté. Le levier tourne sur une cheville fixe à son coin.",
    "Quand on tire la corde qui pend vers le bas, le bras du haut descend et le levier tourne. Le bras du bas pivote vers la droite et tire la corde de côté. Un bras long bouge plus qu’un bras court, donc les deux cordes ne bougent pas de la même distance.",
    "Essaie Court, puis Long, et regarde les mesures. Un bras du bas plus long tire la corde de côté plus loin. La corde qui pend bouge de la même distance qu’avant."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. L’arbre, les montants derrière la poulie et la cheville du levier, et le socle ont été inventés. Les cordes sont dessinées épaisses et se prolongent au-delà du bord, comme sur le dessin. Les bras du bas court et long ont été ajoutés pour comparer.",
  text: "Un levier coudé, utilisé pour changer la direction d’une force quelconque."
});
