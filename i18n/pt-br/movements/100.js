M507.tr(100, {
  title: "Manivela de retorno rápido",
  lede: "Uma manivela redonda gira em ritmo constante, e seu pino desliza numa ranhura comprida de um braço oscilante. O braço empurra um cabeçote para baixo devagar e o puxa de volta para cima depressa. Uma plaina limadora corta no curso lento e perde o mínimo de tempo na volta.",
  alt: "Um disco de manivela embaixo à esquerda, com um pino vermelho que desliza na ranhura comprida de um braço. O braço balança num pivô à direita. Uma biela pende da ponta curta do braço e leva um cabeçote vertical. O cabeçote desliza entre dois trilhos, acima de um bloco de metal.",
  parts: {
    crank: { name: "Manivela", note: "Um disco com um braço curto. Gira em ritmo constante e é a única peça acionada." },
    pin: { name: "Pino da manivela", note: "O pino vermelho na ponta do braço da manivela. Ele desliza pela ranhura. Observe-o dar a volta e veja a velocidade do cabeçote enquanto ele está de cada lado." },
    arm: { name: "Braço com ranhura", note: "Um braço comprido com uma ranhura. Balança no seu pivô, sempre apontando para o pino. O pino desliza para cima e para baixo na ranhura enquanto anda." },
    link: { name: "Elo", note: "Uma barra que liga a ponta curta do braço ao cabeçote." },
    ram: { name: "Cabeçote", note: "Desliza para cima e para baixo entre dois trilhos. A ferramenta na sua ponta corta o bloco embaixo no curso lento." }
  },
  controls: { r: { label: "Comprimento da manivela", presets: { "30": "Curta", "55": "Média", "72": "Longa" } } },
  readouts: { x: "Cabeçote", s: "Curso", v: "Velocidade" },
  values: { "Returning": "Voltando", "Cutting": "Cortando" },
  how: [
    "A manivela gira em ritmo constante. Seu pino vermelho desliza pela ranhura e arrasta o braço de um lado para o outro. A ponta curta do braço move o cabeçote para cima e para baixo por meio do elo.",
    "O pino passa a maior parte de cada volta no lado distante da manivela, longe do pivô. Ali ele demora para balançar o braço. Este é o curso lento de corte. Só uma parte curta de cada volta é gasta no lado próximo. Ali o braço balança depressa e o cabeçote volta num salto. A manivela nunca muda de velocidade, só o braço muda.",
    "Uma manivela mais longa faz o braço balançar mais e deixa os dois cursos mais desiguais. Experimente Curta, depois Longa, e observe como a leitura da velocidade muda entre os dois cursos."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown mostra apenas a manivela, o braço com ranhura e o início de uma haste. As medidas, a placa de trás, o elo, o cabeçote, seus trilhos e o bloco de metal foram inventados. O cabeçote é desenhado na vertical para o elo empurrá-lo em linha reta. Uma plaina limadora de verdade o deixa deitado. As manivelas mais curta e mais longa foram acrescentadas para comparação.",
  text: "Movimento de manivela de retorno rápido, aplicável a plainas limadoras."
});
