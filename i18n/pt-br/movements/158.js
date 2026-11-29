M507.tr(158, {
  title: "Pedal e disco",
  lede: "Uma tábua para o pé, chamada pedal, é pressionada e solta de novo. Uma haste a liga a um pino num disco pesado, e o pino arrasta o disco, que gira sem parar. Assim, um pé que só sobe e desce consegue manter uma roda girando, como numa máquina de costura antiga ou num torno de oleiro.",
  alt: "Um disco redondo e grande num eixo, preso por um suporte atrás dele. Um pino perto da borda do disco leva uma haste fina que desce inclinada até uma tábua comprida. A tábua tem uma dobradiça num bloco à direita e a ponta livre sai para a esquerda.",
  parts: {
    treadle: { name: "Pedal", note: "Uma tábua comprida com dobradiça na ponta da direita. O pé pressiona a ponta livre, à esquerda, e a tábua balança para cima e para baixo." },
    rod: { name: "Biela", note: "Uma barra fina do pedal até o pino do disco. Ela fica inclinada para um lado e depois para o outro, enquanto o disco gira." },
    pin: { name: "Pino da manivela", note: "O pino na face do disco. Ele anda num círculo. Observe." },
    disc: { name: "Disco", note: "Uma placa redonda e pesada num eixo. A listra escura mostra quanto ele já girou. O peso o mantém em movimento nos dois momentos em que a haste não consegue girá-lo." }
  },
  controls: { r: { label: "Distância do pino ao meio", presets: { 30: "Perto", 45: "Médio", 75: "Longe", 106: "Bem longe" } } },
  readouts: { t: "Pedal", s: "Balanço", n: "Disco" },
  how: [
    "O pino anda num círculo. A haste puxa a ponta do pedal para cima e a empurra para baixo, então a tábua balança na dobradiça. Uma volta do disco faz uma descida e uma subida.",
    "No alto e no fundo de cada movimento, a haste aponta direto para o meio do disco. Aí empurrar ao longo da haste não consegue girar o disco, então o próprio peso do disco o leva adiante. É por isso que o disco é pesado.",
    "Experimente Perto, depois Médio, depois Longe. Um pino perto do meio faz o pedal balançar só um pouco. Um pino bem longe faz o pedal balançar muito. Observe a leitura do balanço."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. No modelo, o controle de velocidade gira o disco e o pedal o segue, o que dá o mesmo movimento de um pé movendo o pedal. Um pé de verdade precisaria do peso do disco para passar pelos dois pontos mortos. O suporte, o eixo, a base, o bloco da dobradiça, os pinos e todas as medidas foram inventados.",
  values: { " turns": " voltas" },
  text: "O movimento curvilíneo alternado do pedal dá movimento circular ao disco. Uma manivela pode ser colocada no lugar do disco."
});
