M507.tr(54, {
  title: "Roda-estrela",
  lede: "Uma engrenagem pequena gira sem parar para um lado só, mas a roda grande gira para um lado e depois volta. A engrenagem pequena trabalha na frente de um anel de barras, depois passa por um vão e trabalha atrás. As máquinas de passar roupa, que prensam roupa molhada entre rolos, usavam isso para levar o tecido para a frente e para trás.",
  alt: "Uma roda grande em pé, com quatro raios e um anel de barras na borda, como os degraus de uma escada dobrada em círculo. Uma engrenagem pequena, embaixo, fica atravessada sobre o anel, com o eixo apontando para baixo através de uma placa com fenda até uma manivela. Há um vão no anel onde não existem barras.",
  parts: {
    pinion: { name: "Pinhão", note: "A engrenagem pequena. Ela sempre gira para o mesmo lado. Os dentes dela pegam as barras do anel, primeiro pela frente e depois por trás." },
    wheel: { name: "Roda-estrela", note: "A roda grande. Ela gira para um lado, para e volta." },
    bars: { name: "Anel de barras", note: "Barras postas como raios entre dois aros. Há um vão onde faltam algumas barras. Observe o pinhão dar a volta na última barra e entrar no vão." },
    guide: { name: "Placa com fenda", note: "Ela fica parada. O eixo do pinhão desliza para a frente e para trás na fenda, e assim o pinhão pode passar da frente do anel para trás." },
    crank: { name: "Manivela", note: "O cabo que gira o pinhão. Numa máquina de verdade, um motor ou uma roda d'água faria isso." }
  },
  controls: { ring: { label: "Anel de barras", options: { full: "Quase todo em volta", half: "Metade em volta" } } },
  readouts: { in: "Pinhão", out: "Roda" },
  how: [
    "Gire a manivela e a engrenagem pequena, chamada de pinhão, gira junto. Ela fica atravessada sobre o anel, com os dentes entre as barras. Na frente do anel, ela empurra as barras de lado, e a roda gira.",
    "Quando a última barra chega ao pinhão, o pinhão dá a volta nessa barra, entra no vão e sai atrás do anel. Agora os dentes dele empurram a parte de trás das barras. Ele ainda gira para o mesmo lado, mas a parte de trás das barras anda para o lado oposto, então a roda volta. Um sinal de menos no mostrador quer dizer o outro sentido. O eixo do pinhão desliza na fenda da placa verde para trocar de lado.",
    "Experimente Quase todo em volta, depois Metade em volta. Observe até onde a roda gira antes de voltar."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown desenha o anel sem vão, mas o pinhão precisa de um para ir da frente para trás, então foi cortado um vão e o aro de fora foi dividido ali. Brown também desenha uma segunda engrenagem pequena à esquerda; o desenho não mostra o que ela faz, então ela foi deixada de fora. A manivela, a placa com fenda, o suporte atrás da roda, a base, os tamanhos e o número de barras foram inventados. O meio anel foi acrescentado para mostrar o que o comprimento do anel muda.",
  values: {},
  text: "Roda de vaivém ou roda-estrela, para produzir um movimento rotativo alternado."
});
