M507.tr(379, {
  title: "Furadeira de grampo",
  lede: "Uma armação em forma de C segura uma furadeira de mão acima de uma placa. Uma manivela gira a broca, e um parafuso embaixo empurra a placa para cima, contra ela. Ela fura onde não há espaço para uma furadeira grande.",
  alt: "Uma armação de metal em forma de C. Em cima, uma manivela gira uma broca que aponta para baixo. Embaixo dela, uma placa se apoia na ponta de um parafuso que desce pelo braço de baixo até uma borboleta. A broca está furando a placa.",
  parts: {
    frame: { name: "Armação em C", note: "Segura a broca em cima e o parafuso embaixo. A peça de trabalho fica no vão entre os dois." },
    drill: { name: "Manivela e broca", note: "A manivela gira a broca. Observe a faixa vermelha na broca para vê-la girar." },
    screw: { name: "Parafuso de avanço", note: "Gira no braço de baixo e sobe um pouco a cada volta. Levanta a placa até a broca." },
    plate: { name: "Placa", note: "A peça de trabalho. Uma mancha escura em cima mostra o furo sendo feito." }
  },
  controls: { feed: { label: "Quanto a broca morde", options: { "0.5": "Pouco", "1": "Médio", "2": "Muito" } } },
  speed: { label: "Velocidade da manivela" },
  readouts: { d: "Manivela", s: "Parafuso de avanço", h: "Profundidade do furo" },
  how: [
    "Gire a manivela e a broca gira. O parafuso embaixo gira devagar e levanta a placa. Quando a placa toca a broca que gira, a broca começa a abrir um furo.",
    "O parafuso é quem empurra. Uma volta do parafuso move a placa uma distância pequena e fixa, então a broca entra a mesma quantidade pequena toda vez. Por isso a furadeira pode apertar muito sem escorregar. Quando o furo atravessa, o parafuso volta e uma placa nova é presa.",
    "Experimente Pouco, Médio e Muito. Morder muito faz o parafuso girar mais rápido a cada volta da manivela, então o furo fica fundo mais cedo."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. A armação, a placa, a rosca e a broca são desenhadas de modo simples, e todos os tamanhos foram inventados. No uso real, uma pessoa gira a manivela e o parafuso à mão. Aqui o parafuso gira sozinho na velocidade certa para combinar com a manivela. A placa fica parada na ponta do parafuso e é trocada quando o furo atravessa.",
  values: {},
  text: "Furadeiras de grampo portáteis. Na 379, o parafuso de avanço fica oposto à broca, e na 380 o eixo da broca passa pelo centro do parafuso de avanço."
});
