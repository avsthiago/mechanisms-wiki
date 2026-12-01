M507.tr(81, {
  title: "Engrenage à denture partielle et crémaillère à ressort",
  lede: "Un engrenage avec des dents sur une partie seulement de son bord soulève une tige dentée, puis la lâche. Un ressort la ramène d’un coup vers le bas, prête pour la levée suivante. Un tour régulier devient une montée lente et une chute rapide.",
  alt: "Une tige dressée avec des dents d’engrenage sur une partie de sa longueur, tenue dans deux guides. Un engrenage à droite a des dents sur une partie seulement de son bord. Au-dessus de la tige, un ressort hélicoïdal relie le guide du haut à une plaque sur le bout supérieur de la tige.",
  parts: {
    gear: { name: "Engrenage menant", note: "Un engrenage avec des dents sur une partie seulement de son bord, le reste étant lisse. Regarde la bande rouge pour compter ses tours." },
    rod: { name: "Tige dentée", note: "Une barre droite avec des dents, appelée crémaillère. Elle glisse de haut en bas dans deux guides fixes." },
    spring: { name: "Ressort", note: "Accroché entre le guide du haut et la plaque au sommet de la tige. Il s’étire quand la tige monte et la tire vers le bas." }
  },
  controls: { k: { label: "Dents sur l’engrenage", options: { "3": "3 dents", "5": "5 dents", "7": "7 dents" } } },
  readouts: { h: "Tige", n: "Levées" },
  how: [
    "L’engrenage tourne dans le sens des aiguilles d’une montre tout le temps. Pendant que ses dents passent devant la tige, elles s’accrochent aux dents de la tige et la poussent vers le haut. Le ressort au-dessus s’étire quand la tige monte.",
    "Puis la dernière dent quitte la tige. La partie lisse du bord est trop petite pour toucher les dents de la tige, donc rien ne la retient. Le ressort la tire tout droit vers le bas jusqu’à sa butée. Elle attend là que la première dent revienne et tombe dans le même creux qu’avant.",
    "Plus l’engrenage a de dents, plus la tige monte haut et plus son repos est court. Essaie 3 dents, puis 7, et regarde jusqu’où monte la tige."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Le ressort de Brown pousse la tige vers le bas ; ici il pend du guide du haut et tire, ce qui demande les mêmes quelques pièces. La plaque à l’arrière, les guides, la butée sous la tige, les tailles et le nombre de dents ont été inventés. Le choix de 3 ou 5 dents a été ajouté pour comparer.",
  values: { "lifting": "monte", "falling": "tombe", "resting": "au repos" },
  text: "Un mouvement rectiligne alternatif est donné à la tige à crémaillère, B, par la révolution continue de l’engrenage droit mutilé, A, le ressort spiral, C, ramenant la tige à sa position initiale sur les dents de l’engrenage A quittant la crémaillère."
});
