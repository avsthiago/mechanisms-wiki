M507.tr(246, {
  title: "Pantógrafo",
  lede: "Quatro barras articuladas permitem copiar um desenho em outro tamanho. Você percorre o contorno com uma ponta e um lápis desenha a mesma forma, maior. Desenhistas o usam para aumentar ou diminuir plantas.",
  alt: "Quatro barras articuladas formam um losango. Uma barra comprida é presa a um ponto fixo no canto inferior esquerdo, e a outra leva um lápis na ponta superior esquerda. Uma ponta de traçar fica no canto esquerdo do losango. Uma estrela pequena é percorrida com a ponta e uma estrela maior é desenhada pelo lápis.",
  parts: {
    bars: { name: "Quatro barras", note: "Quatro barras ligadas por pinos formam um losango que pode mudar de forma. Os lados opostos sempre ficam paralelos." },
    fixed: { name: "Ponto fixo", note: "Um pino aparafusado na prancha. A armação toda gira em volta dele, e ele nunca se move." },
    slide: { name: "Corrediças", note: "Uma corrediça segura o ponto fixo e outra segura o lápis. Cada uma pode andar ao longo da sua barra para mudar o tamanho da cópia." },
    tracer: { name: "Ponta de traçar", note: "Você guia esta ponta pelo contorno que quer copiar. A linha escura mostra por onde ela já passou." },
    pencil: { name: "Lápis", note: "Observe a linha vermelha. Ela desenha a mesma forma da ponta de traçar, só que maior." }
  },
  controls: { k: { label: "Tamanho da cópia", options: { "1.5": "1,5 vez", "2": "2 vezes", "3": "3 vezes" } } },
  readouts: { k: "Tamanho da cópia", t: "Caminho da ponta", p: "Caminho do lápis" },
  how: [
    "Percorra a estrela pequena com a ponta de traçar. O lápis desenha a mesma estrela, maior, no lugar dele. A linha escura é por onde a ponta passou e a linha vermelha é o trabalho do lápis.",
    "As quatro barras sempre formam um losango com os lados opostos paralelos. Isso mantém o ponto fixo, a ponta de traçar e o lápis numa mesma linha reta. O lápis fica duas vezes mais longe do ponto fixo do que a ponta de traçar, então cada linha que ele desenha é duas vezes mais comprida.",
    "Deslize o ponto fixo e o lápis ao longo das barras para mudar isso. Experimente 1,5 vez, depois 3 vezes, e compare o tamanho da estrela vermelha com o da escura."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. A prancha, o papel, a estrela e a espessura das barras foram inventados. As barras são desenhadas com o comprimento justo para cada ajuste, e ficam em duas camadas para que as juntas girem. As corrediças andam sozinhas quando você escolhe um novo tamanho.",
  values: { " times": " vezes" },
  text: "Representa um pantógrafo para copiar, ampliar e reduzir plantas e outros desenhos. Um braço está preso ao ponto fixo C e gira nele. B é uma ponta de marfim para traçar, e A o lápis. Arranjado como mostrado, se percorrermos as linhas de uma planta com a ponta B, o lápis a reproduzirá no dobro do tamanho. Deslocando a corrediça presa ao ponto fixo C, e a corrediça que leva o lápis, ao longo de seus respectivos braços, a proporção em que a planta é traçada pode ser variada."
});
