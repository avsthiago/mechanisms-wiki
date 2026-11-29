M507.tr(3, {
  title: "Correia fazendo curva com polias-guia",
  lede: "Uma correia leva o giro de um eixo para outro que aponta para outro lado, em ângulo reto. Duas polias-guia pequenas levam a correia pela curva. Cada uma carrega uma metade da correia.",
  alt: "Uma polia grande com raios no alto à direita, duas polias-guia pequenas lado a lado no alto à esquerda, e uma polia embaixo cujo eixo vai da esquerda para a direita. Uma correia plana vai da polia grande, passa pelas polias-guia e desce até a polia de baixo.",
  parts: {
    drive: { name: "Polia motora", note: "A polia grande, no alto à direita. O eixo dela aponta direto para você. Ela puxa a correia." },
    driven: { name: "Polia movida", note: "A polia de baixo. O eixo dela vai da esquerda para a direita, em ângulo reto com o eixo de cima. Gire o modelo para ver o raio escuro dela." },
    guide: { name: "Polias-guia", note: "Duas polias pequenas lado a lado, num mesmo pino fixo. Cada uma leva uma metade da correia pela curva. Elas giram para lados opostos." },
    belt: { name: "Correia", note: "Uma tira de couro fechada em volta. Na descida até a polia de baixo, cada metade dá um quarto de volta. Observe a marca vermelha dar a volta." }
  },
  controls: { dir: { label: "Girar a polia de cima", options: { "1": "Para a frente", "-1": "Para trás" } } },
  readouts: { in: "Polia de cima", out: "Polia de baixo", gd: "Polias-guia" },
  how: [
    "A polia de cima puxa a correia. Uma metade vai para a esquerda sobre a polia-guia da frente e cai reta para baixo. Ela passa por baixo da polia de baixo, sobe até a polia-guia de trás e volta para a polia de cima.",
    "Na descida, cada metade da correia dá um quarto de volta. Assim ela fica plana sobre a polia de baixo, cujo eixo aponta para outro lado. As duas metades andam em sentidos opostos, então as polias-guia giram para lados opostos. É por isso que são duas.",
    "Experimente para a frente, depois para trás. A correia funciona igualmente bem nos dois sentidos. Uma correia torcida direto de um eixo para o outro, sem polias-guia, sai das polias quando gira para trás."
  ],
  note: "Este modelo foi refeito a partir do desenho e da descrição de Brown. Os tamanhos, a distância entre os eixos e a armação foram inventados. Brown não diz qual polia move; aqui é a grande. As duas polias-guia dividem um mesmo pino, então a correia chega à polia de cima com uma leve inclinação. Num sistema de verdade, elas seriam um pouco inclinadas para a correia chegar reta.",
  text: "Um método de transmitir o movimento de um eixo a outro em ângulo reto, por meio de polias-guia. São duas dessas polias, lado a lado, uma para cada ramo da correia."
});
