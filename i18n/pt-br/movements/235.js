M507.tr(235, {
  title: "Braço com gatilho e roda de catraca",
  lede: "Um braço comprido balança para cima e para baixo. Um gancho articulado na ponta dele, chamado de gatilho, pega um dente de uma roda em forma de estrela e a empurra enquanto o braço sobe. Na descida, o gancho se dobra para sair do caminho. Assim a roda só gira para um lado.",
  alt: "Uma roda em forma de estrela com seis dentes afiados. Abaixo dela, um braço comprido quase deitado, preso por dobradiça na ponta direita. Um gancho está preso por dobradiça na ponta esquerda e aponta para cima, na direção da roda, seguro por uma pequena mola espiral. Um dedo curvo de mola se apoia na roda por cima.",
  parts: {
    wheel: { name: "Roda de catraca", note: "Uma roda em forma de estrela com seis dentes afiados. É empurrada um dente de cada vez. Observe a marca vermelha na face dela." },
    arm: { name: "Braço oscilante", note: "Uma barra comprida presa por dobradiça na ponta direita. Balança para cima e para baixo e leva o gatilho." },
    tappet: { name: "Gatilho", note: "Um gancho preso por dobradiça na ponta do braço. Subindo, empurra um dente. Descendo, se dobra e desliza por cima do dente seguinte. Observe." },
    click: { name: "Lingueta de retenção", note: "Um dedo curvo num pino fixo, chamado de lingueta de retenção. Deixa a roda girar para a frente e a impede de voltar." },
    spring: { name: "Mola pequena", note: "Uma mola espiral sob o gatilho. Ela mantém o gancho para fora e se aperta quando o gancho se dobra." }
  },
  controls: { swing: { label: "Balanço do braço", unit: "°", presets: { 10: "Pequeno", 30: "Médio", 45: "Largo" } } },
  speed: { label: "Balanços", unit: " por min" },
  readouts: { arm: "Braço", wheel: "Roda", teeth: "Avanço" },
  how: [
    "O braço comprido sobe, depois desce. Um gancho chamado de gatilho está preso por dobradiça na ponta esquerda dele. O gancho aponta para cima, para a roda em estrela, e uma pequena mola o mantém para fora.",
    "Subindo, a ponta do gancho empurra o lado íngreme de um dente e leva a roda junto. Descendo, ela encontra o lado inclinado do dente seguinte. A inclinação empurra o gancho para trás e a mola se aperta. O gancho desliza por cima e depois volta para fora. Um dedo curvo num pino fixo impede a roda de voltar.",
    "Experimente o balanço Pequeno. O gancho nunca chega ao lado íngreme de um dente, então a roda não se move. Depois experimente Médio. A roda avança exatamente um dente a cada balanço, por mais que o braço vá longe."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. O desenho mostra o gatilho e a lingueta de retenção como formas curvas. Aqui são peças retas. A placa atrás da roda, os pinos, os tamanhos e o formato da estrela foram inventados. No desenho, a mola é um fio fino. Aqui é uma espiral.",
  values: { " tooth": " dente", " teeth": " dentes" },
  text: "A oscilação do braço com gatilho produz um movimento rotativo intermitente da roda de catraca. A pequena mola na parte de baixo do braço com gatilho mantém o gatilho na posição mostrada no desenho enquanto o braço sobe, mas o deixa passar pelos dentes no movimento de volta."
});
