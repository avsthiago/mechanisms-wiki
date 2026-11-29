M507.tr(225, {
  title: "Roda de catraca e lingueta oscilante",
  lede: "Uma coluna alta balança para lá e para cá sobre um pino no pé. Uma barra comprida pende do alto dela e se apoia numa roda dentada. Cada vez que a coluna volta, a barra puxa a roda um pouco, então o balanço vira um giro num só sentido.",
  alt: "Uma roda dentada com dentes inclinados à esquerda. À direita, uma coluna em pé se apoia num pino dentro de um pequeno bloco no chão. Uma barra comprida, um pouco curva, está presa por dobradiça no alto da coluna e vai para a esquerda por cima da roda. A ponta dela fica num vão entre dois dentes, no alto da roda.",
  parts: {
    wheel: { name: "Roda de catraca", note: "Uma roda com dentes inclinados, chamada de catraca. Ela é puxada um passo de cada vez. Observe a marca vermelha na face dela." },
    post: { name: "Coluna oscilante", note: "Um braço em pé que gira num pino no pé. Balança para lá e para cá e leva a barra no alto." },
    pawl: { name: "Lingueta", note: "A barra comprida presa por dobradiça no alto da coluna, chamada de lingueta. A ponta dela engancha num dente e o puxa. Observe a ponta." }
  },
  controls: { swing: { label: "Balanço da coluna", unit: "°", presets: { 3: "Pequeno", 8: "Médio", 13: "Grande" } } },
  speed: { label: "Balanços", unit: " por min" },
  readouts: { post: "Coluna", wheel: "Roda", teeth: "Avanço" },
  how: [
    "A coluna gira num pino no pé e balança para lá e para cá. A barra comprida, chamada de lingueta, está presa por dobradiça no alto dela. O próprio peso mantém a ponta dela sobre os dentes da roda.",
    "Quando a coluna balança na direção da roda, a ponta sobe pela rampa comprida de um dente. Ela passa por cima e cai no vão seguinte. Quando a coluna volta, a ponta engancha no lado íngreme desse dente e puxa a roda junto. Então a roda só gira para um lado, em passos.",
    "Experimente Pequeno. A ponta sobe pela rampa e volta para o mesmo vão, e a roda não se move. Depois experimente Médio e Grande, e conte quantos dentes a roda avança a cada balanço."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown não mostra o que faz a coluna balançar, então aqui ela balança sozinha. O suporte atrás da roda, o chão, os tamanhos e o número de dentes foram inventados. Uma roda de verdade precisaria de uma segunda lingueta ou de um pouco de atrito no eixo para não voltar. Aqui ela simplesmente fica onde a lingueta a deixa.",
  values: { " tooth": " dente", " teeth": " dentes" },
  text: "Movimento circular intermitente da roda de catraca a partir do movimento vibratório do braço que leva uma lingueta."
});
