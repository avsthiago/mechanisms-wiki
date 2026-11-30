M507.tr(308, {
  title: "Échappement libre pour pendule",
  lede: "Ici, le pendule oscille presque librement. Un levier retient la roue d’échappement immobile. Une fois à chaque oscillation vers la gauche, un petit doigt du pendule, appelé cliquet, déclenche le levier, et une dent donne une seule poussée au pendule.",
  alt: "Une petite roue à cinq dents courbes, tenue sur une patte fixe. Un large cadre de pendule pend autour d’elle, avec une barre plate en travers sous la roue. Sur la barre, il y a un petit bloc, juste sous la roue, et un petit doigt articulé plus bas. Un long levier pend à une cheville au-dessus et à droite de la roue. Son bras court atteint le haut de la roue et sa longue queue descend jusqu’au doigt.",
  parts: {
    wheel: { name: "Roue d’échappement", note: "Un poids, qu’on ne voit pas, essaie sans cesse de la faire tourner dans le sens des aiguilles d’une montre. Ses dents sont des lames courbes. Regarde la dent rouge avancer d’une place tous les deux battements." },
    lever: { name: "Levier d’arrêt", note: "Il bascule sur une cheville fixe. L’arrêt de son bras court tombe devant une dent, en haut de la roue, et la retient. Sa longue queue pend jusqu’au cliquet." },
    pallet: { name: "Palette", note: "Un bloc sur le pendule, juste sous la roue. C’est la seule pièce que la roue pousse. Regarde une dent heurter son extrémité de droite." },
    click: { name: "Cliquet", note: "Un petit doigt articulé sur le pendule. Vers la gauche, il est rigide et pousse la queue du levier. Vers la droite, il bascule et glisse sous la queue." },
    pend: { name: "Pendule", note: "Un large cadre qui pend à une cheville et porte la palette et le cliquet, avec une lourde lentille en dessous. Sa longueur règle la vitesse à laquelle il oscille." }
  },
  controls: { len: { label: "Longueur du pendule", presets: { "340": "Court", "375": "Moyen", "410": "Long" } } },
  readouts: { beat: "Battements", swing: "Oscillation" },
  how: [
    "La roue essaie de tourner dans le sens des aiguilles d’une montre, mais l’arrêt du levier est devant la dent du haut et la retient. Le pendule oscille en dessous, et la plupart du temps il ne touche rien.",
    "Quand le pendule oscille vers la gauche, le cliquet rencontre la queue du levier et la pousse de côté. L’arrêt se lève et la roue est libre. Une dent du bas de la roue heurte l’extrémité de droite de la palette et pousse le pendule vers la gauche, dans le sens où il va déjà. Ensuite, le cliquet glisse hors de dessous la queue, le levier retombe, et l’arrêt retient la dent suivante.",
    "Au retour vers la droite, le cliquet ne fait que basculer et passer sous la queue. Rien n’est libéré, donc le pendule reçoit une poussée tous les deux battements. Sa longueur donne le rythme. Essaie Court, puis Long, et compte les battements."
  ],
  note: "Ce modèle est reconstruit d’après le dessin et la description de Brown. Le haut du pendule, la lentille, la plaque du fond, la cheville sur laquelle repose le levier et les dimensions sont inventés. La forme exacte du bras court du levier et de son arrêt est une estimation, car le dessin est difficile à lire à cet endroit. Des deux petites chevilles à côté du cliquet dans le dessin, seule celle sur laquelle il repose est montrée. Le cliquet est supposé si léger que le porter ne coûte rien au pendule. Le poids qui fait tourner la roue est omis et sa traction est supposée régulière. Les pièces glissent l’une sur l’autre sans frotter, et seuls le pendule et la roue sont un peu ralentis.",
  values: { " a min": " par min" },
  text: "Un échappement libre pour pendule, qui laisse le pendule P libre, ou détaché de la roue d’échappement, sauf au moment de recevoir l’impulsion et de débloquer la roue. Il n’y a qu’une seule palette, I, qui ne reçoit l’impulsion que pendant les vibrations du pendule vers la gauche. Le levier Q bloque la roue d’échappement jusqu’un peu avant le moment de donner l’impulsion, où il est débloqué par le cliquet C attaché au pendule. Quand le pendule revient vers la droite, le cliquet, qui oscille sur un pivot, sera repoussé de côté par le levier."
});
