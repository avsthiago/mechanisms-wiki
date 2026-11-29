M507.tr(39, {
  title: "Sol e planeta",
  lede: "Uma haste empurrada para cima e para baixo por uma máquina gira um eixo sem parar, sem manivela. Uma engrenagem na ponta da haste rola em volta de uma engrenagem do eixo. O eixo dá duas voltas para cada volta que a engrenagem da haste dá em torno dele.",
  alt: "Duas engrenagens iguais engrenadas. A da esquerda, a engrenagem solar, está presa a um eixo com um volante de raios atrás dela. A da direita, a engrenagem planeta, está presa embaixo de uma haste comprida em pé. Um braço liga os centros das duas engrenagens. O alto da haste desliza numa guia em pé.",
  parts: {
    planet: { name: "Haste e engrenagem planeta", note: "A engrenagem está presa embaixo da haste, então nunca gira sozinha. Ela só se inclina um pouco quando a haste se inclina. O alto da haste desliza para cima e para baixo numa guia." },
    sun: { name: "Engrenagem solar", note: "Presa ao eixo do volante. A engrenagem planeta rola em volta dela e a move. Observe a faixa vermelha para contar as voltas." },
    arm: { name: "Braço", note: "Liga os centros das duas engrenagens. Ele gira livre no eixo e mantém a engrenagem planeta engrenada enquanto ela dá a volta." },
    fly: { name: "Volante", note: "Uma roda pesada no mesmo eixo da engrenagem solar. Ela mantém o eixo girando com suavidade entre os empurrões da haste." }
  },
  controls: { size: { label: "Engrenagem planeta", options: { same: "Igual ao sol", small: "Metade do tamanho" } } },
  readouts: { arm: "Braço", sun: "Engrenagem solar" },
  how: [
    "A haste sobe e desce, e a engrenagem dela é levada em volta da engrenagem solar. O braço mantém os dois centros juntos. A haste se inclina um pouco, mas a engrenagem dela nunca gira uma volta inteira.",
    "Pense na engrenagem planeta como se ficasse parada enquanto é levada em volta. Os dentes dela rolam sobre os dentes do sol como uma roda numa estrada curva. Uma volta completa leva o sol a girar uma vez. O rolar dos dentes soma mais uma volta. Então o sol dá duas voltas a cada volta do planeta.",
    "Observe os mostradores. Com engrenagens iguais, o sol dá duas voltas para cada volta do braço. Experimente Metade do tamanho e compare. A volta extra do rolamento agora é só de meia volta."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown mostra as duas engrenagens, o braço e a parte de baixo da haste. O anel com fendas em volta da engrenagem solar é desenhado aqui como um volante atrás das engrenagens. A guia no alto da haste, a placa e a base, os tamanhos e o número de dentes foram inventados. Num motor de verdade, a haste pende da ponta de um balancim, e não de uma guia reta. A escolha do tamanho do planeta foi acrescentada para mostrar de onde vem a segunda volta.",
  values: { " turns": " voltas" },
  text: "Movimento de sol e planeta. A engrenagem de dentes retos à direita, chamada de engrenagem planeta, é presa ao centro da outra, ou engrenagem solar, por um braço que mantém uma distância constante entre os centros delas. Isso foi usado como substituto da manivela num motor a vapor por James Watt, depois que o uso da manivela foi patenteado por outra parte. Cada revolução da engrenagem planeta, que está rigidamente presa à biela, dá duas à engrenagem solar, que está fixada por chaveta ao eixo do volante."
});
