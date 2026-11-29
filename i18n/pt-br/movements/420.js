M507.tr(420, {
  title: "Martelo de sino",
  lede: "Um puxão num arame balança um martelo contra um sino. Uma mola embaixo do martelo o levanta depois, afastando-o. Com o martelo longe do metal, o sino pode continuar tocando.",
  alt: "Um martelo num braço curto gira numa placa em pé presa a uma base de madeira. Um arame vai de uma pequena manivela, abaixo do pino, para a esquerda. Uma mola de lâmina curva sobe da base, sob o braço do martelo. Um sino pende à direita, de uma viga.",
  parts: {
    hammer: { name: "Martelo", note: "Balança num pino. A cabeça bate na lateral do sino, perto da borda. Observe a face vermelha que bate no sino." },
    spring: { name: "Mola", note: "Uma tira curva de aço flexível sob o braço do martelo. Ela empurra o martelo para cima e para longe do sino." },
    wire: { name: "Arame de puxar", note: "Amarrado a uma pequena manivela abaixo do pino. Um puxão forte lança o martelo contra o sino." },
    bell: { name: "Sino", note: "Pende de uma viga. Toca por muito tempo se nada encostar nele." }
  },
  controls: { k: { label: "Força da mola", presets: { "1.5": "Fraca demais", "8": "Como no desenho", "20": "Dura demais" } } },
  readouts: { gap: "Folga até o sino", ring: "Sino tocando" },
  how: [
    "A cada poucos segundos o arame leva um puxão forte. O martelo voa contra o sino e bate nele. Depois ele quica de volta, e a mola o segura um pouco longe.",
    "Um sino toca porque o metal dele continua tremendo depois da batida. Qualquer coisa encostada nele para o tremor, como uma mão sobre uma taça que toca. O martelo é pesado e o peso o puxa para o sino. A mola o segura no alto, para a cabeça não ficar deitada sobre o metal.",
    "Experimente uma mola fraca. O martelo afunda sobre o sino, e o som morre na hora. Experimente uma mola dura. O puxão já não basta para chegar ao sino. A mola como no desenho deixa o martelo bater e sair."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown não diz como o arame é puxado; aqui ele leva um puxão forte a cada três segundos. A viga de que o sino pende, o batente acima do martelo, os pesos e a força do puxão foram inventados. O toque é mostrado por ondas que somem quando o sino fica quieto.",
  text: "Arranjo de martelo para bater em sinos. Uma mola embaixo do martelo o levanta, afastando-o do sino depois da batida, e assim impede que ele interfira na vibração do metal do sino."
});
