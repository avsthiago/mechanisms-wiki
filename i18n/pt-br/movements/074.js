M507.tr(74, {
  title: "Engrenagem cônica com dentes em parte",
  lede: "Uma engrenagem com dentes em só uma parte da borda gira duas outras engrenagens, uma depois da outra. Cada uma gira por um tempo e depois espera. As duas giram em sentidos opostos, então o mesmo movimento constante dá um anda-e-para nos dois sentidos.",
  alt: "Duas engrenagens cônicas se encaram numa linha de eixo horizontal, uma à esquerda e outra à direita. Embaixo delas, num eixo em pé, há uma engrenagem cônica com dentes em só metade da borda. A metade com dentes engrena com a engrenagem da direita, e a metade lisa passa por baixo da engrenagem da esquerda.",
  parts: {
    drive: { name: "Engrenagem com dentes em parte", note: "Gira o tempo todo. Só uma parte da borda tem dentes, e o resto é liso, cortado. Observe o dente vermelho: ele é o primeiro a morder." },
    left: { name: "Engrenagem da esquerda", note: "Gira só enquanto a parte com dentes passa por baixo dela. No resto do tempo, fica parada." },
    right: { name: "Engrenagem da direita", note: "Recebe a parte com dentes meia volta depois da engrenagem da esquerda. Ela gira no sentido contrário." }
  },
  controls: { k: { label: "Dentes na engrenagem de baixo", options: { third: "Um terço", half: "Metade", two: "Dois terços" } } },
  readouts: { in: "Engrenagem motora", l: "Engrenagem da esquerda", r: "Engrenagem da direita" },
  how: [
    "A engrenagem de baixo gira sem parar. Só uma parte da borda tem dentes. Enquanto a parte com dentes passa por baixo da engrenagem da direita, ela gira. Quando a parte com dentes chega à engrenagem da esquerda, esta gira e a da direita para.",
    "As duas engrenagens dos lados tocam a de baixo em lados opostos dela. Ali, a borda se move para um lado sob a engrenagem da direita e para o outro sob a da esquerda. Por isso as duas engrenagens giram em sentidos opostos. Uma engrenagem que não está sendo movida fica parada por um pouco de atrito no eixo dela.",
    "O primeiro dente encontra a engrenagem que espera um pouco antes do meio do engrenamento, e o último a solta um pouco depois. Então cada engrenagem gira um pouco mais do que a parte com dentes sozinha sugere. Experimente Um terço, depois Dois terços. Observe quando as duas engrenagens descansam e quando as duas giram ao mesmo tempo."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. O suporte, os tamanhos e o número de dentes foram inventados. As outras quantidades de dentes foram acrescentadas para comparar. As engrenagens paradas são seguradas pelo atrito nos eixos, não por uma trava. Uma engrenagem de verdade com dentes em parte costuma ter o primeiro dente aparado ou um aro de trava, para começar com mais suavidade. Aqui, o primeiro dente põe a engrenagem que espera em movimento, na velocidade total, de uma vez.",
  text: "Um movimento rotativo intermitente uniforme em sentidos opostos é dado às engrenagens cônicas A e B por meio da engrenagem cônica mutilada C."
});
