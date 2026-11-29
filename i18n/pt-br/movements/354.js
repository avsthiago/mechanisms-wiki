M507.tr(354, {
  title: "Cruzeta com ranhura moldada",
  lede: "Uma manivela faz um pino andar em círculo. O pino corre numa ranhura em laço cortada numa cruzeta, e a cruzeta leva uma haste para cima e para baixo. A ranhura tem um formato que faz a haste andar numa velocidade constante, em vez de ficar mais lenta perto de cada ponta.",
  alt: "Um disco redondo de manivela na frente de uma cruzeta em forma de gravata-borboleta. Uma ranhura em laço na cruzeta cruza a si mesma no meio, e um pino vermelho nas costas do disco corre nela. Uma haste em pé presa à cruzeta desliza por uma guia em cima e outra embaixo.",
  parts: {
    disc: { name: "Disco da manivela", note: "Um disco preso a um eixo. O pino fica preso perto da borda, nas costas. O disco é desenhado transparente para você ver o pino." },
    pin: { name: "Pino da manivela", note: "O pino vermelho que corre na ranhura. Observe como ele percorre o laço e se cruza no meio." },
    yoke: { name: "Cruzeta", note: "Uma placa com uma ranhura na face da frente. A ranhura é um laço sem fim que cruza a si mesmo no meio, como um oito." },
    rod: { name: "Haste", note: "Presa à cruzeta, em cima e embaixo. Ela desliza por duas guias fixas, então só anda reta, para cima e para baixo." }
  },
  controls: { g: { label: "Cruzeta", options: { shaped: "Ranhura moldada", plain: "Ranhura reta" } } },
  readouts: { v: "Velocidade da haste", y: "Altura da haste" },
  how: [
    "O eixo gira, e o pino vermelho anda em círculo. O pino corre numa ranhura na cruzeta. A ranhura é um laço que se estufa para cima de um lado e para baixo do outro, e cruza a si mesmo no meio.",
    "Com uma ranhura reta, a haste copia a altura do pino. O pino sobe depressa quando está na altura do eixo, mas quase não sobe no alto e embaixo. Então a haste acelera e desacelera. A ranhura moldada empurra a haste um pouco adiante ou a segura um pouco atrás em cada ponto. Isso faz a haste subir a mesma quantidade para cada pedacinho que a manivela gira. Ela só para por um instante para voltar.",
    "Observe a velocidade da haste. Experimente a ranhura moldada, depois a ranhura reta, e compare como a velocidade muda."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown não dá o formato da ranhura, então ele foi calculado aqui: o laço é o caminho que o pino faz quando a haste anda em velocidade constante. As guias, a placa atrás delas, o mancal da frente, a base e todos os tamanhos foram inventados. O disco da manivela é desenhado transparente para o pino aparecer. A ranhura reta foi acrescentada para comparação.",
  text: "Uma modificação da manivela com cruzeta ranhurada, 93. A cruzeta contém uma ranhura sem fim em que trabalha o munhão da manivela, e que é moldada para produzir uma velocidade uniforme de movimento do munhão ou da haste de vai e vem."
});
