M507.tr(342, {
  title: "Machine à balancier atmosphérique",
  lede: "Une ancienne machine d’exhaure qui fonctionne en faisant le vide. La vapeur remplit le cylindre, puis un jet d’eau froide la retransforme en eau et ne laisse presque rien. L’air extérieur pousse le piston vers le bas, et le balancier soulève la lourde tige de pompe à l’autre bout.",
  alt: "Un long balancier en bois oscille sur un pivot au sommet d’un mur. À son bout gauche, une tête en fer courbe et fendue pend sous le balancier, tenue par deux haubans croisés partant d’un montant au-dessus du pivot. Le bout droit a une tête courbe plus simple. Une chaîne pend de la tête gauche jusqu’à un piston dans un cylindre ouvert en haut. Une chaîne pend de la tête droite jusqu’à une lourde tige de pompe qui descend dans une pompe.",
  parts: {
    beam: { name: "Balancier et têtes en arc", note: "Un long balancier qui oscille sur un pivot au sommet du mur. Les bords courbes des têtes à ses bouts font partie d’un même cercle autour du pivot. Deux haubans croisés et un montant au-dessus du pivot tiennent raide la tête gauche." },
    chains: { name: "Chaînes", note: "Chaque chaîne est fixée au sommet d’une tête en arc et repose le long de sa courbe. Regarde le maillon rouge s’enrouler et se dérouler sur la courbe." },
    piston: { name: "Piston", note: "Glisse dans le cylindre, qui est ouvert en haut. L’air au-dessus appuie sur lui tout le temps." },
    pump: { name: "Tige de pompe et poids", note: "Une lourde tige qui actionne la pompe au fond de la mine. Son poids fait remonter le piston." },
    steam: { name: "Vapeur", note: "Remplit le cylindre sous le piston. Elle est pâle quand il en reste peu." }
  },
  controls: { spray: { label: "Jet d’eau froide", options: { on: "Oui", off: "Non" } } },
  speed: { label: "Vitesse", unit: " courses/min" },
  readouts: { ph: "Étape", p: "Sous le piston", n: "Courses" },
  closed: "Cylindres",
  keep: ["kPa"],
  values: { "Steam in": "Entrée de vapeur", "No spray": "Sans jet", "Air pushes": "L’air pousse", "Cold spray": "Jet froid" },
  how: [
    "D’abord, de la vapeur à peu près à la pression de l’air est admise sous le piston. L’air pousse alors le piston par le haut et la vapeur le pousse par le bas, donc les deux se compensent. La lourde tige de pompe descend et tire le piston vers le haut.",
    "Ensuite, un jet d’eau froide est projeté dans le cylindre. La vapeur se retransforme en quelques gouttes d’eau et il ne reste presque rien sous le piston. L’air au-dessus appuie toujours, donc il pousse fort le piston vers le bas. Le balancier oscille et soulève la lourde tige de pompe, et la pompe fait monter l’eau de la mine.",
    "Les têtes courbes gardent les deux chaînes bien verticales, donc les tiges montent et descendent droit. Regarde la mesure sous le piston. Coupe ensuite le jet d’eau froide et vois ce qui se passe. Choisis Fermé pour voir le cylindre et la pompe comme on les voit de l’extérieur."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown ne montre que le bout du balancier côté cylindre, avec sa tête fendue, son montant et ses haubans. L’autre bout, le mur et ses paliers, la pompe, le poids, les tuyaux, le sol et toutes les dimensions ont été inventés, ainsi que les forces qui règlent l’allure. La soupape à vapeur et l’évacuation de l’eau sont omises. Le cylindre est dessiné transparent pour qu’on voie le piston et la vapeur.",
  text: "Ancienne machine d’exhaure à balancier et à simple effet, fonctionnant sur le principe atmosphérique, avec une liaison par chaîne entre la tige de piston et un segment au bout du balancier. Le cylindre est ouvert en haut. De la vapeur à très basse pression est admise sous le piston, et le poids de la tige de pompe, etc., à l’autre bout du balancier, aide à relever le piston. La vapeur est ensuite condensée par injection, et un vide est ainsi produit sous le piston, qui est alors refoulé vers le bas par la pression atmosphérique, ce qui remonte la tige de pompe."
});
