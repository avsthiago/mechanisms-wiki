M507.tr(450, {
  title: "Pompe foulante",
  lede: "Une pompe qui refoule l’eau au lieu de la soulever. Le piston est plein, donc il aspire l’eau à la montée et la chasse à la descente. Elle peut envoyer l’eau dans un tuyau aussi haut que tu peux pousser.",
  alt: "Une pompe coupée en deux. Un piston plein glisse dans un tube ouvert en haut, manœuvré par un levier sur une courte biellette oscillante. Un clapet à charnière couvre le trou dans le fond. Un passage latéral part du bas du tube, va vers la gauche et le haut jusqu’à un clapet à couvercle, puis monte dans un grand tuyau. Des points bleus montrent l’eau.",
  parts: {
    handle: { name: "Levier et tige", note: "Le levier est suspendu à une courte biellette oscillante à gauche, pour que la tige puisse aller droit de haut en bas." },
    piston: { name: "Piston", note: "Plein, avec une bande de cuir autour. Aucune eau ne peut passer à côté." },
    valves: { name: "Clapets", note: "Un clapet à charnière dans le fond laisse entrer l’eau. Un couvercle sous le dôme la laisse sortir. Regarde les marques rouges : ils ne s’ouvrent jamais ensemble." },
    body: { name: "Corps de pompe", note: "Le tube où glisse le piston, le tuyau venant du puits en dessous, et le passage vers le grand tuyau de sortie." }
  },
  closed: "Pompe",
  speed: { label: "Coups", unit: " par minute" },
  readouts: { q: "Débit fourni", s: "Course" },
  how: [
    "Regarde le piston monter. Il laisse un espace vide en dessous, et l’eau du puits monte à travers le clapet du fond pour le remplir. Le couvercle sous le dôme reste fermé, donc rien ne redescend par le tuyau de sortie.",
    "Maintenant le piston descend. Le clapet du fond retombe fermé, donc l’eau ne peut pas retourner au puits. Elle n’a qu’une seule sortie : le long du passage, au-delà du couvercle et dans le grand tuyau. L’eau ne part que pendant cette course, par jets.",
    "Plus tu pousses fort, plus l’eau peut monter haut. Essaie une vitesse lente, puis une rapide, et regarde les jets en haut du tuyau. Choisis Fermé pour voir la pompe comme elle est de l’extérieur."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown, qui est une coupe. La moitié avant de la pompe est enlevée pour que tu voies l’intérieur. Le passage du tube au dôme est dessiné comme un simple tuyau. Les dimensions, la forme des clapets et la taille inventée utilisée pour les litres ne viennent pas du livre. Le tuyau de sortie est coupé court, et le modèle commence avec la pompe pleine d’eau.",
  values: { "Up": "Montée", "Down": "Descente", "Stopped": "À l’arrêt" },
  text: "Pompe foulante ordinaire, à deux soupapes. Le cylindre est au-dessus de l’eau, et il est muni d’un piston plein ; une soupape ferme le tuyau de sortie, et l’autre ferme le tuyau d’aspiration. Quand le piston monte, la soupape d’aspiration est ouverte, et l’eau se précipite dans le cylindre, la soupape de sortie étant fermée. À la descente du piston, la soupape d’aspiration se ferme, et l’eau est refoulée à travers la soupape de sortie à n’importe quelle distance ou élévation."
});
