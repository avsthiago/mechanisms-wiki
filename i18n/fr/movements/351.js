M507.tr(351, {
  title: "Pilon à pignon denté en partie",
  lede: "Un petit engrenage, appelé pignon, avec des dents sur une partie seulement de sa jante, soulève une tige droite qui porte une rangée de dents. Quand la dernière dent lâche, la tige tombe par son propre poids et frappe la base. Puis l’engrenage revient et la soulève de nouveau.",
  alt: "Une tige droite avec une rangée de dents d’engrenage sur son côté droit, tenue par deux guides, avec une lourde tête à six pans à son pied au-dessus d’une base. À droite, un engrenage avec des dents sur une partie seulement de sa jante engrène avec les dents de la tige.",
  parts: {
    gear: { name: "Engrenage menant", note: "Un pignon avec des dents sur une partie seulement de sa jante. Il tourne tout le temps. Regarde la bande rouge pour compter ses tours." },
    rod: { name: "Tige du pilon", note: "La tige droite avec une rangée de dents, appelée crémaillère. Elle glisse de haut en bas dans deux guides. Regarde-la monter lentement et tomber vite." },
    head: { name: "Tête du pilon", note: "Le lourd pied de la tige. C’est lui qui pilonne quand la tige tombe." },
    anvil: { name: "Bloc de base", note: "Le bloc sur lequel tombe la tête. Il ne bouge pas." }
  },
  controls: { k: { label: "Dents sur l’engrenage", options: { 3: "3 dents", 5: "5 dents", 7: "7 dents" } } },
  readouts: { h: "Tige soulevée", n: "Coups" },
  how: [
    "L’engrenage tourne régulièrement. Pendant que ses dents passent devant la tige, elles s’accrochent aux dents de la tige et la poussent vers le haut. La tige monte à la même vitesse que la jante de l’engrenage.",
    "Puis la dernière dent lâche. La partie lisse de la jante ne peut pas retenir la tige, donc rien ne la tient en haut. Elle tombe par son propre poids et la tête frappe la base. Elle y reste jusqu’à ce que la première dent revienne et tombe dans le même creux.",
    "Plus l’engrenage a de dents, plus la tige monte haut et plus le coup est fort. Essaie 3 dents, puis 7, et regarde de combien la tige tombe."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Les deux guides, la plaque arrière, la base et les dimensions ont été inventés. La tête est montrée à six pans comme sur le dessin. La tige tombe seulement sous son propre poids, comme dans le livre, sans ressort. Le choix de 3 ou 5 dents a été ajouté pour comparer.",
  text: "Pilon. Chutes percutantes verticales obtenues à partir d’un arbre horizontal tournant. Le pignon mutilé agit sur la crémaillère pour soulever la tige jusqu’à ce que ses dents quittent la crémaillère et laissent tomber la tige."
});
