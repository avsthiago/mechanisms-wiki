M507.tr(263, {
  title: "Cône excentrique et galet, vue de côté",
  lede: "Une vis porte un cône, fixé de façon décentrée, et avance lentement dans un écrou. Un petit galet pressé sur le cône est entraîné par lui. Sa vitesse monte et descend à chaque tour, et baisse peu à peu quand le cône avance sous lui.",
  alt: "Vu de côté : un cône couché sur le flanc, gros bout à gauche, sur une longue vis. La vis va vers la droite à travers un écrou sur un socle. Un petit galet, sur une fourche à ressort, repose sur le cône près de son gros bout.",
  parts: {
    screw: { name: "Arbre de la vis", note: "Il tourne à vitesse constante. Son filet passe dans un écrou fixe, donc chaque tour le fait aussi avancer un peu." },
    cone: { name: "Cône", note: "Fixé sur la vis, mais décentré, donc il oscille en tournant. La ligne sombre est le chemin que le galet a déjà parcouru sur lui." },
    roller: { name: "Galet", note: "Appuyé sur le cône et entraîné par lui. Regarde la bande sombre sur sa face pour le voir accélérer et ralentir." },
    holder: { name: "Support du galet et ressort", note: "Une fourche qui porte l’axe du galet. Sa tige coulisse de haut en bas dans un guide, et le ressort la presse vers le bas." },
    nut: { name: "Écrou", note: "Il reste immobile. La vis passe à travers lui en tournant, ce qui fait avancer l’arbre et le cône." }
  },
  controls: { e: { label: "Cône décentré de", presets: { 0: "Centré", 9: "Comme sur le dessin", 14: "Plus" } } },
  readouts: { roll: "Galet", h: "Hauteur", mv: "Cône avancé de" },
  viewLabels: { "3d": "Côté", front: "Bout", side: "3D" },
  how: [
    "De côté, tu vois la vis, le cône et l’écrou alignés. La vis tourne à vitesse constante. Son filet passe dans l’écrou, qui reste immobile, donc la vis et le cône avancent un peu vers la gauche à chaque tour.",
    "Le galet reste au même endroit au-dessus du cône. Donc, quand le cône va vers la gauche, le galet touche à chaque tour une partie plus mince. Une partie plus mince va moins vite, donc le galet tourne plus lentement. Son chemin sur le cône est une spirale, montrée par la ligne sombre, avec le même pas que le filet de la vis.",
    "Le cône est aussi fixé de façon décentrée, donc il oscille. À chaque tour, le galet monte et descend, et sa vitesse monte et descend. Regarde l’affichage Galet changer pendant chaque tour tout en baissant peu à peu. Essaie Centré pour arrêter l’oscillation, puis Plus pour l’agrandir."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. La fourche, la tige, le ressort, ainsi que le montant et le bras qui les tiennent, ont été inventés ; Brown dit seulement qu’un ressort ou un poids presse le galet vers le bas. Brown dit que le galet change aussi de direction. Avec le cône à peine décentré, comme il le dessine, le galet ne tourne jamais en arrière ; ce qui va et vient, c’est le galet lui-même, qui monte et descend, chaque descente étant plus longue que chaque montée. Quand le galet approche du petit bout, le modèle recommence la course.",
  values: {},
  text: "La première de ces figures est une vue de bout, et la seconde une vue de côté, d’un agencement de mécanisme destiné à obtenir une série de changements de vitesse et de direction. D est une vis sur laquelle est placé de façon excentrique le cône B, et C est un galet de friction qui est pressé contre le cône par un ressort ou un poids. Le mouvement de rotation continu, à vitesse uniforme, de la vis D, qui porte le cône excentrique, donne une série de changements de vitesse et de direction au galet C. On comprendra qu’à chaque révolution du cône le galet s’appuierait contre une partie différente du cône, et qu’il décrirait sur lui une spirale du même pas que la vis D. Le galet C recevrait un mouvement alternatif, le mouvement dans un sens étant plus court que dans l’autre."
});
