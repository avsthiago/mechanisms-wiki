M507.tr(238, {
  title: "Escape de palhetas",
  lede: "Uma roda em forma de estrela é segurada por uma peça que balança com dois trincos. Cada balanço deixa a estrela girar meia ponta. Um pêndulo marca o ritmo, então a roda anda em passos regulares.",
  alt: "Uma pequena roda de estrela com seis pontas gira num pino. Abaixo e à direita, pende uma peça plana e grande em forma de gancho, presa num pino. A parte de cima plana, à esquerda, segura uma ponta da estrela, e a ponta enrolada do braço sobe pelo lado direito da estrela para segurar outra. Um pêndulo pende do pivô.",
  parts: {
    star: { name: "Roda de escape", note: "Uma roda em forma de estrela, chamada de roda de escape. Um peso, que não aparece, tenta girá-la o tempo todo. Observe a ponta vermelha para acompanhá-la." },
    anchor: { name: "Palhetas", note: "Balança no pino dela. A parte de cima plana, à esquerda, e a ponta em gancho do braço são os dois trincos, chamados de palhetas." },
    pend: { name: "Pêndulo", note: "Preso à peça das palhetas e balança com ela. O comprimento dele define a rapidez com que balança." }
  },
  controls: { len: { label: "Comprimento do pêndulo", presets: { 120: "Curto", 180: "Médio", 240: "Longo" } } },
  readouts: { beat: "Batidas", star: "Estrela" },
  how: [
    "O peso tenta girar a roda de estrela no sentido anti-horário. Uma ponta da estrela se apoia na parte de cima plana da peça das palhetas e não consegue se mover. O pêndulo balança a peça para o outro lado, a parte plana se afasta e a estrela gira.",
    "Enquanto a peça balança, o braço em gancho entra pelo lado de longe da estrela. Uma segunda ponta bate no gancho e para. Quando o pêndulo volta, o gancho sai e a parte plana sobe de novo para segurar a ponta seguinte. Cada balanço deixa a estrela avançar meia ponta. Olhando de perto, você vê a estrela ser empurrada um pouco para trás a cada vez, antes de avançar.",
    "O pêndulo decide o ritmo. Um pêndulo comprido balança mais devagar, então as batidas ficam mais espaçadas e a estrela gira mais devagar. Experimente Curto, depois Longo, e conte as batidas."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. O pêndulo, os pinos, a placa da base e o peso que move a estrela (deixado de fora) foram inventados. As pontas da estrela foram feitas mais compridas e o gancho foi trazido um pouco mais para perto, para que os dois trincos alcancem as pontas. Num relógio de verdade, cada empurrão de uma ponta também dá ao pêndulo um pequeno chute que o mantém em movimento. Aqui o pêndulo é considerado pesado, então balança por igual e os chutes foram deixados de fora.",
  values: { " a min": " por min" },
  text: "Um escape. D é a roda de escape, e C e B são as palhetas. A é o eixo das palhetas."
});
