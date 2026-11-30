M507.tr(70, {
  title: "Taquet et chevilles avec jante de verrouillage",
  lede: "Une roue qui tourne tout le temps fait avancer une seconde roue d’un petit pas à chaque tour. Entre les pas, une jante de la roue menante verrouille la seconde roue, donc elle ne peut pas dériver. Les compteurs utilisent des pas comme ceux-ci.",
  alt: "Deux disques sur une plaque dressée. Le disque de droite se trouve devant celui de gauche et le recouvre en partie. Le disque de droite est transparent et montre une jante en relief et un court bras sur sa face arrière. Le disque de gauche a une couronne de courtes chevilles, et l’une d’elles est appuyée contre l’extérieur de la jante.",
  parts: {
    drive: { name: "Roue menante", note: "Elle tourne tout le temps. Elle est montrée transparente pour que tu voies la jante et le bras sur sa face arrière." },
    studs: { name: "Roue à chevilles", note: "Un disque avec de courtes chevilles qui dépassent de sa face. Il avance d’une cheville à la fois. Regarde la cheville rouge." },
    tappet: { name: "Bras taquet", note: "Fixé à l’arrière de la roue menante. Une fois par tour, il attrape une cheville et la pousse. Un bras comme celui-ci s’appelle un taquet." },
    rim: { name: "Jante", note: "Un anneau en relief à l’arrière de la roue menante. Une cheville appuyée sur son extérieur ne peut pas bouger, donc la roue à chevilles est verrouillée. Une ouverture dans la jante laisse passer une cheville." }
  },
  controls: { n: { label: "Chevilles sur la roue" } },
  readouts: { t: "Menante", s: "Roue à chevilles" },
  how: [
    "La roue menante tourne tout le temps. Une fois par tour, le bras de son dos balaie la roue à chevilles. Il attrape une cheville et la pousse vers le bas. Cela fait avancer la roue à chevilles d’exactement une cheville.",
    "Le reste du temps, une cheville est appuyée contre l’extérieur de la jante. La roue à chevilles ne peut pas tourner, car cette cheville devrait entrer dans la jante. L’ouverture de la jante est juste devant le bras. La roue à chevilles n’est donc libre que pendant que le bras pousse. La cheville entre par l’ouverture et ressort par la même ouverture.",
    "Ainsi la roue à chevilles a besoin d’autant de tours de la menante qu’elle a de chevilles pour faire un tour complet. Essaie 8 chevilles, puis 12, et regarde la jante devenir plus grande ou plus petite pour s’adapter."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown ne donne pas de tailles, donc les tailles des roues, de la jante, de l’ouverture et du bras, et la plaque dressée qui les tient ont été inventées. La roue menante est ici transparente, car Brown dessine la jante en pointillé. Le choix de 8 ou 12 chevilles a été ajouté pour montrer ce que cela change.",
  values: { " turn": " tour", " turns": " tours", " stud": " cheville", " studs": " chevilles" },
  text: "La roue menante, C, a une jante, montrée en pointillé, dont l’extérieur sert d’appui et d’arrêt aux chevilles de l’autre roue, A, quand le taquet, B, n’est pas en contact avec les chevilles. Une ouverture dans cette jante permet à une cheville d’entrer et à une autre de sortir. Le taquet est en face du milieu de cette ouverture."
});
