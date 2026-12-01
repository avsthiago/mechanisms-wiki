M507.tr(241, {
  title: "Roue menée par une dent unique",
  lede: "Une petite roue à une seule dent crochue tourne sans arrêt. À chaque tour, sa dent accroche la grande roue et la pousse d’une dent. Un bras à ressort courbe empêche ensuite la grande roue de reculer.",
  alt: "Une grande roue aux dents inclinées, comme des dents de scie, tourne sur un arbre au centre. En bas à gauche, une petite roue ronde tourne derrière elle, avec une seule dent crochue rouge qui entre dans un creux entre les dents. En haut à gauche, un bras vert courbe monté sur une cheville pose sa pointe dans un autre creux.",
  parts: {
    drive: { name: "Roue à une dent", note: "Une petite roue ronde qui tourne sans arrêt. Elle porte une seule dent crochue. Regarde la dent rouge entrer dans un creux de la grande roue à chaque tour." },
    driven: { name: "Grande roue", note: "Une roue aux dents inclinées, comme des dents de scie. Elle avance d’une dent à chaque poussée, puis reste immobile. La bande sombre montre de combien elle a tourné." },
    spring: { name: "Bras à ressort", note: "Un bras courbe sur une cheville, appuyé contre les dents. Sa pointe monte le long de chaque dent inclinée et retombe dans le creux suivant. Il empêche la grande roue de tourner en arrière." }
  },
  controls: { n: { label: "Dents sur la petite roue", options: { "1": "1", "2": "2", "3": "3" } } },
  readouts: { in: "Petite roue", out: "Grande roue" },
  how: [
    "La petite roue tourne sans arrêt. À chaque tour, sa dent crochue entre dans un creux entre deux dents de la grande roue. Elle appuie sur le côté raide d’une dent et fait tourner la grande roue. Puis elle ressort du creux.",
    "Pendant le reste du tour, rien ne pousse la grande roue, donc elle reste immobile. Le bras à ressort la tient en place. Quand la roue avance, la pointe du bras monte sur une dent inclinée et retombe dans le creux suivant. Le côté raide d’une dent se trouve alors devant la pointe, et la roue ne peut pas reculer.",
    "Chaque dent de la petite roue fait avancer la grande roue d’une dent. Essaie 1 dent et compte les pas pendant un tour de la petite roue. Puis essaie 3 et compte encore."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. La plaque et le socle derrière les roues, les chevilles et l’épaisseur des pièces ont été inventés. Les dimensions, le nombre de dents et les formes de la dent crochue et du bras à ressort ont été relevés sur le dessin. Brown ne dit pas ce qui fait tourner la petite roue, donc ici elle tourne simplement. Le bras à ressort est dessiné comme un bras rigide qui pivote sur sa cheville et repose sur les dents. Un vrai ressort plierait. Le choix de 2 ou 3 dents sur la petite roue a été ajouté pour comparer.",
  values: { " turns": " tours", " tooth": " dent", " teeth": " dents" },
  text: "Un mouvement circulaire intermittent est transmis à la roue A par le mouvement circulaire continu de la roue plus petite, qui n’a qu’une dent."
});
