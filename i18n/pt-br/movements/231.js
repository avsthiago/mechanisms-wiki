M507.tr(231, {
  title: "Elo de arrasto",
  lede: "Duas manivelas em eixos separados são ligadas por um elo. Quando um eixo gira, o elo arrasta a outra manivela por uma volta inteira. O segundo eixo gira mais depressa e mais devagar do que o primeiro.",
  alt: "Dois eixos paralelos lado a lado, mas fora de linha. Cada um leva uma manivela, e um elo comprido liga as pontas das duas manivelas.",
  parts: {
    drive: { name: "Manivela motora", note: "Presa ao primeiro eixo, que gira em velocidade constante." },
    link: { name: "Elo", note: "Uma barra que liga as pontas das duas manivelas. Ela puxa a segunda manivela em volta." },
    driven: { name: "Manivela movida", note: "Presa ao segundo eixo. Gira a volta inteira, mas não em velocidade constante." },
    pin: { name: "Pinos", note: "Seguram o elo nas manivelas. Observe eles darem a volta." }
  },
  controls: { gap: { label: "Distância entre os eixos", unit: " mm", presets: { 0: "Nenhuma", 15: "Pequena", 25: "Média", 40: "Grande" } } },
  readouts: { in: "Motora", out: "Movida" },
  how: [
    "Gire o primeiro eixo e observe o elo. Ele está amarrado à ponta de cada manivela, então, quando um pino anda em volta, o outro precisa acompanhar. A segunda manivela é arrastada junto, uma volta inteira a cada vez.",
    "Os dois eixos ficam lado a lado, fora de linha. Então o elo puxa a segunda manivela num ângulo que muda. Quando o puxão é quase ao longo da manivela, ela gira devagar. Quando o puxão é de lado, ela gira depressa. A leitura Movida sobe e desce, enquanto a leitura Motora fica igual.",
    "Experimente o controle de distância. Sem distância, os eixos ficam em linha e os dois giram na mesma velocidade. Quanto maior a distância, mais o segundo eixo acelera e desacelera."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown desenha os eixos no ar, então nenhum mancal é desenhado. As manivelas e o elo ficam em camadas planas separadas para passarem uma pela outra, e os pinos são compridos para ligá-los. Todos os comprimentos foram inventados, escolhidos para que as duas manivelas possam dar a volta inteira. Brown mostra uma distância fixa, e o controle deslizante foi acrescentado.",
  values: {},
  text: "Movimento de elo de arrasto. O movimento circular é transmitido de uma manivela à outra."
});
