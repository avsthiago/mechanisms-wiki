M507.tr(215, {
  title: "Limitador de relógio, quarto tipo",
  lede: "Um limitador que deixa a mola de um relógio ser enrolada só até certo número de voltas, e então trava a chave. Um pino numa placa redonda gira uma roda-estrela ondulada um passo por volta. Um lado da estrela não é recortado, e é esse lado que para a chave.",
  alt: "À esquerda, uma placa redonda com um disco menor na face. O disco tem uma mordida redonda e funda cortada no lado direito, e um pino vermelho fica no meio da mordida. À direita, uma roda-estrela com seis ranhuras estreitas e borda ondulada. O pino está na ranhura mais perto do disco.",
  parts: {
    drive: { name: "Placa do pino", note: "Uma placa redonda girada pela chave. Leva um disco com uma mordida funda e um pino no meio da mordida. Observe o pino vermelho mover a estrela uma vez a cada volta." },
    driven: { name: "Roda-estrela", note: "Tem ranhuras estreitas em toda a volta, com uma cavidade rasa entre quase todas. Um lado não tem cavidade e continua bem redondo. A listra escura aponta para esse lado, que é o limitador." },
    crank: { name: "Chave de dar corda", note: "A chave que dá corda no relógio. Ela encaixa na ponta quadrada do eixo e gira a placa do pino." }
  },
  readouts: { wound: "Corda dada", state: "Chave" },
  how: [
    "Gire a chave e a placa gira junto. Uma vez a cada volta, o pino entra numa ranhura da estrela. Ele gira a estrela por uma ranhura e sai. A mordida no disco dá espaço para as pontas da estrela passarem.",
    "No resto do tempo, a borda redonda do disco fica numa cavidade rasa da estrela e a segura parada. Um lado da estrela não tem cavidade. Quando esse lado chega, ele bate na borda do disco, logo depois da mordida. Então a chave não consegue girar mais.",
    "Deixe rodar e veja a contagem de voltas subir até a chave parar. Depois ela gira de volta, enquanto a mola se solta, e o mesmo lado sem corte a para vindo do outro lado. Conte as voltas entre as duas paradas."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown não diz como esse limitador funciona. Aqui ele foi lido como um pino que move uma roda-estrela, com o lado sem corte desenhado como um dos lados abaulados da estrela. A chave, a placa que segura os eixos, os tamanhos e a profundidade das cavidades foram inventados. A mordida e as ranhuras foram calculadas para que o pino mova a estrela exatamente uma ranhura, sem nada raspar. A mola em si foi deixada de fora, então o modelo apenas gira de volta para mostrar a mola se soltando.",
  values: { " turns": " voltas", "Stopped": "Parada", "Winding": "Dando corda", "Unwinding": "Soltando" },
  text: "Outras modificações do limitador, cujo funcionamento será facilmente entendido por comparação com o 212."
});
