M507.tr(122, {
  title: "Duas engrenagens com manivela e uma barra",
  lede: "Duas engrenagens de tamanhos diferentes giram juntas. Um pino curto em cada uma empurra uma haste, e as duas hastes empurram um elo em pé. Uma barra presa ao meio desse elo desliza de um lado para o outro. Os cursos dela não são todos do mesmo tamanho, porque os dois pinos puxam juntos em alguns momentos e um contra o outro em outros.",
  alt: "Uma roda dentada grande em cima de outra menor, engrenadas. Cada uma tem um pino perto da borda. Uma haste vai de cada pino até as pontas de um elo em pé, à direita. Uma barra presa ao meio do elo sai para a direita.",
  parts: {
    drive: { name: "Engrenagem motora", note: "A engrenagem maior, em cima. Ela faz a engrenagem movida girar e tem um pino perto da borda que empurra uma haste." },
    driven: { name: "Engrenagem movida", note: "A engrenagem menor. Ela gira mais rápido e para o outro lado. O pino dela empurra a segunda haste. Observe a listra vermelha." },
    link: { name: "Pinos de manivela, bielas e elo", note: "Um pino de manivela em cada engrenagem move uma biela. As duas bielas seguram as pontas de um elo em pé, que balança quando elas empurram." },
    bar: { name: "Barra deslizante", note: "Ela está presa ao meio do elo e só consegue deslizar para os lados, entre duas guias. A faixa vermelha mostra quanto ela andou." }
  },
  controls: { wr: { label: "Pino na engrenagem movida", options: { "12": "Perto do centro", "18": "No meio", "24": "Perto da borda" } } },
  readouts: { up: "Engrenagem motora", lo: "Engrenagem movida", bar: "Barra" },
  how: [
    "Gire as engrenagens e os dois pinos andam em círculos. Cada pino empurra a sua haste, e as duas hastes balançam o elo em pé. A barra presa ao meio do elo não consegue balançar, então desliza de um lado para o outro.",
    "As engrenagens têm tamanhos diferentes, então não dão uma volta cada uma ao mesmo tempo. O pino da engrenagem movida ganha um pouco de vantagem sobre o outro a cada volta. Por isso os pinos se encontram de um jeito novo a cada vez, e os cursos da barra mudam de tamanho. São precisas várias voltas até o desenho se repetir.",
    "Experimente as três posições do pino na engrenagem movida. Observe como os cursos da barra ficam maiores ou menores."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. A placa atrás das engrenagens, a base, as guias da barra, o número de dentes, o comprimento das hastes e do elo e a espessura de cada peça foram inventados. Os pinos foram colocados mais perto dos centros do que no desenho, para que as hastes nunca travem durante uma volta inteira. A escolha da posição do pino foi acrescentada para mostrar o que ela muda.",
  text: "A rotação das duas engrenagens de dentes retos, com pinos de manivela presos a elas, produz um deslocamento alternado e variável da barra horizontal."
});
