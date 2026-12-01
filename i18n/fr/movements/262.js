M507.tr(262, {
  title: "Cône excentrique et galet, vue de bout",
  lede: "Un cône est fixé de façon décentrée sur une vis, et un petit galet est pressé contre lui. Quand la vis tourne, le galet accélère et ralentit à chaque tour. La vis avance aussi peu à peu, donc le galet descend le long du cône et tourne de plus en plus lentement.",
  alt: "Vu de bout : une grande face ronde de cône avec un moyeu rond plus petit, plus bas, par où passe la vis. Un petit galet est posé sur le cône, tenu par une fourche au bout d’une tige à ressort fixée à un bras. Derrière, l’écrou sur son socle.",
  parts: {
    screw: { name: "Arbre de la vis", note: "Il tourne à vitesse constante. Son filet passe dans un écrou fixe, donc chaque tour le fait aussi avancer un peu." },
    cone: { name: "Cône", note: "Fixé sur la vis, mais décentré, donc il oscille en tournant. La ligne sombre est le chemin que le galet a déjà parcouru sur lui." },
    roller: { name: "Galet", note: "Appuyé sur le cône et entraîné par lui. Regarde la bande sombre sur sa face pour le voir accélérer et ralentir." },
    holder: { name: "Support du galet et ressort", note: "Une fourche qui porte l’axe du galet. Sa tige coulisse de haut en bas dans un guide, et le ressort la presse vers le bas." },
    nut: { name: "Écrou", note: "Il reste immobile. La vis passe à travers lui en tournant, ce qui fait avancer l’arbre et le cône." }
  },
  controls: { e: { label: "Cône décentré de", presets: { 0: "Centré", 9: "Comme sur le dessin", 14: "Plus" } } },
  readouts: { roll: "Galet", h: "Hauteur", mv: "Cône avancé de" },
  viewLabels: { "3d": "Bout", front: "Côté", side: "3D" },
  how: [
    "Vu de bout, le cône ressemble à un grand cercle, et la vis le traverse sous le milieu. Quand il tourne, le côté sous le galet s’écarte davantage, puis revient. Le galet monte et descend avec lui.",
    "Le galet est entraîné par la surface qu’il touche. Quand le côté éloigné du cône est sous lui, cette surface est loin de la vis et va vite, donc le galet tourne vite. Un demi-tour plus tard, le côté proche est sous lui et le galet tourne lentement. Le filet de la vis passe dans un écrou fixe, donc le cône avance aussi un peu à chaque tour. Le galet finit sur une partie plus mince et tourne plus lentement dans l’ensemble.",
    "Regarde les affichages Galet et Hauteur monter et descendre ensemble à chaque tour. Chaque descente est un peu plus grande que chaque montée, parce que le cône s’amincit sous le galet. Essaie Centré : le galet tourne à vitesse régulière, et ne ralentit que très doucement."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. La fourche, la tige, le ressort, ainsi que le montant et le bras qui les tiennent, ont été inventés ; Brown dit seulement qu’un ressort ou un poids presse le galet vers le bas. Brown dit que le galet change aussi de direction. Avec le cône à peine décentré, comme il le dessine, le galet ne tourne jamais en arrière ; ce qui va et vient, c’est le galet lui-même, qui monte et descend, chaque descente étant plus longue que chaque montée. Quand le galet approche du petit bout, le modèle recommence la course.",
  values: {},
  text: "La première de ces figures est une vue de bout, et la seconde une vue de côté, d’un agencement de mécanisme destiné à obtenir une série de changements de vitesse et de direction. D est une vis sur laquelle est placé de façon excentrique le cône B, et C est un galet de friction qui est pressé contre le cône par un ressort ou un poids. Le mouvement de rotation continu, à vitesse uniforme, de la vis D, qui porte le cône excentrique, donne une série de changements de vitesse et de direction au galet C. On comprendra qu’à chaque révolution du cône le galet s’appuierait contre une partie différente du cône, et qu’il décrirait sur lui une spirale du même pas que la vis D. Le galet C recevrait un mouvement alternatif, le mouvement dans un sens étant plus court que dans l’autre."
});
