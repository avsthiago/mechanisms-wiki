M507.tr(175, {
  title: "Un tour pour chaque course",
  lede: "Le piston d’une machine pousse une tige d’avant en arrière. Chaque poussée, vers l’intérieur ou l’extérieur, est une course. Ce système de barres fait tourner un arbre exactement une fois pour chaque course. Une simple manivelle ne le ferait tourner qu’une fois pour deux courses.",
  alt: "Un grand bâti avec une tour à fente à droite. Un bras de manivelle tourne en haut à gauche, et un cercle en pointillés pâle montre le chemin de sa cheville. Une tige va de la cheville jusqu’à un bloc qui glisse de haut en bas dans un guide à droite. Derrière le bâti, une grande roue dentée et une petite roue dentée avec un bras rouge relient les deux.",
  parts: {
    wheel: { name: "Grande manivelle", note: "Une grande roue dentée derrière le bâti avec un bras devant. La cheville du bras suit le cercle en pointillés. La tige la pousse. Elle fait un tour pour deux courses." },
    crank: { name: "Petite manivelle", note: "Une petite roue dentée derrière le bâti avec un bras rouge sur son dos. Elle a deux fois moins de dents, donc elle tourne deux fois plus vite. Regarde le bras rouge. Il fait un tour à chaque course." },
    rod: { name: "Bielle", note: "Une barre plate de la cheville de la grande manivelle au bloc coulissant. Elle oscille un peu pendant que la manivelle tourne." },
    block: { name: "Bloc de piston", note: "Le bloc représente le bout de la tige du piston. Il ne peut que glisser de haut en bas dans la fente de la haute tour." }
  },
  controls: {},
  readouts: { st: "Courses", cr: "Manivelle" },
  how: [
    "Le bloc monte et descend. La tige fait tourner la grande manivelle. Deux roues dentées derrière le bâti, une grande et une petite, relient la grande manivelle à la petite rouge. Regarde-les depuis la vue 3d.",
    "La grande roue a deux fois plus de dents que la petite, donc la petite manivelle fait deux tours pour chaque tour de la grande. La grande manivelle fait un tour pour deux courses. Donc la petite manivelle rouge fait un tour pour chaque course.",
    "Regarde les affichages. Chaque fois que le bloc arrive en haut ou en bas, le nombre de courses augmente de un. Le nombre de tours de la manivelle augmente en même temps."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown montre une manivelle, un cercle en pointillés, une tige et une fente. Il ne montre pas comment on obtient un tour par course. Les deux roues dentées derrière le bâti, qui doublent les tours, ont été inventées. La petite manivelle rouge, le socle, le panneau à fenêtre et toutes les dimensions aussi. La fente est taillée dans la tour comme sur le dessin. La tige est plus longue et la fente plus proche que sur le dessin, pour que la tige atteigne la cheville sur tout le tour.",
  values: { " stroke": " course", " strokes": " courses", " turns": " tours" },
  text: "Un moyen de donner un tour complet à la manivelle d’une machine pour chaque course du piston."
});
