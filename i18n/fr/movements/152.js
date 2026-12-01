M507.tr(152, {
  title: "Ellipsographe",
  lede: "Une barre plate a deux chevilles qui glissent dans deux rainures à angle droit, et un crayon fixé à la barre. Quand tu tournes la barre, le crayon dessine un ovale, appelé ellipse. Les dessinateurs utilisaient cet outil pour tracer des ovales qu’un compas ne sait pas faire.",
  alt: "Une plaque plate en forme de croix, avec une rainure droite le long de chaque bras, posée sur une planche. Une longue barre inclinée repose dessus. Deux chevilles de la barre glissent dans les rainures, et un crayon rouge près du bout en haut à gauche de la barre dessine un ovale foncé autour de la plaque.",
  parts: {
    frame: { name: "Pièce en croix", note: "Une plaque en forme de croix qui ne bouge pas. Chacun de ses deux bras a une rainure droite, et les rainures se croisent au milieu." },
    bar: { name: "Barre transversale", note: "Une barre plate que tu fais tourner. Elle glisse sur la pièce en croix, et ses chevilles sont tenues dans les rainures." },
    stud: { name: "Chevilles", note: "Deux chevilles sous la barre. L’une glisse dans la rainure couchée et l’autre dans la rainure debout, donc chacune ne peut bouger qu’en ligne droite." },
    pin: { name: "Crayon", note: "Le crayon rouge est fixé à la barre, au-delà d’une cheville. Regarde-le. Il laisse un trait foncé en tournant." }
  },
  controls: { e: { label: "Distance du crayon après la cheville", presets: { 30: "Près", 60: "Milieu", 105: "Loin" } } },
  readouts: { w: "Largeur", h: "Hauteur", a: "Tour de barre" },
  how: [
    "Les deux chevilles sont dans deux rainures qui se croisent à angle droit. La barre a une longueur fixe entre elles. Donc quand une cheville glisse vers le milieu, l’autre doit s’en éloigner.",
    "Le crayon est fixé à la barre, au-delà d’une cheville. Quand la barre tourne, les chevilles vont et viennent en ligne droite, et le crayon décrit un ovale. Il est large dans le sens de la rainure couchée et plus court dans le sens de la rainure debout.",
    "Essaie Près, puis Loin. Plus le crayon est près de la cheville, plus l’ovale est aplati."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown montre deux rainures sur chaque bras. Le modèle en a une sur chacun, ce qui suffit aux chevilles. La planche sous la pièce en croix, l’épaisseur de la plaque et de la barre et toutes les dimensions ont été inventées. Le trait est dessiné un peu au-dessus de la planche pour qu’on puisse le voir. Les autres positions du crayon ont été ajoutées pour comparer.",
  values: {},
  text: "Un ellipsographe. La barre transversale (montrée en position oblique) porte deux chevilles qui glissent dans les rainures de la pièce en croix. En faisant tourner la barre transversale, un crayon fixé à elle décrit une ellipse, par le mouvement rectiligne des chevilles dans les rainures."
});
