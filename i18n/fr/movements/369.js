M507.tr(369, {
  title: "Pendule cycloïdal",
  lede: "Un pendule dont le cordon s’enroule contre deux joues courbes pendant qu’il oscille. Les joues courbent la trajectoire de la masse du pendule en une courbe appelée cycloïde. Alors chaque oscillation dure exactement le même temps, grande ou petite, ce dont une horloge a besoin.",
  alt: "Une barre avec deux joues courbes qui pendent dessous, une de chaque côté d’un cordon. Une masse violette au bout du cordon oscille le long d’une courbe en pointillé, et le cordon s’appuie contre une joue à chaque bout de l’oscillation. Un pendule clair sur un cordon droit oscille devant, pour comparer.",
  parts: {
    cheeks: { name: "Joues", note: "Deux plaques courbes fixées sous la barre. Leurs bords sont taillés en cycloïde, la courbe que trace un point de la jante d’une roue qui roule." },
    cord: { name: "Cordon", note: "Il pend de la barre entre les joues. Quand la masse s’écarte, le cordon s’appuie contre une joue, donc la partie qui oscille devient plus courte." },
    bob: { name: "Masse du pendule", note: "Le poids. Elle suit la courbe en pointillé, qui est aussi une cycloïde. Regarde-la mettre le même temps à chaque oscillation." },
    ghost: { name: "Pendule simple", note: "Un pendule ordinaire de même longueur sur un cordon droit, qui oscille depuis une cheville devant. Il est là pour comparer." }
  },
  controls: { amp: { label: "Taille de l’oscillation", options: { small: "Petite", mid: "Moyenne", large: "Grande" } } },
  readouts: { cyc: "Oscillation cycloïdale", circ: "Oscillation simple" },
  how: [
    "La masse du pendule oscille d’un côté à l’autre. Près des bouts de l’oscillation, le cordon s’appuie contre l’une des joues courbes. Seule la partie sous la joue peut osciller, donc la masse monte plus raide qu’avec un cordon simple.",
    "Sur un pendule simple, une grande oscillation dure un peu plus longtemps qu’une petite. Les joues corrigent cela. Elles font suivre à la masse une cycloïde, et sur cette courbe la pente tire en arrière toujours en proportion de la distance au milieu. Une large oscillation va donc plus vite exactement comme il faut, et chaque oscillation dure le même temps.",
    "Les deux indications mesurent une oscillation complète, aller et retour. Essaie Petite, puis Grande. Le temps de la cycloïde reste le même. Le pendule simple devient plus lent et prend du retard sur la masse du pendule."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. La cheville et le pendule simple clair devant ont été ajoutés pour comparer. La barre est montrée seule, sans le mur ni le boîtier d’horloge auquel elle serait fixée. La durée d’une oscillation est inventée. L’air et le frottement sont ignorés, donc les oscillations ne s’éteignent jamais.",
  values: { "timing": "mesure" },
  text: "Surfaces cycloïdales, obligeant le pendule à se mouvoir selon une courbe cycloïdale, ce qui rend les oscillations isochrones, c’est-à-dire de durée égale."
});
