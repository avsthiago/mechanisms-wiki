M507.tr(464, {
  title: "Fontaine de Héron",
  lede: "L’eau versée dans le vase du haut descend par un tuyau jusqu’au vase du bas. Elle y comprime l’air, et l’air comprimé pousse l’eau hors du vase du milieu. L’eau jaillit dans un tube en un jet.",
  alt: "Une fontaine en coupe. Un large vase supérieur repose sur une cuvette ronde au milieu et sur une longue base. Un grand tuyau à droite relie le vase supérieur à la base. Un tuyau fin à gauche relie la base à la cuvette. Un tube de jet partant de la cuvette monte à travers le vase supérieur et projette de l’eau.",
  parts: {
    upper: { name: "Vase supérieur", note: "Le réservoir ouvert où tu verses l’eau. Le jet retombe dedans." },
    middle: { name: "Cuvette du milieu", note: "Fermée, et pleine d’eau au départ. L’air comprimé pousse son eau dans le tube de jet." },
    lower: { name: "Vase inférieur", note: "Fermé. L’eau du haut le remplit par en dessous et comprime l’air au-dessus." },
    pipes: { name: "Tuyaux", note: "Le large tuyau de droite fait descendre l’eau. Le tuyau fin de gauche ne porte que de l’air. Le grand tuyau au milieu est le tube de jet." }
  },
  controls: { jet: { label: "Tube de jet", options: { short: "Court", tall: "Haut" } } },
  speed: { label: "Versement", unit: " tasses/min" },
  closed: "Vases",
  readouts: { p: "Pression de l’air", j: "Hauteur du jet", m: "Cuvette du milieu" },
  how: [
    "L’eau versée dans le vase du haut descend par le large tuyau jusqu’au vase du bas. Elle y monte et comprime l’air au-dessus d’elle. Cet air ne peut pas s’échapper. Il monte par le tuyau fin jusque dans la cuvette du milieu.",
    "L’air comprimé appuie sur l’eau de la cuvette du milieu. La seule sortie est vers le haut, dans le tube de jet, donc l’eau jaillit au-dessus du vase du haut. Elle retombe dedans et redescend. Le jet ne peut monter qu’à peu près aussi haut que le niveau de l’eau au-dessus du vase du bas.",
    "Essaie le tube de jet Court, puis le Haut. Un tube haut demande plus de pression, donc le jet démarre plus tard et est plus court. Choisis Fermés pour voir la fontaine comme elle est vue de l’extérieur."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown, qui est une coupe. Les dimensions, le versement et la façon dont l’air est comprimé sont simplifiés et inventés, avec la pression calculée d’après la place dont l’air dispose. Quand la cuvette du milieu est vide, le modèle la remplit de nouveau et recommence.",
  values: { " bar": " bar", " cm": " cm", " %": " %" },
  keep: ["bar"],
  text: "Fontaine de Héron. L’eau versée dans le vase supérieur descend par le tuyau de droite dans l’inférieur ; le vase intermédiaire étant aussi rempli et davantage d’eau versée dans le supérieur, l’air enfermé dans les cavités au-dessus de l’eau dans les vases inférieur et intermédiaire et dans le tuyau de communication de gauche, étant comprimé, chasse par sa force élastique un jet dans le tube central."
});
