M507.tr(159, {
  title: "Pedal, cordão e polia",
  lede: "Uma tábua para o pé, chamada pedal, é pressionada. Um cordão puxa um pino num disco grande e o faz girar. Um cordão só consegue puxar, então o peso do disco o leva adiante enquanto o pedal volta a subir.",
  alt: "Um disco grande num suporte, à esquerda, tem um pino perto da borda. Um cordão vai do pino para cima, passa por uma rodinha e desce reto até uma tábua comprida de pedal, com dobradiça num suporte à direita.",
  parts: {
    treadle: { name: "Pedal", note: "Uma tábua comprida com dobradiça na ponta da direita. O pé pressiona a ponta livre para baixo. O cordão é amarrado perto do meio." },
    cord: { name: "Cordão", note: "Um cordão só, amarrado ao pedal e ao pino. Ele puxa, mas não empurra. Observe a marca vermelha deslizar por ele." },
    wheel: { name: "Rodinha", note: "Ela muda o caminho do cordão, de subir e descer para correr ao longo do disco. Ela gira junto com o cordão, então o cordão não esfrega." },
    disc: { name: "Disco", note: "A roda grande que está sendo girada. O peso dela a mantém em movimento enquanto o cordão não puxa." },
    peg: { name: "Pino da manivela", note: "Um pino curto no disco, com o cordão amarrado nele. Observe como ele anda num círculo." }
  },
  controls: { pin: { label: "Distância do pino da manivela ao centro", unit: "% do raio", presets: { 20: "Perto do cubo", 35: "Médio", 50: "Perto da borda" } } },
  speed: { label: "Velocidade do disco", unit: " rpm" },
  readouts: { drop: "Pedal", cord: "Cordão" },
  how: [
    "Pressione o pedal para baixo. A parte do cordão entre o pedal e a rodinha fica mais comprida. Então o cordão do outro lado é puxado para dentro e puxa o pino para cima e em volta. A marca vermelha desliza pelo cordão enquanto ele se move.",
    "Um cordão puxa, mas não empurra. Quando o pino passa do ponto mais perto da rodinha, o cordão não consegue mais puxar. O peso do disco o mantém girando. O pedal sobe e o cordão fica frouxo e pende. Quando o pino volta a chegar, o cordão estica e começa o movimento seguinte.",
    "Experimente o pino perto do cubo, depois perto da borda. Perto da borda, o pino anda num círculo maior. Então o pedal precisa descer muito mais para puxá-lo."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Os suportes, a base e a coluna alta que segura a rodinha foram inventados. O pino fica mais perto do cubo do que no desenho, para o pedal não precisar descer tanto. O disco gira com velocidade constante, como faria uma roda pesada, e o pedal o segue. As medidas e a quantidade de folga do cordão são inventadas.",
  values: { "Slack": "Frouxo", "Taut": "Esticado" },
  text: "Uma modificação do 158, com um cordão e uma polia no lugar da biela."
});
