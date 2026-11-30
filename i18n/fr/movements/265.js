M507.tr(265, {
  title: "Tambour conique et galet coulissant",
  lede: "Un tambour aux flancs courbes et inclinés tourne à vitesse constante. Un galet repose dessus et est entraîné par lui. Fais glisser le galet vers le gros bout et il tourne plus vite ; vers le petit bout et il tourne plus lentement.",
  alt: "Un tambour en forme de pavillon de trompette, couché sur le flanc, gros bout à gauche, sur un arbre entre deux paliers. Un long bras incliné, articulé à droite, porte une roue qui repose sur le dessus du tambour.",
  parts: {
    drum: { name: "Tambour", note: "Il tourne à vitesse constante. Ses flancs se creusent, donc il est large à un bout et mince à l’autre. La bande rouge montre qu’il tourne." },
    roller: { name: "Galet", note: "Il repose sur le tambour et est entraîné par lui. Il peut glisser le long de son bras. Regarde la bande rouge sur sa face." },
    arm: { name: "Bras", note: "Une tige articulée à droite. Le galet glisse le long d’elle et la fait tourner. Le bras monte et descend pour garder le galet sur le tambour." }
  },
  controls: { pos: { label: "Galet le long du tambour", presets: { 0: "Gros bout", 50: "Milieu", 100: "Petit bout" } } },
  readouts: { roll: "Galet", rad: "Rayon du tambour" },
  viewLabels: { "3d": "Face", side: "Bout", top: "Dessus" },
  how: [
    "Le tambour tourne à vitesse constante. Le galet repose dessus et est entraîné par lui, comme une roue en fait tourner une autre en frottant. Le bras sur lequel il glisse est articulé à droite, donc il peut monter et descendre selon le profil du tambour.",
    "À chaque tour du tambour, la surface sous le galet fait une fois le tour du tambour. Près du gros bout, c’est un long chemin, près du petit bout, un chemin court. La jante du galet doit parcourir la même distance, donc sa vitesse suit la taille du tambour à l’endroit où il le touche.",
    "Fais glisser le galet du gros bout au petit bout et regarde l’affichage Galet baisser. Essaie le milieu, puis le petit bout, et compare. Regarde comme le bras s’incline quand le galet se déplace."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown ne montre pas comment le galet est tenu ni déplacé ; ici il glisse sur une tige articulée à son bout droit, et le curseur le déplace. Le galet est légèrement arrondi sur sa jante pour toucher le tambour courbe en un seul point. Les paliers, l’articulation et le socle ont été inventés.",
  values: {},
  text: "Mouvement variable. Si le tambour conique a un mouvement circulaire régulier, et que le galet de friction est amené à se déplacer dans le sens de la longueur, on obtiendra un mouvement de rotation variable du galet de friction."
});
