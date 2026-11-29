M507.tr(179, {
  title: "Inversão de marcha para uma máquina simples",
  lede: "O eixo de uma máquina move a válvula para lá e para cá por uma haste com a ponta entalhada. Levante a haste, deslize a válvula com uma alavanca de mão e baixe a haste de novo. A máquina agora anda no outro sentido.",
  alt: "Um eixo com um disco redondo, fora do centro, dentro de um anel. Uma haste comprida sai do anel para a esquerda e termina num entalhe que se apoia num pino de uma haste de válvula deslizante. Uma alavanca de mão em pé, à esquerda, está ligada à haste da válvula por um elo curto.",
  parts: {
    disc: { name: "Eixo e disco", note: "Um disco redondo colocado fora do centro, chamado excêntrico. Ele é solto no eixo. Um pequeno batente no eixo o empurra, e o disco pode escorregar meia volta quando o eixo muda de sentido." },
    rod: { name: "Haste do excêntrico", note: "Ligada ao anel em volta do disco. A ponta de longe tem um entalhe e uma dobradiça, então essa ponta pode ser levantada para fora do pino." },
    valve: { name: "Haste da válvula", note: "Desliza para lá e para cá e move a válvula da máquina. Observe o pino vermelho. O entalhe cai sobre ele." },
    lever: { name: "Alavanca em pé", note: "Gira num pino embaixo. Um elo curto a liga à haste da válvula. Mover a alavanca desliza a haste da válvula." }
  },
  controls: { r: { label: "Haste do excêntrico", options: { down: "Baixa", up: "Levantada" } } },
  readouts: { d: "Eixo", v: "Válvula", r: "Haste" },
  how: [
    "O eixo gira o disco, e o anel em volta do disco empurra a haste comprida para lá e para cá. O entalhe na ponta da haste fica sobre o pino vermelho, então a haste da válvula se move junto. A válvula deixa o vapor entrar na máquina.",
    "Para inverter a máquina, levante a haste. O entalhe sai do pino e a haste da válvula fica livre. A alavanca de mão agora a desliza para o outro lado. O eixo gira no outro sentido, e o disco solto escorrega meia volta nele.",
    "Aperte Levantada e observe a alavanca balançar e o eixo mudar de sentido. Depois aperte Baixa. O entalhe espera até passar sobre o pino, e então cai nele. Experimente de novo para voltar."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. O eixo, a base, o mancal, a guia e a dobradiça na haste foram inventados. O batente que empurra o disco solto também. As medidas são chutes, e o disco é mostrado com um curso pequeno. No desenho, a alavanca fica parada enquanto a máquina anda, mas aqui ela balança um pouco com a haste da válvula.",
  values: { "Down": "Baixa", "Up": "Levantada", "Waiting": "Esperando", "Rising": "Subindo", "Dropping": "Descendo" },
  text: "Inversão de marcha para uma máquina simples. Levantando-se a haste do excêntrico, o fuso da válvula é solto. A máquina pode então ser invertida manobrando-se a alavanca em pé, depois do que a haste do excêntrico é baixada de novo. O excêntrico, neste caso, é solto no eixo e movido por uma saliência do eixo que age sobre uma saliência quase semicircular no lado do excêntrico, o que permite ao excêntrico girar meia volta no eixo quando se invertem as válvulas."
});
