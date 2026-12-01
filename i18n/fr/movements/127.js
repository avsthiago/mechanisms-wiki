M507.tr(127, {
  title: "Crémaillères de pompe à air",
  lede: "Une longue poignée fait osciller une roue dentée d’avant en arrière. La roue pousse deux barres dentées, appelées crémaillères, une de chaque côté. Une crémaillère monte pendant que l’autre descend, donc deux pompes travaillent tour à tour, l’une refoulant l’air pendant que l’autre l’aspire.",
  alt: "Une roue dentée avec une longue poignée oblique qui passe par son centre. Une barre dentée droite se dresse de chaque côté de la roue, celle de gauche plus haute que celle de droite. Chaque barre finit par une tige et un disque dans un tube transparent.",
  parts: {
    gear: { name: "Engrenage", note: "La roue au milieu. Ses dents s’ajustent aux creux des deux crémaillères. Regarde la bande rouge osciller d’avant en arrière." },
    lever: { name: "Poignée", note: "Une longue barre fixée à l’arbre de la roue. Une personne pousse ses bouts vers le haut et vers le bas pour faire osciller la roue." },
    rack: { name: "Crémaillères", note: "Deux barres droites avec des dents. L’une est poussée vers le haut et l’autre est tirée vers le bas. Regarde les bandes rouges." },
    piston: { name: "Pistons et tiges", note: "Chaque crémaillère porte une tige et un disque qui glisse dans un tube. Le disque chasse l’air pendant une course et l’aspire pendant la suivante." }
  },
  controls: { swing: { label: "Amplitude de la poignée", presets: { "50": "Courte", "80": "Moyenne", "120": "Grande" } } },
  readouts: { h: "Poignée", l: "Piston de gauche", r: "Piston de droite" },
  closed: "Pompes",
  how: [
    "Fais osciller la poignée et la roue tourne dans un sens, puis revient. Ses dents poussent en même temps sur les dents des deux crémaillères. La crémaillère de droite monte pendant que celle de gauche descend. Puis elles échangent.",
    "Chaque crémaillère est reliée à une tige et à un disque, appelé piston, qui s’ajuste dans un tube. Quand un piston descend, il chasse l’air de son tube. Quand il monte, il aspire l’air. Les deux pompes travaillent toujours en sens opposé, donc une pompe est toujours en train de refouler de l’air.",
    "Essaie Courte, puis Grande. Regarde de combien les disques glissent dans les tubes. Choisis Fermé pour voir les pompes comme elles sont vues de l’extérieur."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown montre la roue, la poignée et les deux crémaillères. La plaque et le socle qui tiennent les arbres, les rails de guidage derrière les crémaillères, les tiges, les disques et les tubes des pompes, les dimensions et le nombre de dents ont été inventés. Le choix de l’amplitude de la poignée a été ajouté pour montrer ce qu’il change.",
  text: "Mouvement utilisé dans les pompes à air. En faisant vibrer le levier fixé sur le même arbre que l’engrenage droit, un mouvement rectiligne alternatif est communiqué aux crémaillères de chaque côté, qui sont attachées aux pistons de deux pompes, une crémaillère montant toujours pendant que l’autre descend."
});
