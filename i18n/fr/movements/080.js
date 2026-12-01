M507.tr(80, {
  title: "Cliquets à crochet qui font monter une crémaillère",
  lede: "Un levier balance de va-et-vient, et une barre dentée monte par petits pas. Deux crochets pendent du levier et se relaient pour soulever la barre. Un balancement devient une poussée droite, dans un seul sens.",
  alt: "Une barre dressée avec des dents de scie sur ses deux bords et une longue fente en son milieu. Derrière elle, un levier horizontal avec une boule à chaque bout balance sur une cheville qui passe dans la fente. Deux barres à crochet pendent du levier et se croisent devant la barre, chacune s’accrochant aux dents du bord éloigné.",
  parts: {
    lever: { name: "Levier oscillant", note: "Il balance sur une cheville fixe. Les lourdes boules à ses bouts le font osciller régulièrement." },
    bar: { name: "Crémaillère", note: "Une barre avec des dents sur sa longueur, appelée crémaillère. Elle a des dents sur les deux bords et une fente au milieu. La cheville du levier passe dans la fente, donc la barre peut glisser vers le haut devant elle." },
    pawl: { name: "Cliquets à crochet", note: "Chaque crochet, appelé cliquet, pend à un bout du levier et traverse jusqu’aux dents du bord éloigné. Il devient rouge pendant qu’il soulève la barre." }
  },
  controls: { swing: { label: "Débattement du levier", presets: { "4": "Minime", "9": "Petit", "16": "Large" } } },
  speed: { label: "Vitesse de balancement", unit: " par min" },
  readouts: { in: "Levier", out: "Crémaillère" },
  how: [
    "Chaque dent de la barre a un dessous plat et un dessus incliné. Un crochet pend à chaque bout du levier. Les deux crochets se croisent et saisissent les dents du bord éloigné de la barre.",
    "Quand le bout droit du levier monte, son crochet soulève la barre par la dent qu’il tient. En même temps, le bout gauche descend. Son crochet glisse le long des dents inclinées et tombe sous une dent plus basse. Puis le levier rebascule, et les crochets échangent leurs rôles. La barre monte donc à chaque balancement et ne glisse jamais en arrière.",
    "Regarde quel crochet devient rouge. Quand les dents sont épuisées, les crochets sont soulevés et la barre retombe pour recommencer. Essaie Minime. Les crochets n’atteignent pas la dent suivante, donc la barre s’arrête. Puis essaie Large et compare."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. La plaque, la fixation de la cheville, les guides au pied de la barre, les tailles et le nombre de dents ont été inventés. Les guides tiennent la barre doucement, donc elle reste en place entre les levées. Soulever les crochets et laisser retomber la barre à la fin a été ajouté pour que le modèle tourne sans s’arrêter.",
  text: "Le mouvement rectiligne est communiqué à la barre à fente, A, par la vibration du levier, C, au moyen des deux cliquets à crochet, qui tombent alternativement dans les dents de la crémaillère à fente, A."
});
