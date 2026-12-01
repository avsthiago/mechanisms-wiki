M507.tr(44, {
  title: "Engrenages à denture en gradins",
  lede: "Chaque roue est faite de plusieurs fines roues dentées fixées côte à côte, chacune un peu tournée par rapport à sa voisine, donc les dents forment des gradins comme un escalier. Quand une dent d’une fine roue lâche, une dent de la suivante pousse déjà, donc la poussée n’a jamais de trou. Des engrenages forts et doux comme ceux-ci entraînaient les hélices des navires.",
  alt: "Deux larges roues dentées vues de profil, l’une au-dessus de l’autre sur des arbres couchés tenus entre deux montants. Chacune est faite de quatre fines roues côte à côte, dont les dents sont décalées un peu plus loin à chaque fois. Une rangée de dents de la roue du haut est rouge.",
  parts: {
    drive: { name: "Roue motrice", note: "La roue du haut. Elle est faite de plusieurs fines roues fixées ensemble, chacune tournée d’une fraction de dent par rapport à sa voisine." },
    driven: { name: "Roue entraînée", note: "La roue du bas. Ses gradins vont en sens inverse, donc chaque fine roue s’ajuste à celle du dessus." },
    tooth: { name: "Dents marquées", note: "Une dent de chaque fine roue est peinte en rouge. Regarde-les arriver l’une après l’autre à l’endroit de rencontre." }
  },
  controls: { steps: { label: "Fines roues dans chaque roue" } },
  readouts: { in: "Motrice", out: "Entraînée" },
  how: [
    "La roue du haut tourne et ses dents poussent la roue du bas dans l’autre sens. Les deux roues ont la même taille, donc elles tournent à la même vitesse. Un signe moins dans l’affichage veut dire l’autre sens.",
    "Suis les dents rouges. Elles n’arrivent pas ensemble à la roue du bas. Celle d’un bout arrive la première, puis sa voisine, puis la suivante. Chaque fine roue prend la poussée juste après la précédente. Donc une dent fraîche arrive toujours, et la poussée reste régulière.",
    "Avec une seule roue simple, chaque dent rencontre sa partenaire sur toute sa longueur d’un coup, avec un petit choc. Essaie 1, puis 2, puis 4, et regarde comment les dents rouges arrivent."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown, qui montre quatre fines roues dans chaque roue. Les montants, le socle, les tailles et le nombre de dents ont été inventés. Le choix de 1 ou 2 fines roues a été ajouté pour comparer.",
  values: {},
  text: "Une sorte d’engrenage employée pour transmettre une grande force et donner un appui continu aux dents. Chaque roue est composée de deux, trois engrenages droits distincts ou plus. Les dents, au lieu d’être alignées, sont disposées en gradins pour donner un appui continu. Ce système sert parfois à entraîner des hélices, et parfois, avec une crémaillère de même nature, à entraîner les tables de grandes machines à raboter le fer."
});
