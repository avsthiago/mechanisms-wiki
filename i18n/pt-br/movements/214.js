M507.tr(214, {
  title: "Limitador de relógio, terceiro tipo",
  lede: "Um limitador que deixa a mola de um relógio ser enrolada só até certo número de voltas, e então trava a chave. Duas engrenagens de tamanhos diferentes levam um dedo cada uma. Como giram em velocidades diferentes, os dedos se desencontram por algumas voltas, até se encontrarem e pararem.",
  alt: "Duas engrenagens lado a lado com os dentes encaixados, a da esquerda um pouco maior. Cada uma tem um dedo pontudo fixo na frente do eixo. O dedo da esquerda é vermelho e aponta para cima. O da direita aponta para cima e para a direita.",
  parts: {
    drive: { name: "Engrenagem da chave", note: "A engrenagem maior, no eixo da mola, girada pela chave. Observe o dedo vermelho dela." },
    driven: { name: "Engrenagem limitadora", note: "A engrenagem menor, girada pela maior. Tem menos dentes, então gira um pouco mais rápido. O dedo escuro dela vai pegando a dianteira do vermelho aos poucos." },
    crank: { name: "Chave de dar corda", note: "A chave que dá corda no relógio. Ela encaixa na ponta quadrada do eixo." }
  },
  readouts: { wound: "Corda dada", state: "Chave" },
  how: [
    "Gire a chave e as duas engrenagens giram, em sentidos opostos. A pequena tem menos dentes, então dá voltas um pouco mais rápido. Cada dedo passa uma vez por volta pelo espaço entre os dois eixos.",
    "No começo, os dedos passam por esse espaço em momentos diferentes, e por isso se desencontram. Mas a cada volta a engrenagem pequena ganha um pouco mais de dianteira. Depois de algumas voltas, os dois dedos chegam ao espaço juntos e batem. Então nenhuma engrenagem consegue girar, e a chave para.",
    "Deixe rodar e veja a contagem de voltas subir até os dedos se encontrarem. Depois ela gira de volta, enquanto a mola se solta, até os dedos se encontrarem de novo vindo do outro lado. Veja o quanto os dedos chegam perto a cada volta antes de baterem."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. A chave, a placa que segura os eixos, os tamanhos e o formato dos dedos foram inventados. O número de dentes foi escolhido para os dedos se encontrarem depois de algumas voltas, então as duas engrenagens diferem em tamanho um pouco mais do que no desenho de Brown. O modelo para no ponto exato em que os dois dedos se tocam pela primeira vez. A mola foi deixada de fora, então o modelo apenas gira de volta para mostrar a mola se soltando.",
  values: { " turns": " voltas", "Stopped": "Parada", "Winding": "Dando corda", "Unwinding": "Soltando" },
  text: "Outras modificações do limitador, cujo funcionamento será facilmente entendido por comparação com o 212."
});
