M507.tr(155, {
  title: "Lingueta numa alavanca angular",
  lede: "Uma haste sobe e desce, e uma roda de catraca gira em pequenos passos. Uma alavanca dobrada num canto, chamada alavanca angular, balança para lá e para cá e leva uma lingueta que empurra os dentes. Coloque a lingueta do outro lado e a roda gira para o outro sentido.",
  alt: "Uma roda de catraca grande com dentes quadrados. Uma alavanca angular gira no centro da roda. Uma haste desce de cima até a ponta do braço direito. Uma lingueta pende do braço de cima e fica num vão entre dois dentes.",
  parts: {
    rod: { name: "Manivela e biela", note: "Uma manivela pequena no alto move a haste para cima e para baixo. A haste balança a alavanca angular." },
    lever: { name: "Alavanca angular", note: "Uma alavanca dobrada num canto, que gira solta no eixo da roda. A haste puxa um braço e o outro braço leva a lingueta." },
    cog: { name: "Roda de catraca", note: "A roda que é girada. Os dentes dela são iguais dos dois lados. Observe a marca vermelha para ver para que lado ela vai." },
    click: { name: "Lingueta", note: "Um braço pequeno pendurado na alavanca, chamado lingueta. Ele empurra um dente numa batida e escorrega por cima dos dentes na outra." }
  },
  controls: { dir: { label: "Lingueta no lado", options: { fwd: "Direito", back: "Esquerdo" } } },
  speed: { label: "Velocidade da manivela", unit: " rpm" },
  readouts: { rod: "Haste", cog: "Roda" },
  how: [
    "A manivela no alto move a haste para cima e para baixo. A haste puxa a ponta da alavanca angular, então a alavanca balança um pouco para um lado e depois volta. A lingueta pende do outro braço da alavanca e balança junto.",
    "Numa batida, a lingueta pega o lado de um dente e empurra a roda. Na outra batida, ela sobe pelo outro lado do dente e cai no vão seguinte. A roda fica parada enquanto isso acontece, então ela anda aos passos.",
    "Para girar a roda para o outro lado, coloque a lingueta do outro lado. Ela passa a pegar o outro lado dos dentes. Experimente Direito, depois Esquerdo, e observe a marca vermelha. As plainas usam isso para avançar a peça um pouco de cada vez."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown mostra a haste cortada no alto, então uma manivela pequena foi acrescentada para movê-la. A placa, a base, os pinos, as medidas e o número de dentes foram inventados. O formato da lingueta também foi inventado: uma barra curta com um dedo que aponta para o centro da roda. O lado do dedo virado para o pino é inclinado, para ele poder escorregar por cima dos dentes. Quando a lingueta é trocada de lado, a máquina espera.",
  values: { " tooth": " dente", " teeth": " dentes" },
  text: "Movimento retilíneo alternado em movimento circular intermitente por meio da lingueta presa à alavanca em cotovelo, que atua na roda dentada. O movimento é dado à roda em qualquer sentido, conforme o lado em que a lingueta trabalha. Isso é usado para dar o movimento de avanço às plainas e a outras ferramentas."
});
