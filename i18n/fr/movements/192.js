M507.tr(192, {
  title: "Roue à rappel excentrée",
  lede: "Un petit engrenage tourne régulièrement dans un sens, et pourtant la grande roue tourne presque un tour dans un sens, puis revient en arrière. Les dents de la roue ne sont pas centrées sur son arbre, donc sa vitesse change sans arrêt pendant tout le tour.",
  alt: "Une grande roue verticale. Sur sa face, une large bande courbe dentée sur tout son bord fait presque tout le tour du centre, sans être centrée sur l’arbre. Une rainure suit la bande, un peu à l’écart des dents. Un petit engrenage s’engrène avec la bande, en bas. Son arbre part vers l’avant à travers une traverse coulissante et deux accouplements articulés jusqu’à une manivelle sur le côté.",
  parts: {
    pinion: { name: "Pignon", note: "Le petit engrenage. Il tourne toujours dans le même sens. Un court ergot à son dos court dans la rainure, donc ses dents restent toujours dans les dents de la bande." },
    wheel: { name: "Roue à rappel", note: "La grande roue. Une large bande dentée sur tout son bord se dresse sur sa face, sans être centrée sur l’arbre. La rainure qui suit la bande guide l’ergot derrière le pignon. Regarde la dent rouge pour suivre la roue qui va dans un sens, puis revient." },
    bar: { name: "Guide", note: "Une traverse sur l’arbre du pignon. Elle glisse de haut en bas entre deux montants fixes : le pignon peut avancer et reculer, mais reste toujours d’équerre avec la roue." },
    link: { name: "Arbre oscillant", note: "Un court arbre avec un joint de cardan à chaque bout. Un joint de cardan est une articulation qui plie dans tous les sens et transmet quand même la rotation. Il s’incline vers le haut et le bas quand le pignon monte et descend." },
    crank: { name: "Manivelle", note: "La poignée qui fait tourner tout le reste. Son arbre reste en place dans son palier. Dans une vraie machine, un moteur ferait ce travail." }
  },
  readouts: { ang: "Angle de la roue", out: "Vitesse de la roue" },
  how: [
    "Tourne la manivelle : le petit engrenage, appelé pignon, tourne avec elle. Sur le dessin, il longe le bord extérieur de la bande dentée et pousse la roue. À l’autre bout, il contourne l’extrémité de la bande et revient le long du bord intérieur, donc la roue repart en arrière.",
    "La bande n’est pas centrée sur l’arbre de la roue. Là où son bord est loin de l’arbre, le pignon fait avancer la roue lentement. Là où il est près, la roue va plus vite. Sa vitesse change donc sans arrêt. L’arbre du pignon monte et descend dans le guide, et ses joints lui permettent de s’incliner pour suivre.",
    "Regarde l’indication de vitesse de la roue pendant tout un aller-retour. Un signe moins veut dire que la roue tourne dans l’autre sens. Vois où elle va le plus vite et où elle s’arrête."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. La manivelle, le guide, l’arbre articulé, le montant, la base, les tailles et le nombre de dents sont inventés. Brown dessine la rainure tout près des dents. Ici elle passe à un rayon de pignon d’elles, pour que le pignon reste engrené. Brown dit que l’arbre a un joint de cardan ; ici il en a deux, si bien que le pignon reste d’équerre avec la roue et tourne à la même vitesse que la manivelle.",
  text: "Une variété de ce qu’on appelle la « roue à rappel ». Une variété de celle-ci a été illustrée par la figure 36. Dans celle-ci, la vitesse varie dans chaque partie d’une révolution, la rainure, b, d, dans laquelle l’arbre du pignon est guidé, ainsi que la série de dents, étant excentrées par rapport à l’axe de la roue."
});
