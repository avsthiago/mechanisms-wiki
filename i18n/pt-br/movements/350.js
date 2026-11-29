M507.tr(350, {
  title: "Movimento de translação por alavanca",
  lede: "Uma alavanca comprida com uma ranhura em cada ponta balança em torno de um pino que anda sobre uma barra. Uma ranhura segura um pino que fica parado. A outra segura um pino que se move de um lado para o outro. A alavanca então desliza a barra de lá para cá nas guias.",
  alt: "Uma alavanca inclinada com uma ranhura em cada ponta, deitada sobre uma barra horizontal e chata. A ranhura de cima segura um pino preso à parede. A ranhura de baixo segura um pino numa pequena corrediça que anda num trilho. O meio da alavanca é preso por um pino a uma coluna sobre a barra, que desliza em duas guias.",
  parts: {
    slide: { name: "Pino móvel", note: "Um pino numa pequena corrediça que corre num trilho. É a peça que é empurrada de um lado para o outro." },
    lever: { name: "Alavanca", note: "Tem uma ranhura em cada ponta e é presa à barra no meio. Ela se inclina para um lado, depois para o outro." },
    bar: { name: "Barra", note: "A barra chata que desliza em duas guias. Observe como ela anda de lá para cá." },
    pin: { name: "Pino fixo", note: "Não se mexe. Fica na ranhura de cima, e a alavanca desliza ao longo dele quando se inclina." }
  },
  controls: { reach: { label: "Quanto o pino móvel anda", presets: { 20: "Pouco", 45: "Médio", 55: "Muito" } } },
  readouts: { d: "Pino móvel", b: "Barra", t: "Inclinação da alavanca" },
  values: { " deg": " graus" },
  how: [
    "Observe a alavanca. A ranhura de cima desliza sobre o pino fixo, então a alavanca só pode se inclinar em torno desse pino. O pino móvel na ranhura de baixo empurra a parte de baixo da alavanca para a esquerda e para a direita, e a alavanca se inclina junto.",
    "O meio da alavanca é preso a uma coluna sobre a barra. Quando a alavanca se inclina, esse pino é levado para o lado e leva a barra junto. A barra está mais perto do pino fixo do que o pino móvel, então anda muito menos do que ele.",
    "Experimente as três posições do controle. Um alcance maior faz a alavanca se inclinar mais e a barra andar mais, mas a barra sempre anda menos que o pino móvel."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown não mostra nada que mova o pino de baixo, então foi acrescentada uma corrediça num trilho que anda de lá para cá sozinha. A parede, o trilho, as guias, a coluna na barra e todos os tamanhos foram inventados. A coluna é cortada mais curta que no desenho para passar livre do pino fixo.",
  text: "Movimento de translação, ou de lá para cá. Estando parado o pino da ranhura de cima, e sendo o da ranhura de baixo levado a se mover na direção da linha pontilhada horizontal, a alavanca, por sua ligação com a barra, dará a esta um movimento de translação nas suas guias, a, a."
});
