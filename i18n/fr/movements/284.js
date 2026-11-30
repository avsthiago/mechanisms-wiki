M507.tr(284, {
  title: "Avance du chariot d’une scie",
  lede: "Ce mécanisme fait avancer le chariot d’une scie mécanique petit à petit, pour que le tronc posé dessus avance vers la lame. Une manivelle qui tourne fait osciller un levier. Un cliquet fixé au levier tire une roue dentée d’une ou deux dents à chaque oscillation.",
  alt: "Un long chariot, avec une barre dentée sous son bord avant, repose sur un bâti. Devant, une grande roue à dents de scie et à quatre rayons tourne, avec un petit engrenage derrière elle qui engrène avec la barre dentée. Une manivelle en bas à droite entraîne une longue bielle jusqu’à un levier en L articulé en haut à gauche. Un cliquet courbe pend du bras vertical du levier et s’accroche au côté droit de la roue. Un court cliquet d’arrêt, à gauche, repose sur les dents.",
  parts: {
    crank: { name: "Manivelle et bielle", note: "La manivelle tourne régulièrement. Sa bielle tire le bras horizontal du levier vers le bas, puis le repousse vers le haut." },
    lever: { name: "Levier coudé", note: "Un levier en L articulé à son coin, appelé levier coudé. Son bras horizontal monte et descend, donc son bras vertical oscille vers la gauche et la droite. Une vis dans le bras vertical règle l’endroit où pend le cliquet." },
    catch: { name: "Cliquet", note: "Un crochet courbe, appelé cliquet, qui pend du levier coudé. Sa pointe tombe dans les dents et entraîne la roue, puis glisse en arrière sur elles. Regarde-le travailler." },
    wheel: { name: "Roue à rochet et engrenage", note: "Une roue à dents de scie, appelée rochet. Un petit engrenage sur le même arbre, derrière elle, tourne avec elle." },
    click: { name: "Cliquet d’arrêt", note: "Une courte butée, appelée cliquet d’arrêt, qui repose sur les dents. Elle laisse la roue avancer et l’empêche de reculer pendant que le cliquet revient." },
    bed: { name: "Chariot et crémaillère", note: "Le chariot glisse le long du bâti. La barre dentée sous son bord, appelée crémaillère, est entraînée par le petit engrenage, donc le chariot avance doucement vers la gauche." }
  },
  controls: { h: { label: "Cheville du cliquet sous l’articulation", presets: { "52": "Courte", "75": "Comme dessiné", "103": "Longue" } } },
  readouts: { feed: "Dernière traction", bed: "Chariot avancé" },
  speed: { label: "Vitesse de la manivelle", unit: " tr/min" },
  how: [
    "La manivelle tourne et sa bielle tire vers le bas le bras horizontal du levier coudé, puis le repousse vers le haut. Donc le bras vertical oscille vers la gauche et la droite. Le cliquet pend de ce bras. Quand le bras va vers la gauche, le cliquet est tiré vers le haut et sa pointe entraîne une dent de la roue avec lui.",
    "Quand le bras revient, la pointe glisse vers le bas sur le dos incliné des dents et tombe derrière une nouvelle dent. Le cliquet d’arrêt, à gauche, empêche la roue de reculer avec lui. Le petit engrenage sur l’arbre de la roue fait rouler la crémaillère, donc le chariot avance un peu à chaque tour de manivelle.",
    "La vis règle la distance sous l’articulation où pend le cliquet. Plus bas, le bras oscille plus loin, donc le cliquet entraîne plus de dents à chaque fois. Essaie le réglage court et regarde le cliquet aller et venir sans faire bouger la roue. Puis essaie le long."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Le bâti, les glissières sur lesquelles coulisse le chariot, les chevilles fixes et le nombre de dents sont inventés. La vis de Brown est lue comme une vis qui monte et descend la cheville du cliquet dans une fente du bras vertical. Ce qui fait tourner la manivelle est omis. Quand le chariot arrive au bout de sa course, le modèle le remet au début.",
  values: { " tooth": " dent", " teeth": " dents" },
  text: "Représente un appareil d’avance pour le chariot d’une scie mécanique. Par la révolution de la manivelle, dans la partie basse de la figure, un mouvement alternatif est communiqué au bras horizontal du levier coudé dont le point d’appui est en a, près du coin supérieur gauche de la figure. Par ce moyen, le mouvement est communiqué au cliquet fixé au bras vertical du levier, et ce cliquet communique le mouvement à la roue à rochet, sur l’arbre de laquelle se trouve un pignon denté, engrenant avec la crémaillère fixée au côté du chariot. L’avance est variée par une vis dans le levier coudé."
});
