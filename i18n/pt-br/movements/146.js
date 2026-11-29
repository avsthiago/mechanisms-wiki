M507.tr(146, {
  title: "Pino de manivela numa forquilha com ranhura",
  lede: "Um disco gira com velocidade constante e um pino nas costas dele corre numa ranhura aberta numa forquilha logo atrás. A forquilha só pode deslizar para cima e para baixo, então sobe e desce uma vez a cada volta. Se a ranhura tiver o formato certo, a forquilha anda numa velocidade igual quase todo o caminho, para cima e para baixo.",
  alt: "Um disco redondo com um pino vermelho perto da borda de cima e um cubo no meio. Atrás dele há uma forquilha em forma de ferradura de cabeça para baixo, mais larga que o disco. Uma haste sobe do alto da forquilha e outra desce por baixo do disco.",
  parts: {
    disc: { name: "Disco da manivela", note: "Um disco num eixo que sai para a frente, na sua direção. Ele gira em velocidade constante e leva o pino em volta." },
    pin: { name: "Pino da manivela", note: "O pino vermelho atravessa o disco e sai atrás, dentro da ranhura. Observe-o correr pela ranhura." },
    yoke: { name: "Forquilha com ranhura", note: "Uma placa em forma de ferradura de cabeça para baixo, com uma ranhura aberta na face atrás do disco. O pino empurra os lados da ranhura." },
    rod: { name: "Haste da forquilha", note: "Presa à forquilha em cima e embaixo. Ela desliza numa guia em cima e por um furo na base, então a forquilha só pode ir reto para cima e para baixo." }
  },
  controls: { g: { label: "Ranhura", options: { straight: "Reta", shaped: "Moldada" } } },
  readouts: { v: "Velocidade da forquilha", y: "Altura da forquilha" },
  how: [
    "O disco gira em velocidade constante e o pino vermelho anda em círculo. Atrás do disco, o pino fica numa ranhura da forquilha. A forquilha só pode deslizar para cima e para baixo, então o pino a leva para cima e para baixo junto com ele.",
    "Com uma ranhura reta, o pino desliza de um lado para o outro dentro dela. A forquilha é mais rápida quando o pino passa pela altura do meio do disco. Ela vai parando até ficar parada em cima e embaixo. A ranhura moldada é um laço fechado, quase reto em cima e embaixo e arredondado em cada ponta. O pino corre pela parte de cima do laço num sentido e volta pela parte de baixo. A curva iguala a velocidade, então a forquilha só freia perto das pontas do curso. Mas o curso fica mais curto.",
    "Observe o número da velocidade enquanto o disco gira. Experimente Reta, depois Moldada, e compare quanto tempo a velocidade fica igual."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown desenha a ranhura pontilhada, escondida atrás do disco, e não dá o formato exato. Aqui o laço foi calculado para a forquilha andar em velocidade igual, a não ser perto das pontas do curso. A ilha da forquilha dentro do laço fica presa pelo fundo da ranhura. A forquilha fica bem atrás do meio do disco, então o eixo não pode passar para trás através dela. Aqui ele sai pela frente do disco, para um mancal num braço. Esse braço, o poste dele, a guia de cima, a placa de trás e a base foram inventados, assim como todas as medidas.",
  text: "A rotação contínua do disco produz um movimento retilíneo alternado da barra da forquilha, por meio do pino ou pino de manivela do disco trabalhando na ranhura da forquilha. A ranhura pode ter uma forma tal que se obtenha um movimento retilíneo alternado uniforme."
});
