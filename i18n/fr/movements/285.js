M507.tr(285, {
  title: "Contre-poupée de tour",
  lede: "C’est la tête coulissante d’un tour. Tourne le volant à main et une vis tourne à l’intérieur. La vis pousse la broche, avec sa pointe, vers l’avant ou vers l’arrière. La pointe tient le bout de la pièce qu’on tourne.",
  alt: "La contre-poupée d’un tour, ouverte en coupe. Un volant à main, à droite, fait tourner une longue vis. La vis passe à l’intérieur d’une broche creuse dont l’extrémité gauche porte une pointe.",
  parts: {
    wheel: { name: "Volant à main", note: "Tu le tournes par sa poignée. Il est fixé à la vis, donc la vis tourne avec lui." },
    screw: { name: "Vis", note: "Une longue vis qui tourne sur place et ne peut pas glisser. Son filet tire sur l’écrou à l’intérieur de la broche." },
    spindle: { name: "Broche", note: "Un tube creux avec un écrou à son bout intérieur. Elle ne peut pas tourner, donc l’écrou la fait glisser le long de la vis." },
    centre: { name: "Pointe", note: "Le cône au bout de la broche. Il tient la pièce. Regarde-le sortir et rentrer." }
  },
  controls: { dir: { label: "Tourne le volant pour", options: { out: "Sortir", in: "Rentrer" } } },
  speed: { label: "Vitesse du volant", unit: " tr/min" },
  closed: "Fonte",
  readouts: { t: "Tours faits", s: "Pointe sortie" },
  how: [
    "Le volant est fixé à une vis. La vis peut tourner mais ne peut pas glisser. La broche est un tube creux avec un écrou à son bout intérieur, et l’écrou saisit le filet de la vis.",
    "La broche est retenue de façon à ne pas pouvoir tourner. Donc, quand la vis tourne, l’écrou doit glisser le long d’elle, et toute la broche glisse aussi. Un tour du volant ne déplace la broche que d’une petite distance fixe. C’est pourquoi tu peux placer la pointe très exactement.",
    "Choisis sortir et regarde la pointe rouge sortir. Puis choisis rentrer. La broche s’arrête à chaque bout de sa course, donc le volant s’arrête aussi. Choisis Fermé pour voir la contre-poupée comme elle est vue de l’extérieur."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. La moitié avant de la fonte est coupée pour qu’on voie l’intérieur, comme dans l’image. Le collier du dessus et le boulon de serrage du dessous sont dessinés mais ne bougent pas. Le banc, le moyen d’empêcher la broche de tourner, les rayons du volant et toutes les dimensions sont inventés.",
  values: { " turns": " tours" },
  text: "La poupée mobile d’un tour. En tournant le volant vers la droite, le mouvement est communiqué à la vis, produisant un mouvement rectiligne de la broche à l’extrémité de laquelle la pointe est fixée."
});
