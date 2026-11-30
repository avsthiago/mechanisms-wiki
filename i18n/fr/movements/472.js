M507.tr(472, {
  title: "Marteau pneumatique de Grimshaw",
  lede: "Un petit marteau actionné par de l’air comprimé au lieu de la vapeur. Une pompe remplit le bâti creux d’air. Un tiroir envoie cet air tantôt au-dessus, tantôt en dessous du piston du marteau, donc le marteau monte et est ensuite chassé vers le bas.",
  alt: "Un bâti de fer courbe sur une base. Un arbre avec une roue court le long du haut. À gauche, une tige partant de l’arbre actionne une pompe à air. À droite, un cylindre surmonté d’une boîte à tiroir porte un marteau au-dessus d’une enclume.",
  parts: {
    shaft: { name: "Arbre moteur", note: "Tourné par une courroie sur la grande roue. Une manivelle à son bout actionne la pompe, et un petit disque excentré près de l’autre bout actionne le tiroir." },
    ham: { name: "Piston et marteau", note: "Le piston coulisse dans le cylindre. La tête du marteau est au bout de sa tige." },
    valve: { name: "Tiroir", note: "Un petit bloc dans la boîte au sommet du cylindre. Regarde-le glisser à gauche et à droite. Il décide de quel côté du piston l’air arrive." },
    cyl: { name: "Cylindre et boîte à tiroir", note: "Fixés au bâti. Ils sont ouverts sur le devant pour que tu voies le piston et l’air." },
    pump: { name: "Pompe à air", note: "Elle pousse l’air dans le bâti creux, qui le garde en réserve comme un réservoir." },
    link: { name: "Tringles du tiroir", note: "Elles transmettent le va-et-vient de haut en bas du disque excentré en passant un coin, pour que le tiroir glisse de côté." }
  },
  speed: { label: "Vitesse de l’arbre" },
  controls: { ps: { label: "Air dans le bâti", presets: { "2": "Faible", "3": "Moyen", "4": "Élevé" } } },
  readouts: { hi: "Air au-dessus", lo: "Air en dessous", bl: "Dernier coup" },
  closed: "Cylindre et pompe",
  how: [
    "La pompe de gauche comprime l’air dans le bâti creux. Le bâti le garde à une poussée régulière, comme un réservoir. Au sommet du cylindre du marteau, un petit tiroir va et vient pendant que l’arbre tourne.",
    "Quand le tiroir glisse dans un sens, l’air du bâti passe sous le piston et soulève le marteau. L’air du dessus s’échappe par le court tuyau. Quand il revient, l’air passe au-dessus et chasse le marteau vers le bas, pendant que l’air du dessous s’échappe. Le marteau tombe plus vite que par son seul poids.",
    "Essaie l’air Faible, puis Élevé. Avec trop peu de poussée, le marteau peut à peine se soulever. Avec plus, il monte vite et frappe bien plus fort. Choisis Fermés pour voir le cylindre et la pompe comme ils sont vus de l’extérieur."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Le cylindre et la pompe sont ouverts sur le devant. Les tringles du tiroir et la console qui fait passer leur mouvement dans un coin, les supports de l’arbre, les tuyaux et toutes les dimensions sont inventés. Le bâti est dessiné comme une plaque plate derrière les pièces mobiles. L’air du bâti arrive à la boîte à tiroir directement à travers l’arrière de la boîte, et l’enclume est placée un peu plus bas que dans le dessin pour que le marteau ait la place de se balancer. Le mouvement est calculé d’après l’air qui pousse de chaque côté du piston et le poids du marteau, ralenti. Les points bleus montrent l’air.",
  values: { " atm": " atm", " m/s": " m/s", "None yet": "Pas encore" },
  keep: ["atm"],
  text: "Marteau à air comprimé de Grimshaw. La tête de ce marteau est fixée à un piston, A, qui travaille dans un cylindre, B, dans lequel l’air est admis, comme la vapeur dans une machine à vapeur, au-dessus et en dessous du piston par un tiroir placé au sommet. L’air provient d’un réservoir, C, situé dans le bâti, alimenté par une pompe à air, D, entraînée par une manivelle sur l’arbre moteur rotatif, E."
});
