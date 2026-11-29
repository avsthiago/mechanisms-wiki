M507.tr(213, {
  title: "Limitador de relógio, segundo tipo",
  lede: "Um limitador que deixa a mola de um relógio ser enrolada só até certo número de voltas, e então trava a chave. Um pino na roda de dar corda move uma roda limitadora um dente por volta. A roda limitadora tem poucos dentes, e a borda lisa dela é o que para o pino.",
  alt: "Um anel em cima com um corte estreito do topo até o meio e uma pequena fileira de dentes quadrados na borda de baixo. Embaixo dele, uma roda com dentes de serra em toda a volta e uma ponta quadrada no eixo. Um pequeno pino vermelho na roda de baixo fica num vão entre dois dentes do anel.",
  parts: {
    drive: { name: "Roda de catraca", note: "A roda do eixo da mola, girada pela chave. Os dentes de serra servem para a lingueta que segura a mola, que não aparece. Observe o pino vermelho na face dela." },
    driven: { name: "Roda limitadora", note: "Um anel com uma pequena fileira de dentes numa parte da borda. O resto da borda é liso. O corte até o meio deixa o anel se apertar firme no pino redondo em que ele fica." },
    crank: { name: "Chave de dar corda", note: "A chave que dá corda no relógio. Ela encaixa na ponta quadrada do eixo." }
  },
  readouts: { wound: "Corda dada", state: "Chave" },
  how: [
    "Gire a chave e a roda de baixo gira junto. Uma vez a cada volta, o pino dela entra num vão entre dois dentes do anel. Ele empurra o anel por um dente e sai. O resto do tempo, o anel fica onde foi deixado.",
    "O anel tem só alguns vãos. Quando o último passa, o pino encontra a borda lisa do anel em vez de um vão. Ele empurra direto para o centro do anel, o que não consegue girá-lo. Então a chave para.",
    "Deixe rodar e veja a contagem de voltas subir até a chave parar. Depois ela gira para o outro lado, enquanto a mola se solta, e a borda lisa do outro lado a para de novo. Conte as voltas entre as duas paradas."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown só diz que é outro tipo de limitador. Aqui, o pequeno círculo que ele desenha entre os dentes foi lido como um pino na roda de baixo. O corte no anel foi lido como um jeito de ele agarrar o pino redondo, então o atrito o mantém parado entre uma batida e outra. A chave, o pino redondo, a placa que segura os eixos e os tamanhos foram inventados. A lingueta dos dentes de serra foi deixada de fora, como no desenho. A mola também, então o modelo apenas gira de volta para mostrar a mola se soltando.",
  values: { " turns": " voltas", "Stopped": "Parada", "Winding": "Dando corda", "Unwinding": "Soltando" },
  text: "Outro tipo de limitador para o mesmo fim."
});
