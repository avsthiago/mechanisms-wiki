M507.tr(1, {
  title: "Polias e correia aberta",
  lede: "Uma correia passa por duas rodas chamadas polias. Quando uma polia gira, a correia arrasta a outra junto. As duas giram para o mesmo lado, e os eixos podem ficar bem longe um do outro.",
  alt: "Duas polias com raios, uma sobre a outra, ligadas por uma correia plana que sobe reta pelos dois lados. A polia de baixo move e a de cima acompanha.",
  parts: {
    drive: { name: "Polia motora", note: "A polia de baixo. Um motor gira o eixo dela, e ela puxa a correia." },
    driven: { name: "Polia movida", note: "A polia de cima. A correia a faz girar. Observe o raio escuro para ver a velocidade dela." },
    belt: { name: "Correia", note: "Uma tira de couro fechada em volta. Ela agarra nas polias e não escorrega. Observe a marca vermelha dar a volta." },
    shaft: { name: "Eixos", note: "Cada polia é presa a um eixo. Os eixos giram em mancais na armação atrás." }
  },
  controls: { size: { label: "Tamanho da polia de cima", options: { "0.5": "Metade", "1": "Igual", "2": "O dobro" } } },
  readouts: { in: "Polia de baixo", out: "Polia de cima" },
  how: [
    "A polia de baixo gira e puxa a correia junto. A correia sobe por um lado e desce pelo outro. Ela arrasta a polia de cima para o mesmo lado.",
    "A correia não escorrega, então as duas bordas andam tão rápido quanto a correia. Uma polia com o dobro da largura precisa girar na metade da velocidade para acompanhar.",
    "Experimente a polia de cima com metade do tamanho, depois com o dobro. Compare a velocidade dela com a da polia de baixo a cada vez."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Os tamanhos, a distância entre os eixos e a armação atrás foram inventados. Brown desenha as duas polias do mesmo tamanho; os outros dois tamanhos foram acrescentados para mostrar a mudança de velocidade. Uma correia de verdade estica e escorrega um pouco, então a polia de cima perderia algumas voltas.",
  text: "Ilustra a transmissão de força por polias simples e uma correia aberta. Neste caso as duas polias giram no mesmo sentido."
});
