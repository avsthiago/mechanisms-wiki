M507.tr(387, {
  title: "Degraus de cais que se nivelam",
  lede: "Uma escada liga um cais a um barco que flutua. Quando a maré baixa, o barco desce e a escada fica cada vez mais inclinada. Os degraus ficam retos o tempo todo, então são sempre seguros para pisar.",
  alt: "Um cais com um corrimão à direita e um barco na água à esquerda. Uma escada feita de duas barras compridas, uma sobre a outra, vai de um poste no cais até um poste no barco. Degraus retos pendem entre as barras de baixo, cada um preso por uma haste inclinada à barra de cima.",
  parts: {
    posts: { name: "Postes do cais", note: "Postes verticais na beira do cais. As barras da escada giram em pinos neles." },
    bars: { name: "Longarinas e corrimãos", note: "As barras de baixo levam os degraus; as de cima são os corrimãos. As quatro barras e os dois pares de postes formam uma armação cujos lados ficam paralelos." },
    steps: { name: "Degraus", note: "Cada degrau gira num pino na borda de trás. Observe a listra vermelha num degrau: ele fica reto." },
    rods: { name: "Hastes", note: "Cada haste pende do corrimão e segura a borda da frente de um degrau." },
    boat: { name: "Barco e seus postes", note: "Sobe e desce com a maré. Os postes dele ficam em pé, e ele se aproxima um pouco quando a escada se inclina." }
  },
  controls: { low: { label: "Quanto a maré baixa", presets: { "50": "Pouco", "110": "Normal", "140": "Muito" } } },
  speed: { label: "Velocidade da maré", unit: " por min" },
  readouts: { t: "Maré baixou", s: "Inclinação da escada" },
  how: [
    "Na maré alta, o barco fica no nível do cais e a escada fica deitada. Quando a água baixa, o barco desce e a ponta distante da escada desce. Os degraus continuam retos do mesmo jeito.",
    "Cada degrau gira num pino na borda de trás, na barra de baixo. Uma haste pende do corrimão, bem em cima desse pino, e segura a borda da frente. A haste, o degrau e o pedaço de poste entre as barras formam um triângulo que não muda de forma. As barras só deslizam esse triângulo sem girá-lo, porque os postes do barco ficam em pé como os postes do cais.",
    "Experimente uma pequena queda da maré, depois uma grande. A escada se inclina mais, mas o degrau vermelho continua reto."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown, que mostra a escada na maré alta e na baixa. Aqui a maré se move entre as duas. O barco pode se aproximar do cais quando a escada se inclina, já que a escada não pode esticar. A largura da escada, os pinos, o cais e todos os tamanhos foram inventados.",
  values: {},
  text: "Escada autoajustável para cais onde há subida e descida da maré. Os degraus são presos por pivô numa borda a barras de madeira que formam as longarinas, e a outra borda é sustentada por hastes penduradas em barras que formam os corrimãos. Os degraus ficam horizontais qualquer que seja a posição da escada."
});
