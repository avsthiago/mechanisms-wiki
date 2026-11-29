M507.tr(232, {
  title: "Lingueta levantada e roda dentada",
  lede: "Um cabo comprido balança para cima e para baixo. Ao levantá-lo, um pequeno gancho, chamado de lingueta, sai dos dentes. Ao baixá-lo, o gancho cai num vão e puxa a roda. Assim, balançar o cabo gira a roda em passos.",
  alt: "Uma roda dentada grande com dentes quadrados. Uma placa plana e alta fica em pé acima do meio da roda. Um cabo comprido e deitado sai da placa para a direita. Uma haste fina sobe do cabo até um gancho curvo no alto à direita da roda. A ponta do gancho fica entre dois dentes.",
  parts: {
    wheel: { name: "Roda de catraca", note: "Uma roda com dentes quadrados, chamada de roda de catraca. Só se move quando o gancho empurra um dente. A listra escura mostra quanto ela girou." },
    arm: { name: "Cabo", note: "O cabo comprido que você balança. Está ligado à placa por um pino e pode inclinar um pouco antes de mover a placa." },
    plate: { name: "Placa e haste", note: "A placa alta gira no próprio eixo da roda. A haste liga o cabo ao gancho, então inclinar o cabo levanta ou baixa o gancho." },
    pawl: { name: "Lingueta", note: "O gancho curvo, preso por dobradiça no alto da placa. Observe o dente na ponta dele: sai de um vão, passa por cima dos dentes, cai num vão e puxa." }
  },
  controls: { swing: { label: "Balanço do cabo", unit: "°", presets: { 20: "Curto demais", 30: "Na medida", 50: "Largo" } } },
  speed: { label: "Balanços", unit: " por min" },
  readouts: { arm: "Cabo", wheel: "Roda" },
  how: [
    "Balance o cabo para cima e para baixo. Ele está preso por um pino a uma placa alta que gira no mesmo eixo da roda. No alto da placa, um gancho curvo, a lingueta, fica com a ponta entre dois dentes.",
    "Ao levantar o cabo, ele primeiro inclina um pouco no pino. A haste então levanta a ponta para fora do vão. Levantando mais, a placa toda balança para trás, e o gancho passa por cima dos dentes. Ao baixar o cabo, ele primeiro inclina de volta e a ponta cai num vão. Baixando mais, a placa e a roda são arrastadas para a frente.",
    "Experimente um balanço curto. O cabo inclina e o gancho levanta, mas a placa nunca balança o suficiente para chegar ao próximo vão, então a roda não se move. Experimente o balanço médio, depois um largo, e veja a roda ganhar mais dentes a cada balanço."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Os pinos, os batentes que limitam quanto o cabo inclina, a tábua, a base, os tamanhos e o número de dentes foram inventados. O dente quadrado na ponta do gancho também foi inventado. Foram escolhidos para o dente realmente sair de cima dos dentes, andar para trás e cair num vão. O desenho mostra duas hastes. Aqui há uma. A roda fica parada entre os empurrões, como um pouco de atrito faria numa máquina de verdade.",
  values: { " teeth": " dentes", " tooth": " dente" },
  text: "Movimento circular intermitente é dado à roda dentada vibrando o braço, B. Quando o braço, B, é levantado, a lingueta, C, sai de entre os dentes da roda e, andando para trás sobre a circunferência, cai de novo entre dois dentes ao baixar o braço e arrasta consigo a roda."
});
