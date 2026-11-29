M507.tr(225, {
  title: "Roda de catraca e lingueta oscilante",
  lede: "Um braço num suporte alto balança para cima e para baixo. Um pequeno dedo na ponta dele, chamado de lingueta, empurra uma roda dentada um pouco a cada balanço para baixo. Assim um vaivém vira um giro que só vai para um lado, em passos.",
  alt: "Uma roda dentada com dentes inclinados à esquerda. À direita, um suporte em pé leva um braço comprido preso por dobradiça no alto. O braço vai para a esquerda e um pequeno dedo na ponta dele fica num vão entre dois dentes, no alto da roda.",
  parts: {
    wheel: { name: "Roda de catraca", note: "Uma roda com dentes inclinados. É empurrada um passo de cada vez. Observe a marca vermelha na face dela." },
    arm: { name: "Braço oscilante", note: "Preso por dobradiça no alto do suporte. Balança para cima e para baixo e leva a lingueta na ponta." },
    pawl: { name: "Lingueta", note: "Um dedo preso por dobradiça na ponta do braço. Fica sobre os dentes. Ao descer, empurra um dente. Ao subir, passa por cima dos dentes. Observe." },
    post: { name: "Suporte", note: "A coluna fixa que segura o braço no alto." }
  },
  controls: { swing: { label: "Balanço do braço", unit: "°", presets: { 10: "Mínimo", 30: "Médio", 50: "Largo" } } },
  speed: { label: "Balanços", unit: " por min" },
  readouts: { arm: "Braço", wheel: "Roda", teeth: "Avanço" },
  how: [
    "O braço desce, depois sobe, de novo e de novo. Um pequeno dedo chamado de lingueta está preso por dobradiça na ponta dele. Ele fica no vão entre dois dentes da roda.",
    "Ao descer, a lingueta empurra o lado íngreme de um dente e leva a roda junto. Ao subir, ela encontra o lado inclinado do próximo dente. Ela se levanta, desliza por cima e cai no vão seguinte. A roda fica onde está. Então a roda só gira para um lado.",
    "Experimente o balanço Mínimo. A lingueta sobe e desce no mesmo vão e a roda não se move. Depois experimente Largo. Agora a lingueta passa por dois dentes a cada balanço e a roda avança dois dentes a cada vez."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. No desenho, a lingueta é a ponta com formato do próprio braço. Aqui ela é um dedo separado, preso por dobradiça ao braço, para poder subir por cima dos dentes. O próprio peso dela a mantém para baixo. A base, a placa atrás da roda, os tamanhos e o número de dentes foram inventados. Um pouco de atrito no eixo da roda impede que ela escorregue para trás.",
  values: { " tooth": " dente", " teeth": " dentes" },
  text: "Movimento circular intermitente da roda de catraca a partir do movimento vibratório do braço que leva uma lingueta."
});
