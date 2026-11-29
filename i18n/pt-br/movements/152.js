M507.tr(152, {
  title: "Elipsógrafo",
  lede: "Uma barra chata tem dois pinos que deslizam em duas ranhuras em ângulo reto, e um lápis preso à barra. Quando você gira a barra, o lápis desenha um oval, chamado elipse. Desenhistas usavam essa ferramenta para fazer ovais que um compasso não consegue.",
  alt: "Uma placa chata em forma de cruz, com uma ranhura reta em cada braço, apoiada numa prancha. Uma barra comprida e inclinada repousa sobre ela. Dois pinos da barra deslizam nas ranhuras, e um lápis vermelho perto da ponta de cima, à esquerda, desenha um oval escuro em volta da placa.",
  parts: {
    frame: { name: "Peça em cruz", note: "Uma placa em forma de cruz que não se mexe. Cada um dos dois braços tem uma ranhura reta, e as ranhuras se cruzam no meio." },
    bar: { name: "Barra transversal", note: "Uma barra chata que você gira. Ela se apoia na peça em cruz, e seus pinos ficam presos nas ranhuras." },
    stud: { name: "Pinos", note: "Dois pinos embaixo da barra. Um desliza na ranhura deitada e o outro na ranhura em pé, então cada um só pode andar em linha reta." },
    pin: { name: "Lápis", note: "O lápis vermelho está preso à barra, depois de um dos pinos. Observe o lápis. Ele deixa uma linha escura enquanto gira." }
  },
  controls: { e: { label: "Distância do lápis depois do pino", presets: { 30: "Perto", 60: "Meio", 105: "Longe" } } },
  readouts: { w: "Largura", h: "Altura", a: "Giro da barra" },
  how: [
    "Os dois pinos ficam em duas ranhuras que se cruzam em ângulo reto. A barra tem um comprimento fixo entre eles. Então, quando um pino desliza para o meio, o outro precisa deslizar para longe.",
    "O lápis está preso à barra, depois de um dos pinos. Quando a barra gira, os pinos deslizam para lá e para cá em linha reta, e o lápis percorre um oval. Ele é largo na direção da ranhura deitada e mais baixo na direção da ranhura em pé.",
    "Experimente Perto, depois Longe. Quanto mais perto do pino está o lápis, mais achatado fica o oval."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown mostra duas ranhuras em cada braço. O modelo tem uma em cada um, que é tudo de que os pinos precisam. A prancha embaixo da peça em cruz, a espessura da placa e da barra e todas as medidas foram inventadas. A linha é desenhada um pouco acima da prancha para poder ser vista. As outras posições do lápis foram acrescentadas para comparação.",
  values: {},
  text: "Um elipsógrafo. A barra transversal (mostrada em posição oblíqua) leva dois pinos que deslizam nas ranhuras da peça em cruz. Girando-se a barra transversal, um lápis preso a ela é levado a descrever uma elipse pelo movimento retilíneo dos pinos nas ranhuras."
});
