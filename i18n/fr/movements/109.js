M507.tr(109, {
  title: "Filetage par une vis-mère",
  lede: "Une longue vis-mère tire régulièrement un petit chariot le long du bâti. Le chariot tient un outil qui trace un filet dans une tige qui tourne à côté. Les engrenages du bas décident de l’écart entre les nouveaux filets.",
  alt: "Deux vis verticales entre une barre du haut et un large socle. Celle de gauche est une épaisse vis-mère avec un petit bloc dessus. Un bras du bloc porte un outil rouge jusqu’à la tige de droite, qui a un filet en spirale sombre au-dessus de l’outil. Des engrenages en bas relient les deux.",
  parts: {
    guide: { name: "Vis-mère", note: "Une longue et épaisse vis. Elle fait tourner l’engrenage à son pied et tire le chariot en tournant." },
    blank: { name: "Tige à fileter", note: "Une tige lisse, tournée par le second engrenage. La spirale sombre dessus est le filet que l’outil a tracé jusqu’ici." },
    carriage: { name: "Chariot", note: "Un bloc avec une dent qui épouse la vis-mère. Il ne peut pas tourner, donc il glisse quand la vis tourne. Son bras porte l’outil jusqu’à la tige." },
    cutter: { name: "Outil", note: "Un outil tranchant tenu contre la tige. Regarde-le : il avance à vitesse constante et trace le filet derrière lui." }
  },
  controls: { wheels: { label: "Engrenages de rechange", options: { fine: "Petit engrenage sur la tige", same: "Même taille", coarse: "Grand engrenage sur la tige" } } },
  readouts: { turns: "Tige", pitch: "Filet" },
  speed: { label: "Vis-mère" },
  values: { " turns": " tours" },
  how: [
    "La vis-mère tourne, et une dent du chariot se loge dans son filet. Le chariot ne peut pas tourner, donc il est tiré le long de la vis. Son bras emmène l’outil le long de la tige à vitesse constante.",
    "Deux engrenages au pied font tourner la tige avec la vis. Pendant que la tige tourne, l’outil avance le long d’elle, donc l’outil trace une spirale. La distance que l’outil parcourt en un tour de la tige est l’écart entre les filets. Quand l’outil arrive au bout, il est ramené en arrière et une nouvelle tige commence.",
    "Un grand engrenage sur la tige la fait tourner lentement, donc l’outil avance loin à chaque tour et les filets sont très espacés. Un petit engrenage fait l’inverse. Essaie les trois choix et compare les spirales sombres."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. La barre du haut, le socle, la tige de guidage qui empêche le chariot de tourner, la dent, les dimensions et le nombre de dents des engrenages sont inventés. Brown dessine les deux engrenages comme un seul engrenage large. Ici, ils s’engrènent directement, donc le nouveau filet s’enroule dans le sens opposé à celui de la vis-mère ; les vraies machines ajoutent un troisième engrenage pour corriger cela. L’outil est ramené en arrière et le chariot remonté pour commencer une nouvelle tige, ce que Brown ne montre pas. Le choix des engrenages a été ajouté pour montrer ce qu’il change.",
  text: "La rotation de la vis du côté gauche produit un mouvement rectiligne uniforme d’un outil qui taille un autre filet de vis. Le pas de la vis à tailler peut être varié en changeant la taille des roues à l’extrémité du bâti."
});
