M507.tr(8, {
  title: "Polias escalonadas",
  lede: "Duas polias em degraus são ligadas por uma só correia. Passar a correia para outro par de degraus muda a velocidade do eixo de baixo. Um torno usa isso para girar devagar em trabalhos grandes e duros, e rápido nos pequenos.",
  alt: "Duas polias em degraus em eixos na horizontal, uma sobre a outra, cada uma com uma pilha de três degraus. As pilhas ficam voltadas para lados opostos. Uma correia plana liga um par de degraus iguais.",
  parts: {
    drive: { name: "Polia de cima", note: "Três degraus num eixo, girado por um motor em velocidade constante. Ela puxa a correia. Observe a faixa escura dela." },
    driven: { name: "Polia de baixo", note: "Três degraus voltados para o outro lado, no eixo que move o torno. A velocidade dela depende dos degraus em que a correia está." },
    belt: { name: "Correia", note: "Uma tira de couro fechada em volta. Ela serve em todos os pares de degraus sem precisar ficar mais comprida nem mais curta. Observe a marca vermelha dar a volta." }
  },
  controls: { step: { label: "Correia em", options: { "2": "Lenta", "1": "Média", "0": "Rápida" } } },
  readouts: { in: "Cima", out: "Baixo" },
  how: [
    "A polia de cima gira em velocidade constante e puxa a correia. A correia gira a polia de baixo. Cada polia é uma pilha de três degraus. As pilhas ficam voltadas para lados opostos, então um degrau grande sempre fica diante de um pequeno.",
    "A correia anda a mesma distância nas duas polias. Por isso um degrau pequeno precisa dar mais voltas que um grande. Na Rápida, a correia vai de um degrau grande em cima para um pequeno embaixo, e a polia de baixo gira mais rápido. Na Lenta é o contrário.",
    "Uma só correia precisa servir em todos os pares de degraus. Grande mais pequeno não basta: quando os dois degraus são muito diferentes, a correia precisa de um pouco mais. Por isso os degraus pequenos são feitos um pouco menores. Experimente Lenta, Média e Rápida. A mesma correia serve em todos os pares sem ficar frouxa."
  ],
  note: "Este modelo foi refeito a partir do desenho e da descrição de Brown. Os tamanhos, o número de degraus e a armação foram inventados. Brown não diz qual polia move; aqui é a de cima. Os degraus de baixo foram calculados a partir do comprimento exato de uma correia aberta, para a mesma correia servir nos três pares. Numa oficina de verdade, a correia é mudada à mão com a máquina parada. Aqui ela desliza enquanto gira, para você poder acompanhar.",
  text: "Polias escalonadas usadas em tornos e outras ferramentas mecânicas, para variar a velocidade conforme o trabalho a ser feito."
});
