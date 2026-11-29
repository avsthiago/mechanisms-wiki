M507.tr(471, {
  title: "Martelo de ar de Hotchkiss",
  lede: "Uma manivela move um cilindro para cima e para baixo. O martelo pende de um pistão lá dentro, preso só por ar aprisionado. O ar age como uma mola, então o martelo é lançado para baixo com mais força do que só a manivela conseguiria empurrar.",
  alt: "Uma armação alta e estreita com o topo arredondado. Dentro, um cilindro curto desliza para cima e para baixo entre as laterais, movido por uma haste ligada a uma manivela atrás. Uma haste de um pistão no cilindro leva uma cabeça de martelo para baixo, sobre uma bigorna na base.",
  parts: {
    crank: { name: "Manivela e eixo", note: "Girada pela máquina. Move todo o resto." },
    cyl: { name: "Cilindro", note: "Desliza para cima e para baixo entre as laterais da armação. É cortado na frente para você ver o pistão e o ar." },
    ham: { name: "Pistão e martelo", note: "Nada o prende ao cilindro. Ele é segurado só pelo ar acima e abaixo do pistão. A cabeça do martelo fica na ponta da haste dele." },
    rod: { name: "Biela", note: "Liga a manivela à parte de trás do cilindro." },
    pin: { name: "Pino da manivela", note: "Observe-o dar a volta. Ele define onde o cilindro está, mas não onde o martelo está." }
  },
  speed: { label: "Velocidade da manivela" },
  readouts: { lo: "Ar embaixo", hi: "Ar em cima", bl: "Último golpe" },
  closed: "Cilindro",
  how: [
    "A manivela levanta e abaixa o cilindro. O martelo não está preso a ele. Um pequeno furo no meio da parede do cilindro deixa o ar entrar, e o pistão o fecha quando desliza por ele.",
    "Quando o cilindro sobe, o ar sob o pistão é comprimido e levanta o martelo como uma mola. Quando o cilindro desce rápido, o martelo fica para trás, então o ar acima do pistão é muito comprimido. Logo depois de a manivela passar pelo ponto mais baixo, esse ar se expande e joga o martelo na bigorna.",
    "Experimente uma manivela lenta: o martelo só vai junto e pousa de leve. Depois experimente uma rápida, e observe o ar acima do pistão e a velocidade do golpe. Escolha Fechado para ver o cilindro como ele é por fora."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. O cilindro é cortado na frente. O mancal de trás para o eixo da manivela, a base, a bigorna e todos os tamanhos foram inventados. O movimento é calculado a partir do peso do martelo e do empurrão do ar de cada lado do pistão, comprimido como numa bomba. Ele é desacelerado, e a mola de ar é ajustada para a velocidade lenta. Os pontos azuis mostram o ar: mais densos onde ele é comprimido.",
  values: { " atm": " atm", " m/s": " m/s", "None yet": "Nenhum ainda" },
  keep: ["atm"],
  text: "Martelo atmosférico de Hotchkiss; tira a força do seu golpe do ar comprimido. A cabeça do martelo, C, está presa a um pistão ajustado a um cilindro, B, o qual é ligado por uma haste, D, a uma manivela, A, no eixo motor rotativo. Quando o cilindro sobe, o ar que entra pelo furo e é comprimido abaixo do pistão e levanta o martelo. Quando o cilindro desce, o ar que entra pelo furo e é comprimido acima e fica armazenado para produzir o golpe pela sua expansão instantânea depois que a manivela e a biela passam do ponto morto inferior."
});
