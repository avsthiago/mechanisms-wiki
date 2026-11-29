M507.tr(355, {
  title: "Giroscópio",
  lede: "Um disco pesado gira dentro de um anel. Um lado do anel se apoia no alto de uma coluna, e nada segura o outro lado. Enquanto o disco gira rápido, o anel não cai. Em vez disso, ele anda devagar em volta da coluna.",
  alt: "Uma coluna em pé sobre um pé redondo. Um anel na horizontal se apoia, por um pino dobrado, no alto da coluna e se estende para um lado. Dentro do anel, um disco pesado fica de pé, de lado, num fuso que atravessa o anel.",
  parts: {
    ring: { name: "Anel e pino", note: "Segura as duas pontas do fuso. O pino dobrado dele se apoia na ponta da coluna e pode se inclinar ou girar para qualquer lado." },
    disc: { name: "Disco", note: "Uma roda pesada que gira no fuso. Observe a listra vermelha para ver se ele está girando. Ele é desenhado girando muito mais devagar do que gira de verdade." },
    post: { name: "Coluna", note: "Fica parada. Só a ponta dela toca o pino, então ela segura o anel de um lado só e em nenhum outro lugar." }
  },
  speed: false,
  controls: { spin: { label: "Disco", options: { fast: "Rápido", slow: "Devagar", stop: "Parado" } } },
  readouts: { d: "Disco", p: "Em volta da coluna", t: "Queda" },
  how: [
    "Olhe o anel. Ele é segurado só de um lado, onde o pino dele se apoia na coluna. Você esperaria que o outro lado caísse. Enquanto o disco gira rápido, ele fica na horizontal e anda devagar em volta da coluna.",
    "O peso ainda puxa o anel para baixo. Mas um disco que gira não tomba para o lado em que é empurrado. Ele vira de lado em relação ao empurrão. Então a força do peso leva o anel em volta da coluna e não para baixo. Um disco rápido só precisa de um desvio lento para se manter no alto.",
    "Experimente Devagar. O disco tem menos giro, então o anel balança, cai um pouco e precisa andar mais depressa em volta da coluna. Depois experimente Parado. Agora nada o segura no alto, e ele cai e fica pendurado junto à coluna."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. A coluna é desenhada mais alta que a de Brown, para o anel ter espaço para pender, e o bloco embaixo do pé foi acrescentado pelo mesmo motivo. Os tamanhos e as duas velocidades foram inventados. Cada vez que você escolhe uma velocidade, o anel é solto de novo na horizontal. O movimento é calculado só a partir do peso e do giro do disco. O peso do anel foi deixado de fora. Um pouco de atrito no pino faz o balanço morrer. O disco nunca diminui a velocidade aqui, embora um de verdade diminuísse. O disco é desenhado girando 60 vezes mais devagar do que gira de verdade.",
  text: "O giroscópio ou rotascópio, um instrumento que ilustra a tendência dos corpos em rotação de preservar o plano de rotação. O fuso do disco metálico, C, é ajustado para girar com facilidade em mancais no anel, A. Se o disco é posto em rápida rotação sobre o seu eixo, e o pino, F, de um lado do anel, A, é colocado no mancal no topo da coluna, G, o disco e o anel parecem indiferentes à gravidade e, em vez de cair, começam a girar em torno do eixo vertical."
});
