M507.tr(36, {
  title: "Roue de calandre et pignon",
  lede: "Un petit engrenage tourne régulièrement dans un sens, et pourtant la grande roue tourne dans un sens puis revient en arrière. Le petit engrenage parcourt les deux côtés d’une bande dentée courbe. Les calandres, des machines qui pressent le linge mouillé entre des rouleaux, s’en servaient pour faire aller et venir le tissu.",
  alt: "Une grande roue debout avec une bande dentée en forme de C fixée sur sa face. Un petit engrenage, en bas, s’engrène avec la bande. Son arbre passe dans une rainure d’une barre debout.",
  parts: {
    pinion: { name: "Pignon", note: "Le petit engrenage. Il tourne toujours dans le même sens. Il longe l’extérieur de la bande, contourne le bout, puis revient le long de l’intérieur." },
    wheel: { name: "Roue de calandre", note: "La grande roue. Elle tourne dans un sens, s’arrête, puis revient. La gorge dans sa face tient le bout de l’arbre du pignon pour que les dents restent ensemble." },
    track: { name: "Bande dentée", note: "Fixée à la roue, avec des dents sur les deux bords et autour des deux bouts. Regarde sur quel bord est le pignon quand la roue change de sens." },
    bar: { name: "Barre à rainure", note: "Elle reste immobile. L’arbre du pignon glisse de haut en bas dans sa rainure, donc le pignon peut passer d’un bord de la bande à l’autre." }
  },
  controls: { strip: { label: "Bande dentée", options: { long: "Longue", short: "Courte" } } },
  readouts: { in: "Pignon", out: "Roue" },
  how: [
    "Le petit engrenage, appelé pignon, tourne à vitesse constante. Il longe l’extérieur de la bande dentée rouge et pousse la roue. Au bout de la bande, il contourne l’extrémité et revient le long de l’intérieur.",
    "À l’intérieur, le même mouvement pousse la roue dans l’autre sens, donc la roue revient en arrière. Un signe moins dans l’affichage veut dire l’autre sens. Le bord intérieur est un cercle plus petit que le bord extérieur, donc la roue revient un peu plus vite. L’arbre du pignon glisse de haut en bas dans la rainure de la barre verte pour changer de côté. Une gorge dans la roue tient le bout de l’arbre, donc les dents ne peuvent pas se séparer.",
    "Essaie Longue, puis Courte. Regarde de combien la roue tourne avant de revenir."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Le montant derrière la roue, le socle, les tailles et le nombre de dents ont été inventés. Brown dessine la gorge plus loin des dents près du milieu de la roue. Ici elle reste à la même distance des dents tout autour, donc le pignon reste engrené. La bande courte a été ajoutée pour montrer ce que change la longueur.",
  values: {},
  text: "Roue de calandre et pignon, ainsi nommés à cause de leur emploi dans les calandres, transforment le mouvement de rotation continu du pignon en mouvement de rotation alternatif de la roue. L’arbre du pignon a un mouvement vibratoire et travaille dans une rainure droite taillée dans la barre fixe debout, ce qui permet au pignon de monter et de descendre et de travailler à l’intérieur et à l’extérieur de la denture de la roue. La rainure taillée dans la face de la roue de calandre, qui suit son contour, sert à recevoir et à guider l’arbre du pignon et à maintenir le pignon engrené."
});
