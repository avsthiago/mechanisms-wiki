M507.tr(63, {
  title: "Roda contadora de saltos",
  lede: "Um disco gira devagar e sem parar, mas a roda-estrela ao lado fica parada e depois dá um salto. Cada salto a faz avançar exatamente uma ponta. Isso facilita contar voltas, e por isso medidores e contadores de voltas usam essa roda.",
  alt: "Uma alavanca comprida, a alavanca de queda, é presa na ponta esquerda por uma mola plana. Um parafuso grande na alavanca leva uma lingueta cuja ponta fica num vão de uma roda-estrela de doze pontas. O pé pontudo da alavanca descansa num pino de um disco, à direita.",
  parts: {
    disc: { name: "Disco com pinos", note: "Gira sem parar. Cada pino levanta o pé da alavanca de queda e depois escapa de baixo dele." },
    star: { name: "Roda-estrela", note: "A roda que conta. Ela só se move quando a lingueta a empurra. Observe a marca vermelha para contar os saltos." },
    pawl: { name: "Lingueta", note: "Um dedo que empurra a estrela, chamado lingueta. Ela pende do parafuso da alavanca de queda, com a ponta num vão da estrela." },
    drop: { name: "Alavanca de queda", note: "Uma alavanca presa pela mola plana na ponta esquerda. O pé pontudo dela descansa num pino. Ela leva o parafuso de onde a lingueta pende." },
    spring: { name: "Mola", note: "Uma tira plana de aço elástico. Ela se dobra quando a alavanca de queda é levantada e depois a joga para baixo de novo." }
  },
  controls: { pins: { label: "Pinos no disco", options: { "1": "1 pino", "2": "2 pinos", "3": "3 pinos" } } },
  speed: { label: "Velocidade do disco", unit: " rpm" },
  readouts: { disc: "Disco", star: "Roda-estrela" },
  how: [
    "O disco gira o tempo todo. Um pino sobe por baixo do pé pontudo da alavanca de queda amarela e a levanta devagar. A mola plana, à esquerda, se dobra. O parafuso sobe com a alavanca e puxa a lingueta vermelha para fora do vão. A ponta da lingueta sobe por cima de uma ponta da estrela e cai no vão seguinte.",
    "Então o pino escapa de baixo do pé. Nada mais segura a alavanca, e a mola a joga para baixo bem rápido. A lingueta desce junto e empurra a estrela por uma ponta. Depois a estrela espera, parada, até o próximo pino chegar.",
    "Por mais devagar que o disco gire, cada salto é igualmente rápido, e a contagem fica fácil de ler. Experimente 1 pino, depois 3. Conte quantas pontas a estrela avança a cada volta do disco."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown diz que a alavanca de queda e a lingueta são levadas por uma mola à esquerda, então aqui toda a alavanca balança nessa mola. O parafuso grande anda junto com a alavanca e é a dobradiça da lingueta. Se o parafuso fosse fixo na placa, a lingueta nunca alcançaria o vão seguinte. Brown diz que os pinos levantam a lingueta também. Aqui eles levantam só a alavanca, e a lingueta sobe sozinha por cima da ponta. O pino pequeno na alavanca só se apoia no braço da lingueta. A placa, o bloco que segura a mola e todos os tamanhos foram inventados.",
  values: { " turns": " voltas", " point": " ponta", " points": " pontas" },
  text: "Movimento rotativo em saltos ou intermitente, usado em medidores e contadores de revoluções. A alavanca de queda e a lingueta presa a ela, levadas por uma mola à esquerda, são levantadas por pinos no disco à direita. Os pinos escapam primeiro da lingueta, que cai no espaço seguinte da roda-estrela. Quando o pino escapa da alavanca de queda, a mola joga esta para baixo de repente, e o pino que há nela bate na lingueta, que, por sua ação na roda-estrela, lhe dá rapidamente uma parte de uma revolução. Isso se repete a cada pino que passa."
});
