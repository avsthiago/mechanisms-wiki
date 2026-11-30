M507.tr(411, {
  title: "Niveau enregistreur",
  lede: "Un arpenteur pousse ce chariot sur le sol, et il dessine sur un rouleau de papier le relevé de toutes les pentes. Un pendule suspendu reste droit pendant que le chariot s’incline, et le crayon qu’il porte se déplace sur le papier.",
  alt: "Un chariot avec une roue à rayons à chaque bout et un haut cadre en arche entre elles, posé sur un terrain vallonné. Un tambour de papier réglé est placé en travers du milieu, tourné par une vis et un engrenage depuis la roue de gauche. Un pendule pend au sommet de l’arche, avec un crayon appuyé sur le tambour.",
  parts: {
    frame: { name: "Chariot", note: "Le cadre en arche et la poignée. Les deux roues sont aux coins d’un triangle, donc le chariot s’incline exactement autant que le sol entre elles." },
    wheels: { name: "Roues", note: "Une roue à chaque bout. Chaque roue fait un tour sur la distance qui sépare les deux roues." },
    gear: { name: "Vis et engrenage", note: "Une vis sur l’essieu de gauche fait tourner un engrenage sur l’arbre du tambour. À chaque tour de roue, l’engrenage avance d’une dent, donc le tambour tourne lentement." },
    drum: { name: "Tambour à papier", note: "Il porte du papier réglé. Il tourne quand le chariot avance, donc le papier défile sous le crayon." },
    pend: { name: "Pendule", note: "Il pend au sommet de l’arche et pointe toujours droit vers le bas. Regarde la pointe de crayon rouge qu’il porte." }
  },
  controls: { g: { label: "Terrain", options: { level: "Plat", gentle: "Doux", hilly: "Vallonné" } } },
  speed: { label: "Vitesse de la roue" },
  readouts: { s: "Pente", t: "Roulé" },
  how: [
    "Le chariot roule sur le sol et s’incline en montant et en descendant avec lui. Le pendule pend au sommet de l’arche et continue de pointer droit vers le bas. Quand le chariot s’incline, le crayon du pendule glisse donc sur le tambour, vers la gauche en montée et vers la droite en descente.",
    "Le tambour est tourné par la roue de gauche, donc le papier avance quand le chariot avance. La ligne du crayon va en travers du tambour d’autant plus loin que le sol est raide. Le long du tambour, elle suit la distance parcourue. La ligne sur le papier est un relevé de la pente en chaque point du chemin.",
    "Essaie Plat, puis Doux, puis Vallonné. Sur un sol plat, le crayon reste sur la ligne du milieu. Sur un sol vallonné, la ligne s’écarte davantage dans les parties raides."
  ],
  note: "Ce modèle est reconstruit d’après la description et le dessin de Brown. La vis et l’engrenage qui font tourner le tambour, les supports qui le tiennent, les tailles et la forme du terrain ont été inventés. Le pendule est montré immobile ; un vrai pendule oscillerait un peu après chaque secousse. Le tambour de Brown peut aussi glisser de côté pour commencer une nouvelle bande de papier. Ici, l’ancienne ligne est simplement effacée après chaque tour du tambour.",
  values: { " turns": " tours" },
  text: "Niveau enregistreur pour arpenteurs. Il se compose d’un chariot dont la forme est déterminée par un triangle isocèle à base horizontale. La circonférence de chaque roue est égale à la base du triangle. Un pendule, lorsque l’instrument est sur un sol de niveau, coupe la base en deux, et lorsqu’il est sur une pente, s’écarte vers la droite ou vers la gauche du centre selon le cas. Un tambour, entraîné par engrenage depuis l’une des roues du chariot, porte du papier réglé par sections, sur lequel un crayon fixé au pendule trace un profil correspondant à celui du sol parcouru. Le tambour peut être déplacé verticalement pour s’accorder à une échelle donnée, et horizontalement, pour éviter d’avoir à retirer le papier rempli."
});
