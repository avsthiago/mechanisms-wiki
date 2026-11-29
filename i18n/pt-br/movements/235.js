M507.tr(235, {
  title: "Braço com gatilho e roda de catraca",
  lede: "Um braço comprido balança para cima e para baixo. Um gancho articulado na ponta dele, chamado de gatilho, pega uma ponta de uma roda em forma de estrela e a empurra enquanto o braço sobe. Na descida, o gancho se dobra para sair do caminho. Assim a roda só gira para um lado.",
  alt: "Uma roda em forma de estrela com seis pontas afiadas. Abaixo e à direita, um braço comprido quase deitado, preso por dobradiça na ponta direita. Um gancho pontudo está preso por dobradiça na ponta esquerda do braço e se inclina para cima, na direção da estrela. Uma pequena mola espiral sob o braço liga a cauda do gancho ao braço. Um dedo curvo pende de um pino acima da estrela e se apoia entre duas pontas, do lado esquerdo.",
  parts: {
    wheel: { name: "Roda em estrela", note: "Uma roda com seis pontas afiadas, como uma estrela. É empurrada uma ponta de cada vez. Observe a marca vermelha na face dela." },
    arm: { name: "Braço oscilante", note: "Uma barra comprida presa por dobradiça na ponta direita. Balança para cima e para baixo e leva o gatilho." },
    tappet: { name: "Gatilho", note: "Um gancho pontudo preso por dobradiça no braço. Subindo, a ponta dele empurra a estrela. Descendo, ele se dobra e passa pela ponta seguinte. Observe." },
    click: { name: "Dedo de retenção", note: "Um dedo curvo num pino fixo, apoiado entre duas pontas da estrela. Deixa a estrela girar para a frente e a impede de voltar." },
    spring: { name: "Mola pequena", note: "Uma mola espiral que vai da cauda do gatilho até o braço. Ela segura o gatilho contra um pino de batente e se estica quando o gatilho se dobra." }
  },
  controls: { swing: { label: "Balanço do braço", unit: "°", presets: { 8: "Pequeno", 26: "Médio", 40: "Largo" } } },
  speed: { label: "Balanços", unit: " por min" },
  readouts: { arm: "Braço", wheel: "Roda", teeth: "Avanço" },
  how: [
    "O braço comprido sobe, depois desce. Um gancho pontudo chamado de gatilho está preso por dobradiça na ponta esquerda dele e se inclina para cima, na direção da estrela. Uma pequena mola sob o braço segura o gancho contra um pino de batente.",
    "Subindo, a ponta do gancho encontra a parte de baixo de uma ponta da estrela. O pino de batente não deixa o gancho ceder, então ele empurra a estrela. Descendo, o gancho encontra o alto da ponta seguinte. Agora ele pode ceder. Ele se dobra para fora, passa em volta da ponta e a mola o puxa de volta. Um dedo curvo num pino fixo impede a estrela de voltar.",
    "Experimente o balanço Pequeno. O gancho nunca chega à estrela, então ela não se move. Depois experimente Médio e Largo. A estrela avança uma ponta a cada balanço, porque o gancho solta a ponta assim que a tira do seu caminho."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown desenha o gatilho deitado ao longo do braço. Aqui ele se inclina para cima a partir da ponta do braço, para que, ao se dobrar, a ponta dele se afaste da estrela. Brown mostra a mola como um fio fino enrolado. Aqui é uma espiral. O pino de batente do gatilho, a placa atrás, os pinos, os tamanhos e o formato exato do gancho e do dedo foram inventados. Brown não diz o que é o dedo curvo. Aqui é um dedo de retenção que se apoia na estrela pelo próprio peso.",
  values: { " point": " ponta", " points": " pontas" },
  text: "A oscilação do braço com gatilho produz um movimento rotativo intermitente da roda de catraca. A pequena mola na parte de baixo do braço com gatilho mantém o gatilho na posição mostrada no desenho enquanto o braço sobe, mas o deixa passar pelos dentes no movimento de volta."
});
