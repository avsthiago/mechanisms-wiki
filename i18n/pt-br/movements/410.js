M507.tr(410, {
  title: "Graminho de bissecção",
  lede: "Dois blocos ficam encostados nos dois lados de uma tábua, um de cada lado. Uma ponta afiada entre eles fica sempre exatamente no meio. Deslize o graminho ao longo da tábua e a ponta risca uma linha pelo meio.",
  alt: "Uma tábua de madeira deitada, com uma barra comprida atravessada sobre ela. Um bloco fica encostado em cada lado da tábua e a barra passa pelos dois. Dois braços chatos e curtos vão dos blocos até uma ponta afiada sobre a tábua, entre eles.",
  parts: {
    bar: { name: "Barra transversal", note: "Uma barra quadrada e comprida atravessada sobre a tábua. O bloco da esquerda é preso a ela. O bloco da direita desliza ao longo dela." },
    cheek: { name: "Dois blocos", note: "Eles se apertam contra os dois lados da tábua. O da direita tem um parafuso em cima para travá-lo no lugar." },
    arms: { name: "Dois braços curtos", note: "Os dois têm o mesmo comprimento. Cada um gira num pino de um bloco, e os dois se encontram no ponto de marcar." },
    point: { name: "Ponta de marcar", note: "Uma ponta afiada onde os braços se encontram. Observe-a. Ela fica no meio entre os blocos e risca a linha vermelha." }
  },
  controls: { board: { label: "Tábua", options: { wide: "Larga", narrow: "Estreita", taper: "Afunilada" } } },
  speed: { label: "Velocidade", unit: " ciclos por min" },
  readouts: { w: "Largura da tábua", l: "Folga da esquerda", r: "Folga da direita" },
  how: [
    "Observe os dois braços curtos. Eles têm o mesmo comprimento e cada um gira num pino de um dos blocos. Eles se encontram na ponta afiada.",
    "Dois braços iguais unidos num ponto sempre formam um triângulo com dois lados iguais. Então a ponta tem de ficar no meio entre os dois pinos. Não importa o quanto os blocos estejam afastados. Se o bloco da direita desliza para fora, os braços se abrem e a ponta anda para continuar no meio.",
    "Experimente a tábua larga, depois a estreita. A ponta fica no meio nas duas vezes. Depois experimente a tábua afunilada. O bloco desliza para dentro quando a tábua se estreita, e a linha desenhada fica inclinada."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. A tábua é chata e comprida, com pontas retas em vez de rasgadas. Os blocos são cortados onde os braços entram neles, e os braços são barras lisas. Na tábua afunilada, o bloco da direita pode girar para que a face dele fique rente à borda inclinada, como Brown diz. Os tamanhos foram inventados.",
  text: "Graminho de bissecção. De duas faces paralelas na barra transversal, uma é fixa e a outra ajustável, presa por um parafuso de orelhas. Em cada face está centrada uma de duas barras curtas de igual comprimento, unidas por um pivô, que tem uma ponta afiada para marcar. Essa ponta fica sempre numa posição central entre as faces, qualquer que seja a distância entre elas, de modo que qualquer sólido de lados paralelos ao qual as faces estejam ajustadas pode ser dividido ao meio de ponta a ponta, puxando o graminho ao longo dele. Sólidos de lados não paralelos podem ser divididos da mesma forma, deixando uma das faces solta, mas mantendo-a em contato com o sólido."
});
