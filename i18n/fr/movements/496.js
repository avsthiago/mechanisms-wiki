M507.tr(496, {
  title: "Rouleaux d’étirage et de torsion",
  lede: "Une mèche lâche de fibres de coton est serrée entre des paires de rouleaux. Les rouleaux de devant tournent plus vite que ceux de derrière, donc ils étirent la mèche pour l’amincir. Puis un bras tournant la tord en un fil solide et l’enroule sur une bobine.",
  alt: "Deux paires de rouleaux côte à côte. Une mèche de fibres passe entre la première paire, puis la deuxième, et se courbe vers le haut d’une broche droite. Un bras coudé, l’ailette, tourne autour d’une bobine sur la broche.",
  parts: {
    back: { name: "Rouleaux arrière", note: "La première paire. Ils font entrer lentement la grosse mèche." },
    front: { name: "Rouleaux avant", note: "La deuxième paire. Ils tournent plus vite, donc ils tirent les fibres et amincissent la mèche." },
    roving: { name: "Mèche", note: "La mèche lâche de fibres. Les marques rouges montrent sa vitesse avant et après les rouleaux avant." },
    flyer: { name: "Ailette et broche", note: "Un bras coudé qui tourne autour de la bobine. Chaque tour met une torsion dans le fil." },
    bobbin: { name: "Bobine", note: "Reçoit le fil fini. Elle tourne un peu plus lentement que l’ailette, donc le fil s’enroule." }
  },
  controls: { d: { label: "Étirage", options: { "2": "Petit", "4": "Moyen", "6": "Grand" } } },
  readouts: { draft: "Avant plus rapide", twist: "Torsion" },
  how: [
    "La grosse mèche entre entre les rouleaux arrière. Les rouleaux avant sont un peu plus loin et tournent plus vite. Ils tirent les fibres plus vite que les rouleaux arrière ne les laissent entrer. Les fibres glissent les unes sur les autres et la mèche s’amincit. Cela s’appelle l’étirage.",
    "La mèche mince descend dans l’ailette, un bras coudé qui tourne autour de la bobine. Chaque fois que le bras fait un tour, il tord la mèche une fois. La torsion fait que les fibres se tiennent entre elles, donc le fil est solide. La bobine tourne un peu plus lentement que l’ailette et enroule le fil.",
    "Essaie Petit, Moyen et Grand. Avec un étirage plus grand, les rouleaux avant vont bien plus vite, la mèche après eux est bien plus mince, et les torsions sont plus espacées."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Le bâti, la taille des rouleaux et de la bobine, la vitesse de l’ailette et le chemin exact de la mèche dans l’ailette sont inventés. Le bras tournant est montré bien plus lentement qu’un vrai, pour que tu puisses le suivre. La torsion n’est pas dessinée sur la mèche. La valeur affichée donne la longueur de fil qui reçoit une torsion.",
  values: { " times": " fois", "1 per ": "1 par " },
  text: "Étirage et torsion dans la filature du coton, de la laine, etc. Les cylindres étireurs avant, B, tournent plus vite que ceux de derrière, A, et produisent ainsi un étirage, et étirent les fibres du ruban ou de la mèche qui passe entre eux. La mèche passe des cylindres étireurs avant au métier continu, qui, par sa rotation autour de la bobine, tord et enroule le fil sur la bobine."
});
