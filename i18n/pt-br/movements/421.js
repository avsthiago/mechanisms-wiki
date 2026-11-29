M507.tr(421, {
  title: "Máquina de tronco",
  lede: "Uma máquina de navio que cabe num espaço baixo. Um tubo largo, chamado tronco, fica preso ao pistão e desliza para fora pelo topo do cilindro. A biela que vai até a manivela desce por dentro do tronco e é presa direto ao pistão, então não precisa de uma haste comprida.",
  alt: "Um cilindro a vapor cortado ao meio. Um pistão leva um tubo largo que sai pelo topo do cilindro. Uma biela vai de um pino no pistão, para cima por dentro do tubo, até uma manivela lá em cima.",
  parts: {
    cyl: { name: "Cilindro", note: "Cortado na frente para você ver o interior. O tronco desliza por um anel justo no topo, chamado caixa de gaxeta, que segura o vapor." },
    piston: { name: "Pistão e tronco", note: "O pistão e o tubo largo em cima dele são uma peça só. Sobem e descem juntos." },
    rod: { name: "Biela", note: "Presa ao pistão no fundo do tronco. Ela se inclina dentro do tronco enquanto a manivela gira." },
    crank: { name: "Manivela e eixo", note: "Um braço no eixo que gira lá em cima. Ele transforma o empurrão do pistão para cima e para baixo em rotação." },
    pin: { name: "Pino da manivela", note: "Onde a biela se liga à manivela. Observe-o dar voltas em círculo." }
  },
  controls: { tw: { label: "Largura do tronco", presets: { 30: "Estreito", 35: "Como no desenho", 46: "Largo" } } },
  readouts: { st: "Vapor entrando", ar: "Área de cima" },
  closed: "Cilindro",
  how: [
    "Observe o pistão. Ele sobe e desce, e o tronco desliza com ele pelo topo do cilindro. A biela dentro do tronco se inclina para um lado, depois para o outro, e gira a manivela lá em cima.",
    "O vapor empurra os dois lados do pistão, um de cada vez. Embaixo, ele empurra o pistão inteiro. Em cima, o tronco cobre o meio, então o vapor só empurra o anel em volta dele. Para equilibrar, o vapor novo e forte entra primeiro em cima. Depois ele passa para o espaço maior embaixo, onde se espalha e empurra de novo.",
    "Experimente um tronco estreito, depois um largo. Veja quanto do topo do pistão sobra para o vapor empurrar. Escolha Fechado para ver a máquina como ela é por fora."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. A metade da frente do cilindro, do pistão e do tronco foi cortada para mostrar o interior. A base, o suporte do eixo da manivela, o formato da manivela e todas as medidas foram inventados. Os canos e as válvulas de vapor ficaram de fora; os pontos azuis mostram o vapor. Pontos escuros são vapor novo empurrando, e pontos claros são vapor usado saindo.",
  values: { "Top": "Em cima", "Bottom": "Embaixo" },
  text: "Máquina de tronco usada em navios. O pistão tem preso a ele um tronco, em cuja extremidade inferior a biela é ligada diretamente ao pistão. O tronco trabalha através de uma caixa de gaxeta na tampa do cilindro. A área efetiva do lado de cima do pistão é muito reduzida pelo tronco. Para equilibrar a força dos dois lados do pistão, usa-se primeiro vapor de alta pressão do lado de cima, e depois ele é descarregado e usado por expansão na parte do cilindro que fica embaixo."
});
