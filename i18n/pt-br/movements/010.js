M507.tr(10, {
  title: "Polias cônicas curvas",
  lede: "Dois cones curvos apontam para lados opostos e são ligados por uma só correia. O de cima é côncavo, o de baixo é abaulado. Deslizar a correia ao longo deles muda a velocidade de baixo suavemente, e a correia fica igualmente esticada em todo lugar.",
  alt: "Dois cones curvos compridos em eixos na horizontal, um sobre o outro, apontando para lados opostos. O de cima tem as laterais côncavas, o de baixo as laterais abauladas. Uma correia plana aberta os liga e pode deslizar ao longo deles.",
  parts: {
    drive: { name: "Cone de cima", note: "As laterais dele são côncavas. Um motor o gira em velocidade constante, e ele puxa a correia. Observe a faixa escura dele." },
    driven: { name: "Cone de baixo", note: "As laterais dele são abauladas. A velocidade dele depende de onde a correia está ao longo dele." },
    belt: { name: "Correia", note: "Uma tira de couro fechada em volta, não cruzada. Ela pode deslizar ao longo dos cones, mas nunca muda de comprimento. Observe a marca vermelha dar a volta." }
  },
  controls: { pos: { label: "Posição da correia", presets: { "0": "Lenta", "50": "Média", "100": "Rápida" } } },
  readouts: { in: "Cima", out: "Baixo" },
  how: [
    "O cone de cima gira em velocidade constante e puxa a correia. A correia gira o cone de baixo para o mesmo lado. Onde o cone de cima é grosso, o de baixo é fino.",
    "A cada volta de um cone, a correia dá uma volta nele. Na Rápida, a correia fica onde o cone de cima é grosso e o de baixo é fino, então o cone de baixo gira mais rápido. Na Lenta ele gira mais devagar.",
    "Uma correia que não é cruzada precisa de um pouco mais de comprimento entre uma polia grande e uma pequena. Por isso os dois tamanhos não podem simplesmente somar o mesmo valor em todo lugar. No meio, onde os cones têm tamanhos mais próximos, eles precisam ser um pouco mais gordos. É por isso que as laterais são curvas. Experimente Lenta, Média e Rápida. A correia fica igualmente esticada em todo lugar."
  ],
  note: "Este modelo foi refeito a partir do desenho e da descrição de Brown. Os tamanhos e a armação foram inventados, e o cone de cima é tomado como o motor. Brown não dá as curvas. Aqui a curva de cima foi escolhida para parecer com o desenho dele. A curva de baixo foi então calculada a partir do comprimento exato de uma correia aberta, para a correia ter o mesmo comprimento em todo lugar. O abaulado dela saiu dessa conta, e não de copiar o desenho. Sistemas de cones de verdade têm um garfo para empurrar a correia; ele foi deixado de fora.",
  text: "É uma modificação da 9, sendo as polias de formato diferente."
});
