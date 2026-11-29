M507.tr(72, {
  title: "Martelo de báscula",
  lede: "Uma roda girando com cames levanta um martelo pesado e o deixa cair, de novo e de novo. Cada came dá uma martelada. As antigas forjas usavam isso, com uma roda d'água fazendo o trabalho, para moldar o ferro quente.",
  alt: "Um braço comprido de martelo balança num pino na ponta direita. A cabeça pesada dele repousa numa barra de ferro sobre um alto bloco de bigorna, à esquerda. Embaixo do meio do braço, uma roda com quatro cames curvas gira e levanta o braço por uma pequena saliência, depois o deixa cair.",
  parts: {
    wiper: { name: "Roda de cames", note: "Uma roda com quatro cames curvas, chamadas ressaltos. Cada uma levanta o martelo uma vez por volta. Observe a came vermelha para contar as voltas." },
    hammer: { name: "Martelo", note: "Uma cabeça pesada num braço comprido, chamado cabo. O braço balança num pino na ponta direita." },
    lug: { name: "Saliência", note: "Um pequeno calombo embaixo do braço. As cames o empurram para levantar o martelo." },
    work: { name: "Barra de ferro", note: "O ferro quente que está sendo moldado. Ele fica sobre a bigorna, um bloco pesado que recebe cada martelada." }
  },
  controls: { cams: { label: "Cames na roda", options: { "2": "Duas", "4": "Quatro", "6": "Seis" } } },
  readouts: { turns: "Roda", blows: "Marteladas" },
  how: [
    "A roda gira no sentido horário. Uma came desliza por baixo da saliência e a empurra para cima. O braço balança no pino, então a cabeça na outra ponta sobe ainda mais que a saliência.",
    "Quando a ponta da came escapa da saliência, nada mais segura o martelo. Ele cai com o próprio peso e bate no ferro. Com quatro cames, a roda dá quatro marteladas a cada volta.",
    "Experimente duas, quatro e seis cames, e compare as marteladas com as voltas da roda. Depois experimente seis cames na velocidade máxima. Veja se o martelo tem tempo de cair até o fim."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. O formato exato das cames, o suporte que segura o eixo da roda, o pino e as bochechas onde o braço balança e a barra de ferro foram inventados. O martelo cai livremente com o próprio peso, como um de verdade. A escolha de duas ou seis cames foi acrescentada para comparar.",
  values: { " turn": " volta", " turns": " voltas" },
  text: "É um movimento de martelo de báscula, em que a revolução da roda de cames ou ressaltos, B, levanta o martelo, A, quatro vezes em cada revolução."
});
