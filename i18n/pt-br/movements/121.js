M507.tr(121, {
  title: "Lingueta e roda de catraca",
  lede: "Uma haste sobe e desce, e uma roda de catraca gira aos pouquinhos. Um dedo no disco que balança, chamado lingueta, empurra os dentes. Vire a lingueta para o outro lado e a roda gira ao contrário.",
  alt: "Um disco redondo grande com uma roda de catraca no mesmo centro. Uma haste desce de cima até um pino no lado direito do disco. Um dedo articulado no disco, lá em cima, está no vão entre dois dentes.",
  parts: {
    rod: { name: "Manivela e biela", note: "Uma manivela pequena, em cima, move a haste para cima e para baixo. A haste faz o disco grande balançar de um lado para o outro." },
    disc: { name: "Disco que balança", note: "Um disco grande que gira solto no eixo da roda de catraca. Ele só balança um pedacinho de cada vez, e leva a lingueta." },
    cog: { name: "Roda de catraca", note: "A roda que é girada. Os dentes são iguais dos dois lados. Observe o dente vermelho para ver para onde ele vai." },
    click: { name: "Lingueta", note: "Um dedo no disco. Ela empurra um dente numa ida e escorrega por cima dos dentes na volta." }
  },
  controls: { dir: { label: "Lingueta virada para", options: { fwd: "Frente", back: "Trás" } } },
  readouts: { rod: "Haste", cog: "Roda de catraca" },
  speed: { label: "Velocidade da manivela" },
  how: [
    "A manivela, em cima, move a haste para cima e para baixo. A haste faz o disco grande balançar um pouco para a esquerda e depois voltar para a direita. A lingueta está presa ao disco, então balança junto.",
    "Numa ida, a lingueta encosta no lado de um dente e empurra a roda de catraca por um dente. Na volta, ela sobe pelo outro lado do dente e cai no vão seguinte. A roda fica parada enquanto isso acontece, por isso anda aos pulinhos.",
    "Para girar a roda para o outro lado, vire a lingueta. Ela passa a encostar no outro lado dos dentes. Experimente Frente, depois Trás, e observe o dente vermelho. Plainas usam isso para avançar a peça aos poucos."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown mostra a haste cortada em cima, então foi acrescentada uma manivela pequena para movê-la. A ponta da haste é desenhada como um simples olhal. A placa, a base, os pinos, as medidas e o número de dentes foram inventados. A lingueta é um dedo reto, em vez da curva de Brown. Enquanto ela é virada, a máquina espera.",
  values: { " tooth": " dente", " teeth": " dentes" },
  text: "O movimento retilíneo alternado da haste presa à roda-disco produz um movimento rotativo intermitente da roda dentada por meio da lingueta presa à roda-disco. Esse movimento, que é reversível virando-se a lingueta, é usado no avanço de plainas e de outras ferramentas."
});
