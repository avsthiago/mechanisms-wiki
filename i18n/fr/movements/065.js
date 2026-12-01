M507.tr(65, {
  title: "Taquet et chevilles avec levier d’arrêt",
  lede: "Une roue qui tourne tout le temps fait avancer une seconde roue d’un petit pas à chaque tour. Entre les pas, la seconde roue est verrouillée, donc elle ne peut pas dériver. Les compteurs et les machines qui font avancer le travail par pas utilisent cela.",
  alt: "Deux disques côte à côte sur une plaque dressée. Le disque de gauche porte un bras qui balaie la face du disque de droite, qui a une couronne de courtes chevilles. En dessous, un levier sur une cheville a une dent pointue entre deux chevilles à un bout et s’appuie sur le bord du disque de gauche à l’autre.",
  parts: {
    drive: { name: "Disque menant", note: "Il tourne tout le temps. Une encoche taillée dans son bord laisse bouger le levier d’arrêt, mais seulement pendant que le bras pousse." },
    studs: { name: "Roue à chevilles", note: "Un disque avec de courtes chevilles qui dépassent de sa face. Il avance d’une cheville à la fois. Regarde la cheville rouge." },
    tappet: { name: "Bras taquet", note: "Fixé au disque menant, il passe au-dessus de la roue à chevilles. Une fois par tour, il attrape une cheville et la pousse. Un bras comme celui-ci s’appelle un taquet." },
    lever: { name: "Levier d’arrêt", note: "Il bascule sur une cheville fixe. Sa dent se place entre deux chevilles et verrouille la roue à chevilles. Le bord du disque menant le maintient là." }
  },
  controls: { n: { label: "Chevilles sur la roue" } },
  readouts: { t: "Menant", s: "Roue à chevilles" },
  how: [
    "Le disque menant tourne tout le temps. Une fois par tour, son bras balaie la roue à chevilles, attrape une cheville et la pousse vers le bas. Cela fait avancer la roue à chevilles d’exactement une cheville. Puis le bras s’écarte et la roue à chevilles s’arrête.",
    "Pendant que la roue à chevilles attend, la dent du levier d’arrêt se trouve entre deux chevilles. Le levier ne peut pas basculer, parce que son autre bout est appuyé contre le bord du disque menant. Juste quand le bras commence à pousser, une encoche du bord arrive au levier. Une cheville repousse la dent vers le bas et l’autre bout du levier monte dans l’encoche. Quand l’encoche avance, son côté incliné repousse ce bout vers le bas, et la dent remonte devant la cheville suivante.",
    "Ainsi la roue à chevilles a besoin d’autant de tours du disque menant qu’elle a de chevilles pour faire un tour complet. Essaie 8 chevilles, puis 12, et compte les tours pour un trajet de la cheville rouge."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown ne donne pas de tailles, donc les tailles des disques, du bras, de l’encoche et du levier, la forme de la dent et la plaque dressée qui tient le tout ont été inventées. Le choix de 8 ou 12 chevilles a été ajouté pour montrer ce que cela change.",
  values: { " turn": " tour", " turns": " tours", " stud": " cheville", " studs": " chevilles" },
  text: "Le disque ou roue de gauche, C, est la roue menante, sur laquelle est fixé le taquet, A. L’autre disque ou roue, D, a une série de chevilles équidistantes qui dépassent de sa face. Chaque rotation du taquet agissant sur l’une des chevilles de la roue D fait avancer cette dernière de la distance d’une cheville. Pour que cette distance ne soit pas dépassée, un arrêt en forme de levier est disposé sur un centre fixe. Cet arrêt agit dans une encoche taillée dans la roue C, et à l’instant où le taquet A frappe une cheville, ladite encoche se trouve en face du levier. Quand la roue D tourne, le bout situé entre les chevilles est repoussé, et l’autre extrémité entre dans l’encoche ; mais dès que le taquet quitte la cheville, le levier est de nouveau relevé devant la cheville suivante, et y est maintenu par la périphérie de C qui presse sur son autre bout."
});
