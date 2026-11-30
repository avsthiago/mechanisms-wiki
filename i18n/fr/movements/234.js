M507.tr(234, {
  title: "Échappement à roue de rencontre",
  lede: "Une roue de rencontre à dents en dents de scie est tirée par un poids. Deux petites palettes sur une tige oscillante ne la laissent avancer que d’une dent à la fois. C’est le plus ancien type d’échappement d’horloge.",
  alt: "Une roue à plat sur un arbre droit, avec des dents en dents de scie dressées autour de son bord comme une couronne. Une tige horizontale passe juste au-dessus, avec deux palettes plates qui pendent dans les dents de part et d’autre de la roue. Une barre avec un poids à chaque bout est placée en travers d’un bout de la tige et la fait osciller.",
  parts: {
    wheel: { name: "Roue de rencontre", note: "Ses dents se dressent autour du bord comme les pointes d’une couronne. Un poids, qui n’est pas montré, essaie sans cesse de la faire tourner. Regarde la dent rouge avancer un cran à la fois." },
    verge: { name: "Tige et palettes", note: "La tige s’appelle le foliot ou verge. Ses deux palettes, qui forment un angle entre elles, retiennent les dents de part et d’autre de la roue." },
    bar: { name: "Barre oscillante", note: "Une barre avec un poids près de chaque bout, fixée en travers de la tige. Elle rend la tige lente et régulière à osciller, comme le balancier d’une montre." }
  },
  controls: { r: { label: "Poids sur la barre, distance à la tige", presets: { 30: "Près", 60: "Milieu", 90: "Loin" } } },
  readouts: { beat: "Battements", swing: "Oscillation" },
  how: [
    "Le poids tire la roue de rencontre. Une dent d’un côté de la roue appuie sur une palette et la repousse. Cela fait tourner la tige, donc la palette de l’autre côté descend dans les dents de ce côté.",
    "La première palette oscille assez loin pour que sa dent passe le bout. La roue saute en avant, mais une dent de l’autre côté tombe aussitôt sur la seconde palette. Les dents de côtés opposés vont en sens contraires, donc cette dent repousse la tige dans l’autre sens. La roue recule même un peu pendant que la tige ralentit. Chaque poussée et chaque échappée est un battement, et la roue avance d’une dent pour deux battements.",
    "La barre à poids fixe la vitesse à laquelle la tige peut osciller. Des poids loin la rendent lente à démarrer et à s’arrêter, donc les battements sont plus lents et la roue tourne plus lentement. Essaie Près, puis Loin, et compte les battements."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown ne montre que la roue et la tige avec ses palettes. La barre oscillante avec ses poids, les montants, le socle et les dimensions ont été inventés, et le poids qui fait tourner la roue est omis. Le frottement qui garde l’oscillation régulière est une simple supposition.",
  values: { " a min": " par min" },
  text: "Représente un échappement à roue de rencontre. Quand on fait osciller l’axe S, la roue de champ prend un mouvement rotatif intermittent."
});
