M507.tr(5, {
  title: "Correia com polia esticadora",
  lede: "Duas polias são ligadas por uma correia um pouco frouxa demais. Uma polia pequena numa alavanca pode ser pressionada contra ela. Pressionada, ela estica a correia e a polia de cima gira. Solta, a correia fica frouxa e a polia de cima para.",
  alt: "Duas polias com raios, uma sobre a outra, ligadas por uma correia plana aberta. À esquerda, uma polia pequena numa alavanca com cabo empurra a correia para dentro.",
  parts: {
    drive: { name: "Polia motora", note: "A polia de baixo. Um motor a mantém girando o tempo todo." },
    driven: { name: "Polia movida", note: "A polia de cima. Ela só gira quando a correia está esticada. Observe o raio escuro dela." },
    jockey: { name: "Polia esticadora", note: "Uma polia pequena numa alavanca. Empurre o cabo e ela pressiona a correia para dentro. Observe como ela recolhe a folga da correia." },
    belt: { name: "Correia", note: "Uma tira de couro fechada em volta. Ela é um pouco comprida demais para ficar esticada sozinha. Observe a marca vermelha dar a volta." }
  },
  controls: { press: { label: "Empurrar o cabo", presets: { "0": "Soltar", "0.5": "Até a metade", "1": "Todo para dentro" } } },
  readouts: { in: "Polia de baixo", out: "Polia de cima", belt: "Correia" },
  how: [
    "A polia de baixo puxa a correia, e a correia puxa a polia de cima. Isso só funciona se a correia agarrar nas duas polias. Uma correia frouxa desliza sobre elas.",
    "A correia é feita um pouco comprida demais. Quando a polia pequena é pressionada, ela dobra a correia para dentro e recolhe o comprimento a mais. Agora a correia fica esticada e agarra. Quando é solta, o comprimento a mais fica pendurado frouxo do outro lado.",
    "Experimente soltar, depois até a metade, depois todo para dentro. Na metade, a correia ainda está um pouco frouxa e escorrega, então a polia de cima gira devagar. Observe a barriga do lado direito diminuir enquanto a velocidade sobe."
  ],
  note: "Este modelo foi refeito a partir do desenho e da descrição de Brown. Os tamanhos, a armação e a alavanca que segura a polia pequena foram inventados. Brown não mostra onde a alavanca gira. Uma correia frouxa de verdade cai dos dois lados; aqui toda a folga aparece do lado direito.",
  values: { "Tight": "Esticada", "Slipping": "Escorregando", "Slack": "Frouxa" },
  text: "Parecida com a 1, com o acréscimo de uma polia esticadora móvel, B. Quando essa polia é pressionada contra a correia para recolher a folga, a correia transmite o movimento de uma das polias maiores à outra; mas quando ela não está pressionada, a correia fica tão frouxa que não transmite movimento."
});
