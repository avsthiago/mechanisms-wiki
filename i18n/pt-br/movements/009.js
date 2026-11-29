M507.tr(9, {
  title: "Polias cônicas",
  lede: "Dois cones apontam para lados opostos e são ligados por uma só correia. Deslizar a correia ao longo deles muda a velocidade do cone de baixo aos poucos, sem saltos. Máquinas de fiar algodão usam isso para acelerar ou frear suavemente.",
  alt: "Dois cones compridos em eixos na horizontal, um sobre o outro, apontando para lados opostos. Uma correia plana cruzada os liga e pode deslizar ao longo deles.",
  parts: {
    drive: { name: "Cone de cima", note: "Girado por um motor em velocidade constante. Ele puxa a correia. Observe a faixa escura dele." },
    driven: { name: "Cone de baixo", note: "Aponta para o outro lado. A velocidade dele depende de onde a correia está ao longo dele." },
    belt: { name: "Correia", note: "Uma tira de couro fechada em volta, cruzada entre os cones. Ela pode deslizar ao longo deles, mas nunca muda de comprimento. Observe a marca vermelha dar a volta." }
  },
  controls: { pos: { label: "Posição da correia", presets: { "0": "Lenta", "50": "Média", "100": "Rápida" } } },
  readouts: { in: "Cima", out: "Baixo" },
  how: [
    "O cone de cima gira em velocidade constante e puxa a correia. A correia é cruzada, então gira o cone de baixo para o outro lado. Onde o cone de cima é grosso, o de baixo é fino.",
    "A cada volta de um cone, a correia dá uma volta nele. Na Rápida, a correia fica onde o cone de cima é grosso e o de baixo é fino. Assim o cone de baixo gira mais rápido que o de cima.",
    "Uma só correia precisa servir em todos os pontos ao longo dos cones. Uma correia cruzada mantém o mesmo comprimento se os dois tamanhos somarem sempre o mesmo valor. Cones retos fazem exatamente isso. Experimente Lenta, depois arraste devagar até Rápida, e observe a velocidade de baixo subir enquanto a correia fica esticada."
  ],
  note: "Este modelo foi refeito a partir do desenho e da descrição de Brown. Os tamanhos e a armação foram inventados, e o cone de cima é tomado como o motor. O desenho de Brown mostra a correia de lado, então não dá para saber se ela é cruzada. Aqui ela é cruzada, porque assim cones retos mantêm a correia exatamente do mesmo comprimento. Com uma correia aberta, cones retos a deixariam um pouco frouxa no meio. Sistemas de cones de verdade têm um garfo para empurrar a correia; ele foi deixado de fora.",
  text: "Polias cônicas para o mesmo fim da 8. Este movimento é usado em máquinas de algodão e em todas as máquinas que precisam funcionar com velocidade gradualmente aumentada ou diminuída."
});
