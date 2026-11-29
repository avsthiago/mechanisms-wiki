M507.tr(29, {
  title: "Roda de disco com espiral",
  lede: "Um disco com uma espiral em relevo na face gira uma engrenagem num eixo em ângulo reto com ele. Cada volta do disco avança a engrenagem só um dente. É um jeito simples de fazer um eixo rápido mover um bem lento.",
  alt: "Um disco grande em pé com uma nervura em espiral em relevo na face da frente. Uma engrenagem num eixo em pé fica na frente do disco, à direita, com os dentes de baixo dentro da espiral.",
  parts: {
    disc: { name: "Disco", note: "A roda motora. Ela gira num eixo que aponta direto para você." },
    thread: { name: "Rosca em espiral", note: "Uma nervura em relevo que se enrola a partir do meio. Onde ela passa pela engrenagem, vai para fora enquanto o disco gira e empurra um dente." },
    gear: { name: "Engrenagem", note: "Uma engrenagem comum. Um dos dentes dela fica na espiral. Observe o dente vermelho avançar um passo a cada volta do disco." },
    shaft: { name: "Eixo movido", note: "O eixo lento que a engrenagem gira. Ele fica em pé, em ângulo reto com o eixo do disco." }
  },
  controls: { n: { label: "Tamanho da engrenagem", options: { "12": "Pequena", "20": "Média", "30": "Grande" } } },
  readouts: { d: "Disco", g: "Engrenagem" },
  how: [
    "Observe o lugar onde a espiral passa sob a engrenagem. Enquanto o disco gira, a nervura ali desliza para fora, afastando-se do meio. Ela empurra o dente à frente dela, então a engrenagem gira devagar.",
    "A nervura é uma espiral, então em uma volta do disco ela anda para fora a distância entre duas voltas. Essa distância é a mesma que há entre dois dentes. Então uma volta do disco avança a engrenagem um dente. Quando a nervura chega ao fim externo, o início interno já chegou para pegar o dente seguinte.",
    "Uma engrenagem com mais dentes precisa de mais voltas do disco para dar uma volta inteira. Experimente a engrenagem pequena, depois a grande. Compare quantas voltas do disco cada uma precisa para uma volta da engrenagem."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Como no desenho, a espiral dá pouco mais de uma volta, então as duas pontas dela se sobrepõem onde um dente passa para o seguinte. O suporte, os mancais, os tamanhos e o número de dentes foram inventados. Brown mostra uma engrenagem; os outros dois tamanhos foram acrescentados para comparação.",
  values: { " turns": " voltas" },
  text: "Transmissão de movimento rotativo de um eixo a outro em ângulo reto. A rosca em espiral da roda de disco move a engrenagem de dentes retos, avançando-a a distância de um dente a cada revolução."
});
