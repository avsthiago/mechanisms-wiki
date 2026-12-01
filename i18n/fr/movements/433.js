M507.tr(433, {
  title: "Roue hydraulique horizontale en dessus",
  lede: "La roue est couchée sur un arbre vertical. Un jet d’eau venu d’un tuyau incliné frappe ses pales penchées et les pousse en rond. L’arbre peut faire tourner directement une meule, sans engrenages.",
  alt: "Une roue hydraulique couchée avec des pales penchées sur un arbre vertical suspendu à une poutre. Un jet d’eau venu d’un tuyau incliné, en haut à droite, frappe les pales.",
  parts: {
    vane: { name: "Pales", note: "Des planches penchées autour de la roue. Le jet les frappe et les pousse de côté." },
    shaft: { name: "Arbre et moyeu", note: "L’arbre vertical est tenu en haut par une poutre. Une plaque plate en bas porte les pales." },
    mark: { name: "Marque rouge", note: "Regarde-la pour suivre une pale pendant son tour." }
  },
  controls: { flow: { label: "Débit d’eau", options: { low: "Faible", high: "Fort" } } },
  readouts: { rpm: "Roue", turns: "Tours" },
  how: [
    "L’eau descend dans un tuyau incliné et jaillit en jet. Le jet frappe les pales à l’avant de la roue. Chaque pale est penchée, donc l’eau la pousse de côté, le long du cercle.",
    "Quand une pale s’éloigne, la suivante rencontre le jet. L’eau usée tombe des bouts des pales jusqu’au sol. La roue tourne à plat, et l’arbre au-dessus tourne avec elle.",
    "Essaie un débit faible, puis un débit fort. Regarde le jet et la vitesse de la roue."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. La poutre, ses deux montants, le sol, le support sous le tuyau et l’eau ont été inventés. Le nombre et l’inclinaison des pales sont choisis pour avoir l’air justes. L’eau est dessinée en gouttes, et les vitesses de la roue sont choisies pour avoir l’air justes, sans être calculées d’après un vrai débit.",
  text: "Roue hydraulique horizontale en dessus."
});
