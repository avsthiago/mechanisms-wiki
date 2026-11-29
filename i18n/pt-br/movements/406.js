M507.tr(406, {
  title: "Desenhando parábolas",
  lede: "Uma régua reta, um esquadro e um pedaço de cordão desenham uma parábola, a curva de uma bola arremessada. O lápis fica sempre à mesma distância do pino e da régua reta. Espelhos curvos e arcos de pontes usam esse formato.",
  alt: "Uma régua reta e comprida atravessa o alto de uma folha de papel. Um esquadro pende dela, com o cabo encostado na régua e a lâmina comprida apontando para baixo da folha. Um pino está fincado no papel, ao lado da lâmina. Um cordão vai da ponta de baixo da lâmina, ao longo da borda, até um lápis, e do lápis até o pino. O lápis desenha uma curva em forma de arco em volta do pino.",
  parts: {
    edge: { name: "Régua reta", note: "Fica parada sobre o papel. A borda de baixo dela é a linha guia da curva, chamada diretriz." },
    square: { name: "Esquadro", note: "O cabo dele desliza ao longo da régua reta, então a lâmina sempre aponta direto para baixo da folha. Ele é virado para desenhar a outra metade." },
    string: { name: "Cordão", note: "Amarrado na ponta de baixo da lâmina e no pino. Tem exatamente o comprimento da lâmina." },
    pin: { name: "Pino", note: "Fincado no papel, no ponto focal da curva." },
    pencil: { name: "Lápis", note: "Mantém o cordão esticado contra a lâmina. Observe as duas distâncias nos valores continuarem iguais." }
  },
  controls: { f: { label: "Pino até a régua reta", options: { "25": "Perto", "40": "No meio", "60": "Longe" } } },
  speed: { label: "Velocidade", unit: " voltas por min" },
  readouts: { p: "Até o pino", e: "Até a régua" },
  how: [
    "O esquadro desliza ao longo da régua reta, com a lâmina apontando para baixo da folha. O cordão vai da ponta da lâmina, ao longo da borda, até o lápis, e depois até o pino. O lápis mantém o cordão esticado contra a lâmina e desenha uma metade da curva. Depois o esquadro é virado para a outra metade.",
    "O cordão tem exatamente o comprimento da lâmina. O trecho ao longo da lâmina e o trecho até o pino sempre somam esse comprimento. Então o lápis está sempre tão longe do pino quanto da régua reta, e isso faz da curva uma parábola.",
    "Experimente o pino perto da régua reta, depois longe dela. Um pino perto dá uma curva estreita e pontuda, e um pino longe dá uma curva larga e achatada."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. O papel, os tamanhos e a forma do cabo do esquadro foram inventados. O pino é um alfinete de cabeça chata, baixo o bastante para a lâmina passar por cima. O esquadro é levantado e virado no alto da curva para desenhar a segunda metade.",
  text: "Meio mecânico de descrever parábolas, dados a base, a altura, o foco e a diretriz. Coloque uma régua reta com o lado próximo coincidindo com a diretriz, e um esquadro com o cabo contra ela, de modo que a lâmina fique paralela ao eixo, e proceda com o lápis na dobra do fio, como no anterior."
});
