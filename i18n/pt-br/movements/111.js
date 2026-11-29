M507.tr(111, {
  title: "Parafuso diferencial",
  lede: "Um parafuso oco gira numa porca fixa. Um parafuso mais fino, com roscas mais finas, fica dentro dele e não consegue girar. O bloco na ponta de baixo do parafuso fino desce um passo minúsculo a cada volta do cabo. Isso dá um movimento muito fino e muito forte, como num micrômetro.",
  alt: "Um parafuso grosso vertical com um cabo em cruz no alto gira numa porca fixa. Um parafuso mais fino, com roscas mais finas, sai da ponta de baixo dele e leva um bloco vermelho, preso ao lado de um suporte vertical.",
  parts: {
    handle: { name: "Cabo", note: "Uma barra em cruz com bolas nas pontas, presa ao parafuso oco. Gire-o e o parafuso oco gira junto." },
    outer: { name: "Parafuso oco", note: "Um parafuso grosso com um furo pelo meio. A rosca de fora corre na porca fixa, então ele desce enquanto gira. O parafuso mais fino está dentro dele." },
    inner: { name: "Parafuso interno", note: "Um parafuso mais fino dentro do oco. Ele não consegue girar, então é puxado pelo parafuso oco, mas também desliza um pouco de volta por dentro dele." },
    die: { name: "Matriz", note: "O bloco na ponta do parafuso interno. Desliza por um suporte vertical, então não consegue girar. Observe como ele anda pouco." }
  },
  controls: { inner: { label: "Rosca interna", options: { "11": "Quase igual", "10": "Parecida", "8": "Diferente", "6": "Bem diferente" } } },
  readouts: { t: "Cabo", o: "Parafuso oco", d: "Matriz" },
  values: { " turns": " voltas" },
  how: [
    "Gire o cabo. O parafuso oco gira na porca fixa e desce, um passo da rosca a cada volta. O parafuso fino por dentro não consegue girar, então é levado junto.",
    "Mas o parafuso fino está rosqueado no oco. Conforme o oco gira, o fino é enrolado de volta por dentro dele, um passo da sua rosca mais fina a cada volta. A matriz desce o passo grande e depois sobe o passo pequeno. O que sobra é a diferença, que é minúscula.",
    "Um movimento minúsculo a cada volta completa do cabo quer dizer que o cabo consegue empurrar com muita força. Experimente Quase igual, depois Bem diferente. Observe a matriz e a sua leitura."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. A porca e seu suporte, a base, a guia da matriz, o cabo, as medidas e os espaçamentos das roscas foram inventados. As duas roscas correm no mesmo sentido, porque é isso que faz o movimento ser a diferença dos dois passos. O cabo gira para um lado e volta para o curso ficar na tela. A rosca por dentro do parafuso oco foi deixada de fora, e a parte do parafuso fino que fica dentro do oco está escondida. As quatro roscas internas foram acrescentadas para comparação.",
  text: "Parafuso micrométrico. Pode-se obter grande força com este dispositivo. As roscas têm passos diferentes e correm em sentidos diferentes, e por isso uma matriz ou porca ajustada ao parafuso interno, menor, percorreria apenas a diferença entre os passos a cada volta do parafuso oco externo numa porca."
});
