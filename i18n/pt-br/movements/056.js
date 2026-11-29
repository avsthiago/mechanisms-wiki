M507.tr(56, {
  title: "Alavanca que engata e desengata uma engrenagem de torno",
  lede: "Um torno pode girar a peça depressa ou devagar. Uma alavanca desliza uma engrenagem grande até ela engrenar com uma pequena, para um giro lento e forte. Puxe a alavanca para baixo e a engrenagem grande desliza para trás, saindo do caminho.",
  alt: "A ponta do cabeçote de um torno. Uma polia escalonada, à direita, leva uma engrenagem pequena. Uma engrenagem grande, à esquerda, engrena com ela. Na frente, uma alavanca em pé, com uma fenda curva, segura o eixo da engrenagem grande.",
  parts: {
    drive: { name: "Engrenagem pequena", note: "Está presa ao eixo da polia escalonada, então gira o tempo todo. A faixa vermelha mostra que ela está girando." },
    pulley: { name: "Polia escalonada", note: "Uma polia em degraus girada por uma correia, deixada de fora aqui. Passar a correia para outro degrau muda a velocidade." },
    driven: { name: "Engrenagem grande", note: "Gira num eixo curto seguro por um bloco deslizante. Observe a faixa vermelha: ela só é movida enquanto os dentes dela tocam a engrenagem pequena." },
    lever: { name: "Alavanca", note: "Balança num pino da armação. A fenda curva na parte de baixo segura o eixo da engrenagem grande." }
  },
  controls: { lever: { label: "Alavanca", options: { up: "Para cima, engatada", down: "Para baixo, desengatada" } } },
  readouts: { pul: "Polia", big: "Engrenagem grande" },
  how: [
    "A correia mantém a polia e a engrenagem pequena girando. Quando a alavanca está para cima, a engrenagem grande é pressionada contra a pequena. Os dentes se travam, então a engrenagem grande também gira, devagar e para o outro lado.",
    "A alavanca balança num pino. O eixo da engrenagem grande passa por uma fenda curva na alavanca e por uma fenda reta na armação. A fenda curva não é centrada no pino. Uma ponta fica mais longe do pino que a outra. Quando a alavanca desce, a fenda desliza pelo eixo e o puxa para mais perto do pino. A fenda reta só o deixa andar para trás, então a engrenagem grande se afasta da pequena.",
    "Experimente Para baixo, desengatada. Observe o eixo deslizar para trás e a engrenagem grande ir parando. Depois ponha a alavanca para cima e veja os dentes se encontrarem de novo."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. O formato exato da armação e da alavanca, o bloco deslizante, o número de dentes e os tamanhos foram inventados. O mancal de longe do eixo da polia e a correia foram deixados de fora. Engrenagens de verdade podem precisar de um empurrãozinho para deslizar de dente para vão; o modelo as alinha enquanto fecham.",
  values: {},
  text: "Usada para engatar e desengatar o movimento de velocidade nos tornos. Ao baixar a alavanca, o eixo da roda grande é puxado para trás, por causa da fenda em que desliza, que é cortada excentricamente em relação ao centro ou fulcro da alavanca,"
});
