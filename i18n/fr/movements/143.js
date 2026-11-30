M507.tr(143, {
  title: "Vis sans fin coulissante et va-et-vient",
  lede: "Un arbre qui tourne entraîne une vis, appelée vis sans fin, qui fait tourner un engrenage, appelé roue à vis sans fin. La roue et la vis voyagent ensemble sur un petit cadre. Une tige allant de la roue à un montant fixe pousse le cadre d’avant en arrière. Un tour régulier devient un glissement de va-et-vient.",
  alt: "Un long arbre horizontal tenu par deux montants, avec une poulie à son bout gauche. Une courte vis est placée sur l’arbre au-dessus d’un engrenage. Un petit cadre tient les deux et glisse sur une barre. Une tige relie une cheville de la roue au montant de droite.",
  parts: {
    worm: { name: "Arbre menant et vis sans fin", note: "La poulie fait tourner le long arbre. La vis glisse le long de l’arbre mais est obligée de tourner avec lui. Regarde les bandes rouges pour voir l’arbre tourner." },
    wheel: { name: "Roue à vis sans fin", note: "La vis fait tourner lentement cette roue. Une cheville près de sa jante tient un bout de la tige. Regarde la dent rouge." },
    frame: { name: "Cadre de va-et-vient", note: "Un petit cadre qui tient la vis et la roue. Il glisse d’avant en arrière le long d’une barre du bâti fixe." },
    rod: { name: "Bielle", note: "Une tige de la cheville de la roue jusqu’au montant fixe à droite. Pendant que la cheville tourne, la tige pousse et tire le cadre. Regarde la bande rouge." }
  },
  controls: { pin: { label: "Cheville sur la roue", options: { "20": "Près du milieu", "33": "À mi-chemin", "45": "Près de la jante" } } },
  speed: { label: "Vitesse de l’arbre" },
  readouts: { in: "Arbre", wh: "Roue", sl: "Cadre" },
  how: [
    "Tourne la poulie et le long arbre fait tourner la vis. La vis glisse sur l’arbre mais ne peut pas tourner dessus, car une clavette dans son moyeu s’ajuste dans une rainure de l’arbre. Son filet pousse les dents de la roue, une dent à chaque tour.",
    "La roue et la vis sont toutes deux dans un petit cadre qui glisse sur une barre. La roue a une cheville près de sa jante. Une tige relie cette cheville au montant fixe à droite. Pendant que la roue tourne, la cheville décrit un cercle et la tige pousse et tire le cadre.",
    "La vis est emportée avec le cadre, donc elle reste en phase avec la roue. Essaie la cheville près du milieu, puis près de la jante, et compare de combien le cadre glisse."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Les montants, le socle, la barre, les dimensions, le nombre de dents et les places de la cheville ont été inventés. La clavette et la rainure ne sont pas dessinées ; la vis tourne simplement avec l’arbre. La roue a de simples dents droites, comme sur le dessin. Une vraie roue à vis sans fin a des dents inclinées et creuses.",
  text: "Mouvement circulaire transformé en mouvement rectiligne alternatif. Le mouvement est transmis par la poulie de gauche à l’arbre de la vis sans fin. La vis glisse sur l’arbre, mais est obligée de tourner avec lui au moyen d’une rainure taillée dans l’arbre et d’une clavette dans le moyeu de la vis. La vis est portée par un petit cadre de va-et-vient, qui glisse sur une barre horizontale du bâti fixe, et le cadre de va-et-vient porte aussi la roue dentée dans laquelle s’engrène la vis. Un bout d’une bielle est attaché au bâti fixe à droite et l’autre à un bouton fixé dans la roue dentée. En tournant l’arbre de la vis, le mouvement rotatif est transmis par la vis à la roue, qui, en tournant, est forcée par la bielle de faire un mouvement alternatif de va-et-vient."
});
