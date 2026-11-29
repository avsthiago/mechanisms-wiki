M507.tr(212, {
  title: "Limitador Genebra",
  lede: "Um limitador que deixa a mola de um relógio ser enrolada só até certo número de voltas, e então trava a chave. Uma roda com um dedo gira uma roda-estrela um passo por volta. Um lado da estrela não é recortado, e é esse lado que a faz parar.",
  alt: "Um disco redondo grande embaixo, com um dedo vermelho curto na borda, e uma roda-estrela em cima com cinco ranhuras. Entre duas das ranhuras, no alto à direita, a estrela tem a borda redonda inteira em vez de uma cavidade. Uma chave de dar corda fica na frente do disco.",
  parts: {
    drive: { name: "Roda do dedo", note: "Um disco redondo com um dedo na borda, girado pela chave. Observe o dedo vermelho mover a roda-estrela uma vez a cada volta." },
    driven: { name: "Roda-estrela", note: "Tem uma ranhura para cada passo, e uma cavidade entre quase todas. Um lado não tem cavidade e fica redondo. A listra escura aponta para esse lado sem corte, que é o limitador." },
    crank: { name: "Chave de dar corda", note: "A chave que dá corda no relógio. Ela gira a roda do dedo junto com o eixo da mola." }
  },
  readouts: { wound: "Corda dada", state: "Chave" },
  how: [
    "Gire a chave e o disco redondo gira junto. Uma vez a cada volta, o dedo dele entra numa ranhura da roda-estrela. Ele empurra a estrela por uma ranhura e sai. Nesse meio tempo, a borda redonda do disco fica numa cavidade da estrela e a segura parada.",
    "Um lado da estrela não tem cavidade. Ele fica com a borda redonda inteira. Quando esse lado tenta passar pelo disco, ele bate na borda do disco e não consegue continuar. Então a chave para depois de algumas voltas, e a mola não pode ser enrolada demais.",
    "Deixe rodar e veja a contagem de voltas subir até a chave parar. Depois ela gira para o outro lado, enquanto a mola se solta, até o lado sem corte pará-la de novo, vindo do outro lado. Conte as voltas entre as duas paradas."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. A chave, a placa que segura os eixos e os tamanhos foram inventados. As cavidades, as ranhuras e os recortes ao lado do dedo foram calculados para que o dedo mova a estrela exatamente uma ranhura, sem nada raspar. O modelo para no ponto exato em que o lado sem corte encosta no disco. A mola em si foi deixada de fora, então o modelo apenas gira de volta para mostrar a mola se soltando.",
  values: { " turns": " voltas", "Stopped": "Parada", "Winding": "Dando corda", "Unwinding": "Soltando" },
  text: "É o que se chama de \"limitador Genebra\", usado em relógios suíços para limitar o número de revoluções ao dar corda; a parte curva convexa, a, b, da roda, B, serve de limitador."
});
