M507.tr(499, {
  title: "Manomètre de Bourdon",
  lede: "Un tube de métal courbé essaie de se redresser quand la pression à l’intérieur monte. Ses deux bouts libres s’écartent un peu. Des barres de liaison, un levier denté et un petit engrenage transforment ce petit mouvement en un grand balayage de l’aiguille.",
  alt: "Un manomètre rond vu de face. Un tube de métal plat courbé presque en anneau est tenu en haut. Ses deux bouts libres en bas tirent deux barres de liaison reliées à un levier denté, qui fait tourner un petit engrenage portant une longue aiguille au-dessus d’une échelle courbe.",
  parts: {
    tube: { name: "Tube courbé", note: "Un tube plat, fermé aux deux bouts et tenu en haut. La pression à l’intérieur le fait se redresser, donc ses bouts s’écartent." },
    sector: { name: "Barres de liaison et levier denté", note: "Chaque bout du tube tire une barre de liaison. Les barres font tourner un levier avec des dents d’engrenage à son sommet, appelé secteur." },
    pinion: { name: "Petit engrenage et aiguille", note: "Le secteur fait tourner ce petit engrenage, appelé pignon, et l’aiguille est fixée à son axe. Regarde l’aiguille rouge." },
    dial: { name: "Échelle", note: "Graduée de 0 à 10 bar. Un bar est à peu près la poussée de l’air autour de nous." },
    case: { name: "Boîtier", note: "Tient tout. La pression arrive par la tige en bas et un mince tuyau derrière la monte jusqu’au tube." }
  },
  controls: { p: { label: "Pression", unit: " bar", presets: { "0": "Aucune", "5": "Moitié", "10": "Pleine" } } },
  readouts: { p: "Pression", a: "Aiguille" },
  how: [
    "Le tube est plat, pas rond, et il est courbé presque en anneau. Il est tenu fermement en haut, et ses deux bouts sont libres. Quand on laisse entrer de la vapeur ou de l’eau, la pression essaie d’arrondir le tube plat. Un tube plat qui s’arrondit se redresse aussi, donc l’anneau s’ouvre et ses bouts s’écartent.",
    "Les bouts ne bougent que très peu. Chacun tire une barre de liaison. Une barre tire le haut du levier denté et l’autre tire son bas, donc les deux le font tourner dans le même sens. Les dents sont loin de la cheville du levier, et elles font tourner un engrenage bien plus petit. Donc l’aiguille balaie bien plus loin que les bouts du tube ne bougent.",
    "Quand la pression baisse, le métal élastique se recourbe et l’aiguille revient. Fais passer la pression de Aucune à Pleine et regarde l’écart entre les bouts du tube."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Les bouts d’un vrai tube bougent d’environ un millimètre ; ici ils bougent bien plus, pour que tu le voies. Le tuyau derrière le tube, les tailles, le nombre de dents et l’échelle de 0 à 10 bar sont inventés.",
  values: {},
  keep: ["bar"],
  text: "Manomètre anéroïde, connu sous le nom de « manomètre de Bourdon », d’après le nom de son inventeur, un Français. B est un tube courbé fermé à ses bouts, fixé en C, au milieu de sa longueur, et ayant ses bouts libres. La pression de la vapeur ou d’un autre fluide admis dans le tube tend à le redresser plus ou moins, selon son intensité. Les bouts du tube sont reliés à une pièce en secteur denté engrenant avec un pignon sur l’axe d’une aiguille qui indique la pression sur un cadran."
});
