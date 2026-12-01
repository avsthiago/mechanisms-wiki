M507.tr(406, {
  title: "Tracé des paraboles",
  lede: "Une règle droite, une équerre et un morceau de cordon tracent une parabole, la courbe d’une balle lancée. Le crayon reste toujours à la même distance de la pointe et de la règle. Les miroirs courbes et les arches de ponts utilisent cette forme.",
  alt: "Une longue règle droite est posée en travers du haut d’une feuille de papier. Une équerre pend à cette règle, son talon appuyé contre la règle et sa longue lame pointée vers le bas de la page. Une pointe est plantée dans le papier à côté de la lame. Un cordon va du bas de la lame, le long de son bord, jusqu’à un crayon, puis du crayon jusqu’à la pointe. Le crayon trace une courbe en arche autour de la pointe.",
  parts: {
    edge: { name: "Règle droite", note: "Tenue immobile sur le papier. Son bord inférieur est la ligne guide de la courbe, appelée directrice." },
    square: { name: "Équerre", note: "Son talon glisse le long de la règle, donc sa lame pointe toujours droit vers le bas de la page. On la retourne pour tracer l’autre moitié." },
    string: { name: "Cordon", note: "Attaché au bas de la lame et à la pointe. Il est exactement aussi long que la lame." },
    pin: { name: "Pointe", note: "Plantée dans le papier au foyer de la courbe." },
    pencil: { name: "Crayon", note: "Il garde le cordon tendu contre la lame. Regarde les deux distances affichées rester égales." }
  },
  controls: { f: { label: "Pointe à la règle droite", options: { "25": "Près", "40": "Au milieu", "60": "Loin" } } },
  speed: { label: "Vitesse", unit: " tours par min" },
  readouts: { p: "Jusqu’à la pointe", e: "Jusqu’à la règle" },
  how: [
    "L’équerre glisse le long de la règle, sa lame pointée vers le bas de la page. Le cordon va du bout de la lame, le long de son bord, jusqu’au crayon, puis jusqu’à la pointe. Le crayon garde le cordon tendu contre la lame et trace une moitié de la courbe. Puis on retourne l’équerre pour l’autre moitié.",
    "Le cordon est exactement aussi long que la lame. La partie le long de la lame et la partie jusqu’à la pointe font toujours cette longueur à elles deux. Le crayon est donc toujours aussi loin de la pointe que de la règle, et cela fait de la courbe une parabole.",
    "Essaie la pointe près de la règle, puis loin d’elle. Une pointe proche donne une courbe étroite et pointue, et une pointe lointaine une courbe large et plate."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Le papier, les tailles et la forme du talon de l’équerre ont été inventés. La pointe est une épingle à tête plate, assez basse pour que la lame passe par-dessus. L’équerre est soulevée et retournée en haut de la courbe pour tracer la seconde moitié.",
  text: "Moyen mécanique de décrire des paraboles, la base, la hauteur, le foyer et la directrice étant donnés. Poser la règle droite avec son côté proche confondu avec la directrice, et l’équerre avec son talon contre la même, de façon que la lame soit parallèle à l’axe, et procéder avec le crayon dans la boucle du fil, comme dans le cas précédent."
});
