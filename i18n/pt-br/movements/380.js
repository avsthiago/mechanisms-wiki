M507.tr(380, {
  title: "Furadeira de grampo com parafuso de avanço oco",
  lede: "Uma armação em forma de C segura uma furadeira de mão sobre uma placa. O eixo da broca passa pelo meio de um parafuso oco. Girar o parafuso empurra a broca para baixo, contra a peça.",
  alt: "Uma armação de metal em forma de C. Uma manivela em cima gira um eixo de broca que desce por um parafuso no braço de cima. Uma borboleta fica no parafuso. A broca aponta para baixo, para uma placa apoiada no braço de baixo.",
  parts: {
    frame: { name: "Armação em C", note: "Segura o parafuso em cima e a peça embaixo. A placa se apoia no braço de baixo." },
    drill: { name: "Manivela e broca", note: "A manivela gira o eixo da broca, que desce pelo meio do parafuso. Observe a faixa vermelha no colar para vê-lo girar." },
    screw: { name: "Parafuso de avanço", note: "Um parafuso oco no braço de cima. A cada volta ele desce um pouco e empurra a broca para baixo junto." },
    plate: { name: "Placa", note: "A peça de trabalho. Uma mancha escura em cima mostra o furo sendo feito." }
  },
  controls: { feed: { label: "Quanto a broca morde", options: { "0.5": "Pouco", "1": "Médio", "2": "Muito" } } },
  speed: { label: "Velocidade da manivela" },
  readouts: { d: "Manivela", s: "Parafuso de avanço", h: "Profundidade do furo" },
  how: [
    "Gire a manivela e o eixo da broca gira. Ao mesmo tempo, a borboleta gira devagar. A borboleta gira o parafuso, e o parafuso desce pelo braço de cima. A broca afunda junto até a ponta cortar a placa.",
    "O eixo passa pelo meio do parafuso, então a broca e o parafuso ficam na mesma linha. A força do empurrão desce reta pelo eixo e não entorta a armação. O parafuso gira na armação, e o eixo gira dentro do parafuso, então os dois giram em velocidades diferentes. Quando o furo atravessa, o parafuso volta e uma placa nova é posta.",
    "Experimente Pouco, Médio e Muito. Morder muito faz o parafuso girar mais rápido a cada volta da manivela, então o furo fica fundo mais cedo."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. A rosca, o colar e a broca são desenhados de modo simples, e todos os tamanhos foram inventados. No uso real, uma pessoa gira a manivela e a borboleta. Aqui a borboleta gira sozinha na velocidade certa para combinar com a manivela. A placa fica parada no braço de baixo e é trocada quando o furo atravessa.",
  values: {},
  text: "Furadeiras de grampo portáteis. Na 379, o parafuso de avanço fica oposto à broca, e na 380 o eixo da broca passa pelo centro do parafuso de avanço."
});
