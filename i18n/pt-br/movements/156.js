M507.tr(156, {
  title: "Pino da manivela na ranhura de uma alavanca angular",
  lede: "Um disco redondo gira com velocidade constante. Um pino no disco desliza numa ranhura comprida de uma alavanca dobrada num canto, chamada alavanca angular. A alavanca balança para lá e para cá e move uma haste para cima e para baixo. Assim, um giro vira um empurra e puxa em linha reta que não é uniforme.",
  alt: "Um disco grande com um pino vermelho perto da borda. O pino fica numa ranhura comprida de uma alavanca angular que gira num pivô abaixo do disco. O braço curto da alavanca aponta para a direita. Um elo o liga a uma haste que desliza para cima e para baixo entre dois trilhos.",
  parts: {
    disc: { name: "Disco", note: "Um disco redondo que gira com velocidade constante. É a única peça que é movida de fora." },
    pin: { name: "Pino da manivela", note: "O pino vermelho no disco. Observe como ele desliza pela ranhura enquanto o disco gira." },
    lever: { name: "Alavanca angular", note: "Uma alavanca dobrada num canto, com um braço comprido com ranhura e um braço curto. Ela gira num pivô fixo no canto." },
    link: { name: "Elo", note: "Uma barra curta que liga a ponta do braço curto à haste." },
    rod: { name: "Haste", note: "Desliza para cima e para baixo entre dois trilhos. Ela anda depressa em algumas partes da volta e devagar em outras." }
  },
  controls: { r: { label: "Distância do pino ao centro", presets: { 30: "Perto", 61: "Meio", 75: "Longe" } } },
  readouts: { x: "Haste", v: "Velocidade", d: "Pino ao pivô" },
  how: [
    "O disco gira sem parar. O pino vermelho desliza para cima e para baixo na ranhura. O pino empurra o braço com ranhura para um lado e depois para o outro, então a alavanca balança em torno do pivô. O braço curto move a haste para cima e para baixo pelo elo.",
    "O pino fica perto do pivô numa ponta da ranhura e longe dele na outra. Quando ele está longe, um pequeno giro do disco move o braço só um pouco, então a haste é lenta. Quando ele está perto, o mesmo giro move o braço muito, então a haste é rápida. O disco nunca muda de velocidade. A haste muda.",
    "Mova o pino para mais perto do centro e a alavanca balança menos. Experimente Perto, depois Longe, e observe a velocidade."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. O pivô, a placa de trás, a base, o elo e os trilhos da haste foram inventados. Brown desenha a haste ligada direto à ponta do braço curto. Aqui um elo curto foi acrescentado, porque a ponta do braço anda numa curva e a haste só pode andar em linha reta. As distâncias do pino foram acrescentadas para comparação.",
  values: {},
  text: "Movimento circular em movimento retilíneo alternado variável, pelo pino do punho ou da manivela do disco giratório, trabalhando na ranhura da alavanca angular ou alavanca em cotovelo."
});
