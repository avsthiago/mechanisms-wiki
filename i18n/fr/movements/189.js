M507.tr(189, {
  title: "Décrocher la barre d’excentrique, quatrième forme",
  lede: "Une barre que la machine pousse d’avant en arrière a une bosse en crochet, appelée gab, posée sur une cheville. La cheville est sur un bras qui fait osciller un arbre. Un levier et une biellette suspendue soulèvent le bout de la barre, si bien que le gab quitte la cheville et que l’arbre s’arrête.",
  alt: "Une longue barre horizontale, avec une bosse près de son bout droit, est posée sur une cheville ronde. Au-dessus de la bosse, un gros arbre rond a un bras qui descend derrière la barre jusqu’à la cheville. À droite, une courte biellette pend d’un levier coudé à haute poignée verticale, jusqu’à un œil à la queue de la barre.",
  parts: {
    rod: { name: "Barre d’excentrique", note: "La longue barre que la machine pousse d’avant en arrière. Elle est accrochée sous la bosse, appelée gab, et repose sur la cheville. Son autre bout peut basculer vers le haut ou le bas." },
    arm: { name: "Arbre oscillant et bras", note: "Le bras est suspendu à l’arbre oscillant, derrière la barre. Quand la cheville bouge, le bras se balance et fait tourner l’arbre. La bande pâle au bout de l’arbre montre la rotation." },
    pin: { name: "Cheville", note: "La cheville au bout du bras. Regarde-la. Elle ne bouge que tant que le gab est posé dessus." },
    handle: { name: "Levier et biellette", note: "Un levier plié à angle droit, appelé levier coudé, avec une haute poignée verticale. Une biellette pend de son petit bras jusqu’à la queue de la barre. Tirer la poignée soulève la queue." }
  },
  controls: { h: { label: "Gab", options: { on: "Accroché", off: "Soulevé" } } },
  readouts: { a: "Arbre oscillant", r: "Gab" },
  how: [
    "La barre glisse d’avant en arrière. Le gab, sous sa bosse, est posé sur la cheville rouge, donc la cheville va et vient aussi. La cheville balance le bras, et le bras fait osciller l’arbre au-dessus.",
    "Tire la haute poignée vers la gauche. Le levier coudé tourne, sa biellette soulève la queue de la barre, et le gab monte hors de la cheville. La barre continue de glisser, mais la cheville, le bras et l’arbre restent immobiles.",
    "Appuie sur Soulevé et regarde la cheville s’arrêter. Puis appuie sur Accroché. Le gab roule sur le dessus de la cheville jusqu’à ce que son encoche arrive, puis il tombe dessus."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Le support, le palier derrière l’arbre et le goujon sur lequel tourne le levier coudé sont inventés. Le dessin ne montre pas quel œil du levier coudé est fixe ; ici c’est celui au pied de la poignée. L’excentrique de la machine est hors du dessin, donc le bout gauche de la barre glisse simplement d’avant en arrière.",
  values: { "Hooked on": "Accroché", "Riding on the pin": "Posé sur la cheville", "Lifted off": "Soulevé", "Lifting": "Se soulève", "Lowering": "Descend" },
  text: "Autre modification de la figure 186."
});
