M507.tr(326, {
  title: "Guide à glissière pour tige de piston",
  lede: "Un bloc glisse de haut en bas dans une haute fente taillée dans le bâti de la machine. Il porte la tige de piston, donc la tige ne peut aller que tout droit. Une bielle venant de la manivelle pousse le bloc, et le volant d’inertie fait tourner le tout en douceur.",
  alt: "Un haut bâti de machine, qui s’effile, avec une fente au milieu. Un bloc glisse dans la fente. Une bielle relie le bloc à une manivelle au sommet du bâti, et un grand volant d’inertie se dresse derrière.",
  parts: {
    crank: { name: "Volant d’inertie et manivelle", note: "Une lourde roue sur un arbre, avec un court bras et un bouton au bout de devant. Le poids de la roue fait tourner la manivelle régulièrement." },
    rod: { name: "Bielle", note: "Elle relie le bouton de manivelle à la glissière. Elle penche d’un côté, puis de l’autre, quand la manivelle tourne." },
    slide: { name: "Glissière", note: "Un bloc qui épouse la fente du bâti. La fente l’empêche de pencher, donc il ne peut aller que de haut en bas." },
    wrist: { name: "Axe de glissière", note: "Il tient la bielle à la glissière. Regarde-le monter et descendre tout droit pendant que le bouton de manivelle tourne en rond." },
    piston: { name: "Tige de piston et piston", note: "Elle descend de la glissière à travers la base jusque dans le cylindre. Elle est poussée et tirée par la vapeur." }
  },
  controls: { r: { label: "Rayon de la manivelle", presets: { "14": "Court", "24": "Moyen", "34": "Long" } } },
  closed: "Cylindre",
  readouts: { p: "Glissière", t: "La bielle penche", s: "Course" },
  how: [
    "Le bouton de manivelle tourne en rond. La bielle le relie à la glissière, et la glissière ne peut aller que de haut en bas. Le bouton qui tourne pousse et tire donc la glissière en ligne droite.",
    "La bielle n’est jamais tout à fait droite. Elle penche d’un côté, puis de l’autre. Une bielle penchée pousse la glissière contre le côté de la fente. La paroi de la fente est rabotée bien plane et bien juste, donc elle encaisse cette poussée et la tige de piston n’est pas tordue.",
    "La glissière va le plus vite quand la manivelle est à l’horizontale et s’arrête un instant en haut et en bas. Essaie un rayon court, puis un long. Regarde jusqu’où va la glissière et de combien la bielle penche. Choisis Fermé pour voir le cylindre tel qu’il apparaît de l’extérieur."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown ne montre que le bâti, la fente, la glissière, la manivelle et le volant d’inertie. Le cylindre, son couvercle, la base, le palier, le bras de manivelle, la bielle et toutes les dimensions sont inventés. Le cylindre est dessiné transparent pour que le piston se voie.",
  text: "Un moyen simple de guider la tige de piston d’une machine, ou d’obtenir pour elle un mouvement parallèle. La glissière A se déplace dans la fente verticale du bâti, qui est rabotée jusqu’à une surface bien juste, et elle y est guidée."
});
