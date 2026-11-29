M507.tr(285, {
  title: "Contraponto de torno",
  lede: "Esta é a cabeça móvel de um torno. Gire o volante e um parafuso gira dentro dela. O parafuso empurra o eixo, com a ponta em forma de centro, para dentro ou para fora. O centro segura a ponta da peça que está sendo torneada.",
  alt: "O contraponto de um torno, cortado ao meio. Um volante à direita gira um parafuso comprido. O parafuso corre dentro de um eixo oco, com um centro pontudo na ponta esquerda.",
  parts: {
    wheel: { name: "Volante", note: "Você o gira pelo cabo. Ele está preso ao parafuso, então o parafuso gira junto." },
    screw: { name: "Parafuso", note: "Um parafuso comprido que gira no lugar e não desliza. A rosca dele puxa a porca dentro do eixo." },
    spindle: { name: "Eixo", note: "Um tubo oco com uma porca na ponta de dentro. Ele não gira, então a porca o faz deslizar ao longo do parafuso." },
    centre: { name: "Ponta do centro", note: "O cone na ponta do eixo. Ele segura a peça. Observe-o sair e entrar." }
  },
  controls: { dir: { label: "Girar o volante para", options: { out: "Avançar", in: "Recuar" } } },
  speed: { label: "Velocidade do volante", unit: " rpm" },
  closed: "Carcaça",
  readouts: { t: "Voltas dadas", s: "Centro para fora" },
  how: [
    "O volante está preso a um parafuso. O parafuso pode girar, mas não pode deslizar. O eixo é um tubo oco com uma porca na ponta de dentro, e a porca agarra a rosca do parafuso.",
    "O eixo é preso de modo que não possa girar. Então, quando o parafuso gira, a porca precisa deslizar ao longo dele, e o eixo inteiro desliza também. Uma volta do volante move o eixo só um pequeno trecho, sempre igual. Por isso dá para ajustar o centro com muita exatidão.",
    "Escolha avançar e observe a ponta vermelha do centro sair. Depois escolha recuar. O eixo para em cada ponta do percurso, então o volante também para. Escolha Fechado para ver o contraponto como ele parece por fora."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. A metade da frente da peça fundida foi cortada para você ver dentro, como na figura. A braçadeira em cima e o parafuso da braçadeira embaixo estão desenhados, mas não se movem. A bancada, o jeito de impedir que o eixo gire, os raios do volante e todos os tamanhos foram inventados.",
  values: { " turns": " voltas" },
  text: "A cabeça móvel de um torno de tornear. Girando o volante para a direita, o movimento é comunicado ao parafuso, produzindo um movimento retilíneo do eixo, em cuja ponta está fixado o centro."
});
