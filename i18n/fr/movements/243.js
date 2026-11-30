M507.tr(243, {
  title: "Une courroie pour deux arbres verticaux",
  lede: "Une courroie prend le mouvement d’un arbre couché et le transmet à deux arbres verticaux en même temps. En chemin, la courroie se tord d’un quart de tour. Ainsi, une machine peut entraîner des arbres qui pointent dans d’autres directions à partir d’une seule source.",
  alt: "Une plaque plate au fond porte une grande poulie au milieu et une poulie plus petite de chaque côté. Une courroie passe autour des trois, puis va vers deux grands arbres verticaux, un à chaque bout, et traverse en ligne droite entre eux.",
  parts: {
    drive: { name: "Poulie du milieu", note: "Sur l’arbre couché. C’est elle qui entraîne. La courroie passe en dessous." },
    guide: { name: "Poulies de guidage", note: "Deux petites poulies qui détournent la courroie pour qu’elle atteigne les poulies verticales. Elles tournent dans le sens contraire de la poulie du milieu." },
    upright: { name: "Poulies verticales", note: "Une sur chaque grand arbre. La courroie fait un demi-tour autour de chacune. Regarde tourner la bande sur le dessus." },
    belt: { name: "Courroie", note: "Une seule courroie plate sans fin. Elle passe à plat autour des poulies verticales et sur la tranche autour des autres. Regarde la marque rouge faire le tour." }
  },
  controls: { mid: { label: "Poulie du milieu", options: { small: "Petite", big: "Grande" } } },
  readouts: { mid: "Milieu", up: "Arbres verticaux", bd: "Vitesse de la courroie" },
  how: [
    "Fais tourner la poulie du milieu et la courroie suit. Elle passe autour des deux petites poulies, va vers la grande poulie de gauche, traverse tout droit jusqu’à la grande poulie de droite, puis revient. Les deux grands arbres tournent dans le même sens.",
    "La courroie avance à la même vitesse partout. Une grande poulie tourne lentement, et une petite poulie tourne vite pour suivre. Les poulies verticales sont plus grandes que celle du milieu, donc elles tournent plus lentement. Quand la courroie passe d’une poulie à plat à une poulie verticale, elle se tord d’un quart de tour.",
    "Essaie la petite poulie du milieu, puis la grande. La courroie avance plus lentement autour de la petite, donc les grands arbres tournent plus lentement aussi."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. La plaque du fond, les paliers, les arbres, les dimensions et la marque rouge ont été inventés. Brown dessine les deux brins de courroie en haut presque l’un sur l’autre. Ici, un brin passe devant et l’autre derrière, pour qu’ils ne se touchent pas.",
  values: {},
  text: "Représente une manière de transmettre la force d’un arbre horizontal à deux arbres verticaux au moyen de poulies et d’une courroie."
});
