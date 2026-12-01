M507.tr(86, {
  title: "Roue de pompe à loquet",
  lede: "Un arbre qui tourne tout le temps fait marcher une pompe qui doit monter et descendre. Une fois par tour, un loquet accroche la roue à l’arbre et soulève le piston de la pompe. Puis il lâche, et le piston retombe par son propre poids.",
  alt: "Une roue à rayons sur un support en forme de A, avec une corde qui pend de son côté gauche jusqu’à un piston de pompe dans un tonneau. Un levier rouge est articulé à la roue. Un bras de l’arbre l’accroche, et un bloc sous la poutre au-dessus le fait lâcher.",
  parts: {
    cam: { name: "Arbre moteur et came", note: "L’arbre tourne tout le temps. Le bras fixé dessus, appelé came, arrive une fois par tour et tire le loquet." },
    wheel: { name: "Roue", note: "Elle tourne librement sur l’arbre. La corde est attachée à sa jante, donc la faire tourner soulève le piston." },
    catch: { name: "Loquet", note: "Un levier à crochet articulé à la roue. Regarde son crochet saisir la came, puis lâcher quand sa queue touche la butée." },
    stop: { name: "Butée", note: "Un bloc fixé sous la poutre. Il frappe la queue du loquet pour que le crochet lâche." },
    rope: { name: "Corde", note: "Attachée à la jante de la roue. Elle s’enroule pendant que la roue est entraînée et se déroule quand le piston tombe." },
    pump: { name: "Tige et piston de pompe", note: "Il glisse de haut en bas à l’intérieur du corps de pompe. C’est son poids qui fait tourner la roue en arrière." }
  },
  controls: { stop: { label: "Butée", options: { left: "Plus à gauche", drawn: "Comme dessinée", right: "Plus à droite" } } },
  closed: "Pompe",
  readouts: { c: "Loquet", b: "Piston", n: "Courses" },
  how: [
    "L’arbre et le bras qu’il porte, appelé came, tournent tout le temps. La grande roue est libre sur l’arbre, donc elle n’est pas obligée de suivre. Quand la came arrive, elle rencontre le crochet du loquet rouge et entraîne la roue. La roue enroule la corde et soulève le piston.",
    "Pendant que la roue tourne, la queue du loquet monte vers la butée sous la poutre. La butée repousse la queue, donc le crochet bascule vers l’extérieur et glisse hors du bout de la came. Maintenant la roue est libre. Le lourd piston tombe et fait tourner la roue en arrière jusqu’à ce qu’il repose au fond. La came continue et saisit de nouveau au tour suivant.",
    "Essaie de déplacer la butée plus à gauche, puis plus à droite. Regarde jusqu’où monte le piston avant que le loquet lâche. Choisis Fermé pour voir la pompe comme elle est vue de l’extérieur."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Le corps de pompe, le second support derrière la roue et la forme de la came ont été inventés. Brown dessine des cordes des deux côtés de la roue ; ici une seule corde pend à gauche de la jante. Un léger ressort, non montré, retient le loquet contre une petite cheville de la roue. La machine qui fait tourner l’arbre est laissée de côté. Le choix de la place de la butée a été ajouté pour montrer ce que cela change.",
  values: { "Hooked": "Accroché", "Free": "Libre", "Waiting": "En attente" },
  text: "Une méthode pour faire marcher une pompe alternative par un mouvement rotatif. Une corde, portant la tige de pompe, est attachée à la roue, A, qui tourne librement sur l’arbre. L’arbre porte une came, C, et a un mouvement rotatif continu. À chaque révolution, la came saisit le loquet à crochet, B, fixé à la roue, et l’entraîne avec la roue, et soulève la corde jusqu’à ce que, l’extrémité du loquet heurtant la butée fixe au-dessus, le loquet soit libéré, et la roue soit ramenée par le poids du piston de la pompe."
});
