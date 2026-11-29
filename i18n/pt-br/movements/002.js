M507.tr(2, {
  title: "Polias e correia cruzada",
  lede: "Duas polias são ligadas por uma correia que se cruza sozinha entre elas. O cruzamento faz a polia de cima girar para o lado contrário ao da polia de baixo. É um jeito simples de fazer um eixo girar ao contrário.",
  alt: "Duas polias com raios, uma sobre a outra, ligadas por uma correia plana que se cruza entre elas. A polia de baixo move e a de cima gira para o outro lado.",
  parts: {
    drive: { name: "Polia motora", note: "A polia de baixo. Um motor gira o eixo dela, e ela puxa a correia." },
    driven: { name: "Polia movida", note: "A polia de cima. A correia a faz girar para o lado contrário. Observe o raio escuro para ver a velocidade dela." },
    belt: { name: "Correia", note: "Uma tira de couro fechada em volta, cruzada entre as polias. Cada metade ganha meia torção, então o mesmo lado sempre toca as polias. Observe a marca vermelha dar a volta." },
    shaft: { name: "Eixos", note: "Cada polia é presa a um eixo. Os eixos giram em mancais na armação atrás." }
  },
  controls: { size: { label: "Tamanho da polia de cima", options: { "0.5": "Metade", "1": "Igual", "2": "O dobro" } } },
  readouts: { in: "Polia de baixo", out: "Polia de cima" },
  how: [
    "A correia sai da polia de baixo por um lado e chega à polia de cima pelo outro. Por isso ela puxa a polia de cima para o lado contrário. As duas metades da correia se esfregam onde se cruzam.",
    "A correia não escorrega, então as duas bordas andam tão rápido quanto a correia. Uma polia com o dobro da largura gira na metade da velocidade.",
    "Experimente a polia de cima com metade do tamanho, depois com o dobro. Observe onde a correia se cruza. O cruzamento fica mais perto da polia menor."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Os tamanhos, a distância entre os eixos e a armação atrás foram inventados. Brown desenha as duas polias do mesmo tamanho; os outros dois tamanhos foram acrescentados para mostrar a mudança de velocidade. O texto dele também descreve três polias e duas correias para fazer um eixo girar nos dois sentidos; isso não aparece aqui.",
  text: "Difere da 1 pela troca da correia aberta por uma cruzada. Neste caso o sentido de rotação das polias fica invertido. Dispondo três polias lado a lado no eixo a ser movido, a do meio fixa e as outras duas soltas sobre ele, e usando ao mesmo tempo uma correia aberta e uma cruzada, é possível inverter o sentido do referido eixo sem parar nem inverter o motor. Uma correia correrá sempre sobre a polia fixa, e a outra sobre uma das polias soltas. O eixo será movido num sentido ou no outro, conforme a correia aberta ou a cruzada esteja sobre a polia fixa."
});
