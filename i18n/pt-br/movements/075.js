M507.tr(75, {
  title: "Lingueta numa barra oscilante",
  lede: "Uma haste sobe e desce, e uma roda dentada gira aos poucos. Uma barra no eixo da roda balança para lá e para cá, e um dedo na ponta dela empurra os dentes. A roda só gira para um lado.",
  alt: "Uma roda grande com muitos dentes inclinados. Uma barra gira no centro dela, com um braço comprido para cima, à esquerda, e um braço curto para baixo, à direita. Uma haste em pé pende do braço curto. Um dedo na ponta do braço comprido descansa nos dentes, e um segundo dedo, num pino fixo, descansa nos dentes no alto, à direita.",
  parts: {
    rod: { name: "Haste e disco da manivela", note: "Uma manivela pequena embaixo move a haste para cima e para baixo. A haste puxa e empurra o braço curto da barra." },
    wheel: { name: "Roda de catraca", note: "Uma roda com dentes inclinados, chamada catraca. Observe o dente vermelho para vê-la avançar." },
    pawl: { name: "Lingueta", note: "Um dedo na ponta da barra, chamado lingueta. Ela empurra um dente na ida e desliza sobre os dentes na volta." },
    bar: { name: "Braço oscilante", note: "Gira solto no eixo da roda. A haste o balança para lá e para cá." },
    click: { name: "Lingueta de trava", note: "Um segundo dedo num pino fixo, chamado lingueta de trava. Ele deixa a roda girar para a frente e a impede de voltar." }
  },
  controls: { stroke: { label: "Curso da haste", options: { short: "Curto", mid: "Médio", long: "Longo" } } },
  speed: { label: "Velocidade da manivela", unit: " rpm" },
  readouts: { strokes: "Cursos", teeth: "Roda" },
  how: [
    "A manivela embaixo move a haste para cima e para baixo. A haste balança a barra no eixo da roda. O braço comprido da barra balança para lá e para cá sobre o alto da roda.",
    "Quando o braço balança para a frente, a lingueta na ponta dele empurra um dente e a roda gira junto. Quando o braço balança para trás, a lingueta desliza pelos dentes inclinados e cai num vão novo. A lingueta de trava no pino fixo impede a roda de ser arrastada para trás.",
    "A roda só se move na ida, então ela gira aos poucos. Experimente Curto. A lingueta nunca passa do dente seguinte, então a roda para depois de um empurrão. Depois experimente Médio e Longo, e conte os dentes de cada curso."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown mostra a haste cortada embaixo da roda, então foi acrescentada uma manivela pequena para movê-la. A placa, a base, os pinos, os tamanhos e o número de dentes foram inventados. A lingueta e a lingueta de trava são desenhadas como dedos retos, em vez dos curvos de Brown.",
  values: { " tooth": " dente", " teeth": " dentes" },
  text: "O movimento retilíneo alternado da haste C transmite um movimento circular intermitente à roda A, por meio da lingueta B, na ponta da barra oscilante D."
});
