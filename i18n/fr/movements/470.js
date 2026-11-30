M507.tr(470, {
  title: "Marteau-pilon à vapeur",
  lede: "Un lourd marteau pend à un piston dans un cylindre à vapeur. La vapeur admise sous le piston soulève le marteau. Quand la vapeur est évacuée, le marteau tombe sur le fer chaud et l’aplatit.",
  alt: "Un haut bâti de fer sur deux pieds courbes, avec un cylindre à vapeur au sommet. Une tige descend du cylindre jusqu’à un lourd bloc-marteau au-dessus d’une enclume. Un tuyau de vapeur arrive par la gauche, et une longue tringle à droite descend jusqu’à un levier à main.",
  parts: {
    cyl: { name: "Cylindre", note: "Fixé au sommet du bâti. Il est dessiné transparent pour que tu voies le piston à l’intérieur." },
    ham: { name: "Piston et marteau", note: "Le piston, sa tige et le bloc-marteau ne forment qu’une pièce. La vapeur la soulève, et son propre poids la fait redescendre." },
    valve: { name: "Tiroir", note: "Un petit bloc dans la boîte à vapeur à l’avant du cylindre. En haut, il laisse entrer la vapeur sous le piston. En bas, il la laisse sortir. Regarde-le bouger juste avant chaque montée et chaque chute." },
    gear: { name: "Tringles du tiroir et poignée", note: "La poignée en bas à droite actionne le tiroir par les longues tringles. L’ouvrier la manœuvre aux bons moments." },
    work: { name: "Fer chaud", note: "La pièce qu’on forge. Chaque coup la rend un peu plus mince et plus large." }
  },
  speed: false,
  controls: { lift: { label: "Hauteur avant de laisser sortir la vapeur", presets: { "30": "Petit coup", "55": "Moyen", "85": "Coup plein" } } },
  readouts: { st: "Vapeur", bl: "Dernier coup", wk: "Fer" },
  closed: "Cylindre",
  how: [
    "Regarde le tiroir rouge à l’avant du cylindre. Quand il monte, la vapeur se précipite sous le piston. La vapeur pousse plus fort que le poids du marteau, donc le marteau monte.",
    "Ensuite le tiroir descend et la vapeur s’échappe. Plus rien ne retient le marteau, donc il tombe librement, de plus en plus vite, comme une pierre lâchée. Il frappe le fer avec toute la vitesse acquise pendant la chute.",
    "Essaie un petit coup, puis un coup plein. Une montée plus haute donne une chute plus rapide et un coup plus dur. Regarde de combien le fer s’amincit à chaque fois. Choisis Fermé pour voir le cylindre comme il est vu de l’extérieur."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Le cylindre est dessiné transparent, et la boîte à vapeur est montrée comme une simple boîte avec un seul bloc coulissant à l’intérieur. Dans un vrai marteau, un ouvrier manœuvre la poignée ; ici, le modèle la manœuvre quand le marteau atterrit et quand il atteint la hauteur choisie. Les tringles vers la poignée, le bloc d’enclume, le fer chaud et toutes les dimensions et pressions sont inventés. Les points bleus montrent la vapeur : foncés quand elle est fraîche, pâles quand elle sort.",
  values: { "Coming in": "Entre", "Going out": "Sort", " m/s": " m/s", "None yet": "Pas encore", " cm": " cm" },
  text: "Marteau-pilon à vapeur. Le cylindre est fixé en haut et le marteau est attaché à l’extrémité inférieure de la tige du piston. La vapeur, admise alternativement sous le piston puis laissée s’échapper, soulève et laisse tomber le marteau."
});
