M507.tr(300, {
  title: "Échappement à deux roues",
  lede: "Deux roues dentées sont placées côte à côte sur un même arbre, et un poids cherche à les faire tourner. Un demi-disque sur l’arbre oscillant d’un balancier se met en travers de leur chemin. Il laisse passer une dent à la fois, d’abord d’une roue, puis de l’autre.",
  alt: "Une grande roue vue de face, avec de longues dents en crochet sur tout son pourtour, et une seconde roue identique juste derrière, dont les dents se voient dans les creux. Sous les roues, un fin arbre va de gauche à droite. Au milieu de l’arbre, sous les dents les plus basses, se trouve une petite plaque verticale, qui est un demi-disque vu par la tranche. Un balancier en forme d’anneau avec un ressort spiral est placé au bout droit de l’arbre.",
  parts: {
    front: { name: "Roue de devant", note: "Une des deux roues d’échappement. Un poids, non montré, cherche toujours à les faire tourner toutes les deux. Chaque dent se termine par un petit pied. Regarde la dent rouge." },
    back: { name: "Roue de derrière", note: "La seconde roue d’échappement, fixée sur le même arbre. Ses dents sont à mi-chemin entre les dents de la roue de devant." },
    pallet: { name: "Demi-disque", note: "Un demi-disque fixé sur l’arbre du balancier, entre les deux roues. Ses faces plates arrêtent les dents. Son bord droit du haut est taillé en pente, et les dents glissent dessus. On l’appelle la palette." },
    balance: { name: "Balancier", note: "Un anneau avec des poids sur un long arbre. Il oscille d’avant en arrière et fait basculer le demi-disque avec lui." },
    spring: { name: "Ressort spiral", note: "Un fin ressort enroulé. Il ramène toujours le balancier vers le milieu, donc la roue continue d’osciller." }
  },
  controls: { ib: { label: "Poids sur le balancier", presets: { "0.5": "Légers", "1": "Moyens", "2": "Lourds" } } },
  readouts: { beat: "Battements", swing: "Oscillation" },
  how: [
    "Les dents les plus basses des deux roues vont de droite à gauche, juste au-dessus de l’arbre du balancier. Le demi-disque se tient en travers de leur chemin. Quand le balancier est tourné dans un sens, le coin avant du demi-disque est en haut et le coin arrière est en bas. Une dent de la roue de devant heurte la face plate du disque et s’arrête. Elle appuie dans le sens de l’arbre, donc elle ne peut pas faire tourner le balancier.",
    "Le balancier revient et le coin avant s’abaisse. Quand le bord du haut passe sous la dent, la dent continue par-dessus. Le bord est incliné, donc la dent le pousse plus bas en glissant dessus. Cette poussée entretient l’oscillation du balancier. Une fois la dent passée, les deux roues sautent en avant jusqu’à ce qu’une dent de la roue de derrière heurte la face plate, où le coin arrière est maintenant en haut. À l’oscillation suivante, la même chose se passe sur la roue de derrière.",
    "Le balancier et son ressort donnent le rythme. Des poids lourds rendent le balancier lent à tourner, donc les battements sont plus espacés. Essaie Légers, puis Lourds, et compte les battements."
  ],
  note: "Ce modèle est reconstruit d’après les deux dessins de Brown et sa description. Brown montre les roues, l’arbre et le demi-disque. Le balancier, le ressort spiral et son piton, les piliers, le socle, la pente sur le demi-disque et toutes les dimensions sont inventés. Le poids qui fait tourner les roues est omis. Le frottement entre une dent au repos et le disque est omis, et le frottement qui garde l’oscillation régulière est une simple estimation.",
  values: { " a min": " par minute" },
  text: "Un échappement d’horloge ou de montre ; le 300 est une élévation de face, et le 301 une élévation de côté. La palette est actionnée tour à tour par les dents de l’une et de l’autre de deux roues d’échappement."
});
