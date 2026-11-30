M507.tr(54, {
  title: "Roue étoilée",
  lede: "Un petit engrenage tourne régulièrement dans un sens, et pourtant la grande roue tourne dans un sens puis revient en arrière. Le petit engrenage travaille sur l’avant d’un anneau de barres, puis passe par une ouverture et travaille sur l’arrière. Les calandres, des machines qui pressent le linge mouillé entre des rouleaux, s’en servaient pour faire aller et venir le tissu.",
  alt: "Une grande roue debout à quatre rayons avec un anneau de barres sur son bord, comme les barreaux d’une échelle courbée en cercle. Un petit engrenage en bas est couché en travers de l’anneau, son arbre pointant vers le bas à travers une plaque à rainure jusqu’à une manivelle. Il y a une ouverture dans l’anneau, sans barres.",
  parts: {
    pinion: { name: "Pignon", note: "Le petit engrenage. Il tourne toujours dans le même sens. Ses dents attrapent les barres de l’anneau, d’abord par l’avant et plus tard par l’arrière." },
    wheel: { name: "Roue étoilée", note: "La grande roue. Elle tourne dans un sens, s’arrête, puis revient." },
    bars: { name: "Anneau de barres", note: "Des barres posées comme des rayons entre deux jantes. Il y a une ouverture où quelques barres manquent. Regarde le pignon contourner la dernière barre pour entrer dans l’ouverture." },
    guide: { name: "Plaque à rainure", note: "Elle reste immobile. L’arbre du pignon glisse d’avant en arrière dans sa rainure, donc le pignon peut passer de l’avant de l’anneau à l’arrière." },
    crank: { name: "Manivelle", note: "La poignée qui fait tourner le pignon. Dans une vraie machine, un moteur ou une roue hydraulique le ferait." }
  },
  controls: { ring: { label: "Anneau de barres", options: { full: "Presque tout autour", half: "À moitié autour" } } },
  readouts: { in: "Pignon", out: "Roue" },
  how: [
    "Tourne la manivelle et le petit engrenage, appelé pignon, tourne avec elle. Il est couché en travers de l’anneau, ses dents entre les barres. Sur l’avant de l’anneau, il pousse les barres de côté, donc la roue tourne.",
    "Quand la dernière barre arrive au pignon, le pignon contourne cette barre pour entrer dans l’ouverture et ressort derrière l’anneau. Maintenant ses dents poussent sur l’arrière des barres. Il tourne toujours dans le même sens, mais l’arrière des barres bouge dans le sens opposé, donc la roue revient. Un signe moins dans l’affichage veut dire l’autre sens. L’arbre du pignon glisse dans la rainure de la plaque verte pour changer de côté.",
    "Essaie Presque tout autour, puis À moitié autour. Regarde de combien la roue tourne avant de revenir."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown dessine l’anneau sans ouverture, mais le pignon en a besoin d’une pour passer de l’avant à l’arrière, donc une ouverture a été taillée et la jante extérieure coupée à cet endroit. Brown dessine aussi un second petit engrenage à gauche ; le dessin ne montre pas ce qu’il fait, donc il est omis. La manivelle, la plaque à rainure, le montant derrière la roue, le socle, les tailles et le nombre de barres ont été inventés. L’anneau à moitié a été ajouté pour montrer ce que change sa longueur.",
  values: {},
  text: "Calandre ou roue étoilée, pour produire un mouvement de rotation alternatif."
});
