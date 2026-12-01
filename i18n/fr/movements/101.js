M507.tr(101, {
  title: "Barre à rainure oscillante",
  lede: "Une longue barre est suspendue à un pivot en haut et oscille d’un côté à l’autre. Une cheville sur une barre horizontale droite se trouve dans une rainure de la barre oscillante. Pendant que la barre oscillante bouge, elle pousse la barre horizontale dans un va-et-vient en ligne droite.",
  alt: "Un plafond en haut avec un pivot en dessous. Une longue barre pend du pivot et s’incline. À mi-hauteur, elle a une rainure ovale. Une barre ronde horizontale traverse deux guides de gauche à droite, et une cheville sur elle se trouve dans la rainure.",
  parts: {
    arm: { name: "Barre oscillante", note: "Elle pend du pivot en haut et oscille comme un pendule. La rainure près de son bout bas tient la cheville. Sa longue queue sous la rainure est la poignée." },
    pin: { name: "Cheville", note: "Fixée à la barre horizontale, elle se trouve dans la rainure. Regarde-la. Elle est poussée sur le côté, et elle glisse de haut en bas dans la rainure pendant que la barre s’incline." },
    bar: { name: "Barre horizontale", note: "Une barre ronde tenue par deux guides. Elle ne peut glisser que vers la gauche et vers la droite. Les bandes sombres t’aident à la voir bouger." }
  },
  controls: { a: { label: "Amplitude de l’oscillation", presets: { "12": "Petite", "22": "Moyenne", "35": "Grande" } } },
  readouts: { x: "Barre", t: "Oscillation", v: "Vitesse" },
  how: [
    "Le haut de la longue barre est fixé à un pivot, donc sa partie basse oscille d’un côté à l’autre. La cheville fait partie de la barre horizontale et doit rester dans la rainure. Les guides ne laissent la barre horizontale bouger que vers la gauche et vers la droite.",
    "Quand la longue barre s’incline, la rainure pousse la cheville sur le côté. La cheville doit aussi glisser le long de la rainure, parce que la rainure s’éloigne du pivot quand elle s’incline. La barre va un peu plus vite quand la longue barre est très inclinée. Elle est la plus lente quand la longue barre pend tout droit.",
    "Essaie Petite, puis Grande. Avec une petite oscillation, la barre avance presque régulièrement. Avec une grande oscillation, la vitesse affichée change davantage entre le milieu et les bouts."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown ne montre pas ce qui fait bouger la longue barre, donc le modèle la fait osciller par sa poignée. Le plafond, la plaque au pivot, les pendants, les guides et toutes les dimensions sont inventés. La barre horizontale est dessinée ronde. Les différentes amplitudes ont été ajoutées pour comparer.",
  text: "Mouvement rectiligne d’une barre horizontale, au moyen d’une barre à rainure vibrante suspendue par le haut."
});
