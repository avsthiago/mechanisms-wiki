M507.tr(220, {
  title: "Manivelas deslocadas com ranhura",
  lede: "Dois eixos ficam lado a lado, sem estarem na mesma linha. Um pino numa manivela desliza para cima e para baixo numa ranhura da outra. O primeiro eixo gira sem variar, mas o segundo acelera e desacelera.",
  alt: "Dois eixos paralelos deslocados um do outro para o lado. Uma manivela curta no eixo mais perto leva um pino que fica na ranhura comprida de uma segunda manivela no eixo mais longe.",
  parts: {
    drive: { name: "Manivela motora", note: "Gira em velocidade constante e leva o pino em círculo." },
    driven: { name: "Manivela com ranhura", note: "Tem uma ranhura comprida. É empurrada pelo pino e gira mais depressa e mais devagar a cada volta." },
    pin: { name: "Pino da manivela", note: "Preso à manivela motora e livre para deslizar na ranhura. Observe a distância dele ao segundo eixo." }
  },
  controls: { gap: { label: "Distância entre os eixos", unit: " mm", presets: { 0: "Nenhuma", 14: "Pequena", 28: "Média", 40: "Grande" } } },
  readouts: { in: "Motora", out: "Movida", reach: "Alcance do pino" },
  how: [
    "Observe o pino vermelho. A manivela motora o leva em círculo. O pino fica na ranhura da segunda manivela, então empurra essa manivela junto.",
    "Enquanto o pino gira, ele desliza ao longo da ranhura. Perto do segundo eixo, ele tem só uma alavanca curta, e a segunda manivela balança depressa. Longe do eixo, a alavanca é comprida e a manivela gira devagar. Assim o segundo eixo acelera e desacelera a cada volta, enquanto o primeiro fica constante.",
    "Experimente o controle de distância. Sem distância, os eixos ficam na mesma linha e os dois giram na mesma velocidade. Depois experimente uma distância grande e veja a leitura Movida variar."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown desenha os eixos no ar, então nenhum mancal é desenhado. As duas manivelas ficam em camadas planas vizinhas, e o pino é comprido o bastante para atravessar a ranhura. Todos os tamanhos foram inventados. Brown mostra uma distância fixa, e o controle deslizante foi acrescentado.",
  values: {},
  text: "Os dois eixos de manivela são paralelos em direção, mas não estão na mesma linha. A revolução de qualquer um comunicará movimento ao outro com velocidade variável, pois o pino de uma manivela, trabalhando na ranhura da outra, muda continuamente de distância ao eixo desta última."
});
