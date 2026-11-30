M507.tr(303, {
  title: "Échappement à repos pour pendule",
  lede: "Un poids essaie de faire tourner la roue dentée d’une horloge. Deux palettes, sur un cadre qui bascule, laissent passer une dent à chaque oscillation du pendule. Entre deux pas, la roue reste parfaitement immobile et n’est jamais repoussée en arrière. C’est pourquoi on l’appelle échappement à repos, et pourquoi il garde bien l’heure.",
  alt: "Une roue avec de courtes dents émoussées tout autour et quatre rayons. Au-dessus de la roue, il y a une cheville. Deux bras droits descendent de la cheville en s’écartant, un de chaque côté, comme un V renversé. Chaque bras finit par un petit bloc courbe tourné vers les dents. Un pendule pend à la même cheville, en travers de l’avant de la roue.",
  parts: {
    wheel: { name: "Roue d’échappement", note: "Un poids, qu’on ne voit pas, essaie sans cesse de la faire tourner dans le sens des aiguilles d’une montre. Regarde la dent rouge. Elle avance d’un pas, puis reste complètement immobile." },
    anchor: { name: "Cadre à palettes", note: "Deux bras qui pendent de la cheville en haut et basculent avec le pendule. Le bloc courbe au bout de chaque bras est une palette. Les deux palettes retiennent tour à tour une dent." },
    pend: { name: "Pendule", note: "Fixé au cadre à palettes, il oscille avec lui. Sa longueur règle la vitesse à laquelle le cadre bascule." }
  },
  controls: { len: { label: "Longueur du pendule", presets: { "270": "Court", "310": "Moyen", "350": "Long" } } },
  readouts: { beat: "Battements", swing: "Oscillation" },
  how: [
    "Le poids essaie de faire tourner la roue dans le sens des aiguilles d’une montre. La pointe d’une dent tombe sur la face courbe d’une palette et s’y repose. La roue ne peut pas bouger.",
    "Chaque face de repos fait partie d’un cercle tracé autour de la cheville du haut. Sur la palette de gauche, c’est la face extérieure, et sur la palette de droite, c’est la face intérieure. Ainsi, quand le cadre bascule, la face glisse devant la dent sans la repousser ni la laisser avancer. La roue reste complètement immobile. Quand le bout de la face s’écarte, la dent court le long du petit bout en pente et pousse la palette de côté. Cette poussée entretient l’oscillation du pendule. Ensuite, une dent de l’autre côté tombe sur l’autre palette.",
    "Le pendule donne le rythme. Un long pendule oscille plus lentement, donc les battements sont plus espacés. Essaie Court, puis Long, et compte les battements."
  ],
  note: "Ce modèle est reconstruit d’après le dessin et la description de Brown. La plaque du fond, le socle, la lentille et les dimensions sont inventés. Les dents sont des coins avec un étroit bout plat, là où Brown a dessiné des chevilles carrées, et les palettes sont plus minces, pour qu’une palette ait la place de tomber entre deux dents. Brown dessine le pendule deux fois, pendant droit et écarté d’un côté. Ici, c’est un seul pendule qui oscille. Il pend devant pour qu’on puisse le voir. Le poids qui fait tourner la roue est omis et sa traction est supposée régulière. Les dents glissent sur les palettes sans frotter, et seuls le pendule et la roue sont un peu ralentis.",
  values: { " a min": " par min" },
  text: "Un échappement à repos pour pendule. La face intérieure de la palette E et la face extérieure de D sont concentriques à l’axe sur lequel vibrent les palettes, et il n’y a donc pas de recul."
});
