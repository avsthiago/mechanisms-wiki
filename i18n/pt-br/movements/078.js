M507.tr(78, {
  title: "Alavanca com duas linguetas, segunda forma",
  lede: "Uma manivela no alto de um suporte balança para cima e para baixo. Dois braços com gancho pendem dela e puxam os dentes de uma roda. Um puxa quando a manivela desce, o outro quando ela sobe, então a roda gira sempre para o mesmo lado.",
  alt: "Um suporte em forma de letra A segura uma roda grande com dentes inclinados. Uma alavanca curta balança num pino no alto do suporte, com um cabo comprido para a direita. Dois braços com gancho pendem das pontas da alavanca e pegam os dentes, um no lado esquerdo da roda e outro perto do alto.",
  parts: {
    lever: { name: "Alavanca e cabo", note: "Balança num pino no alto do suporte. Quando o cabo desce, a ponta esquerda da alavanca sobe." },
    wheel: { name: "Roda de catraca", note: "Uma roda com dentes inclinados, chamada catraca. Observe a faixa vermelha para ver que ela só gira para um lado." },
    pawl: { name: "Linguetas", note: "Dois braços com gancho, chamados linguetas. Cada um puxa um dente num curso e desliza de volta sobre os dentes no seguinte. A que está puxando fica vermelha." }
  },
  controls: { swing: { label: "Balanço do cabo", presets: { "30": "Pequeno", "55": "Largo" } } },
  speed: { label: "Velocidade do balanço", unit: " por min" },
  readouts: { lev: "Cabo", turns: "Roda" },
  how: [
    "Empurre o cabo para baixo e a alavanca gira no pino dela. A ponta esquerda sobe, e a ponta direita, perto do pino, desce. Levante o cabo e acontece o contrário.",
    "Cada ponta da alavanca leva um braço com gancho, chamado lingueta. O gancho fica atrás de um dente. A lingueta da esquerda puxa um dente para cima, no lado esquerdo, quando o cabo desce. A lingueta de cima puxa um dente pelo alto quando o cabo sobe. Os dois puxões giram a roda para o mesmo lado. Enquanto uma lingueta puxa, a outra desliza de volta sobre os dentes inclinados e estala num vão novo.",
    "A lingueta que está puxando fica vermelha. A lingueta da esquerda pende quase reta para baixo, então puxa mais longe que a de cima. Experimente Pequeno. A lingueta de cima nunca desliza de volta o bastante para pegar um dente, então a roda espera no curso de subida. Depois experimente Largo e veja as duas linguetas dividirem o trabalho."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown mostra um lado do suporte. Um segundo lado, atrás da roda, e uma base foram acrescentados para segurar o eixo. A roda foi feita larga para as duas linguetas ficarem lado a lado e passarem uma pela outra. O formato dos ganchos, o número de dentes e todos os tamanhos foram inventados. Numa máquina de verdade, uma mola leve manteria cada gancho contra os dentes.",
  values: { " turns": " voltas" },
  text: "Uma modificação do 77."
});
