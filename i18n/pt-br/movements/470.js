M507.tr(470, {
  title: "Martelo a vapor",
  lede: "Um martelo pesado pende de um pistão dentro de um cilindro a vapor. O vapor que entra sob o pistão levanta o martelo. Quando o vapor é solto, o martelo cai sobre o ferro quente e o achata.",
  alt: "Uma alta armação de ferro sobre duas pernas curvas, com um cilindro a vapor em cima. Uma haste desce do cilindro até um bloco pesado de martelo acima de uma bigorna. Um cano de vapor chega pela esquerda, e uma haste comprida à direita desce até uma alavanca manual.",
  parts: {
    cyl: { name: "Cilindro", note: "Fixo no alto da armação. É desenhado transparente para você ver o pistão dentro." },
    ham: { name: "Pistão e martelo", note: "O pistão, a haste e o bloco do martelo são uma peça só. O vapor a levanta, e o próprio peso a faz descer." },
    valve: { name: "Válvula de gaveta", note: "Um pequeno bloco na caixa de vapor, na frente do cilindro. Em cima, deixa o vapor entrar sob o pistão. Embaixo, deixa o vapor sair. Observe-a se mover logo antes de cada subida e de cada queda." },
    gear: { name: "Hastes da válvula e alavanca", note: "A alavanca embaixo, à direita, move a válvula pelas hastes compridas. O operário a move nos momentos certos." },
    work: { name: "Ferro quente", note: "A peça que está sendo forjada. Cada golpe a deixa um pouco mais fina e mais larga." }
  },
  speed: false,
  controls: { lift: { label: "Altura antes de soltar o vapor", presets: { "30": "Batida leve", "55": "Média", "85": "Golpe forte" } } },
  readouts: { st: "Vapor", bl: "Último golpe", wk: "Ferro" },
  closed: "Cilindro",
  how: [
    "Observe a válvula vermelha na frente do cilindro. Quando ela sobe, o vapor entra com força sob o pistão. O vapor empurra mais forte do que o martelo pesa, então o martelo sobe.",
    "Depois a válvula desce e o vapor escapa. Nada segura o martelo no alto agora, então ele cai livre, cada vez mais rápido, como uma pedra solta. Ele bate no ferro com toda a velocidade que ganhou na descida.",
    "Experimente uma batida leve, depois um golpe forte. Uma altura maior dá uma queda mais rápida e um golpe mais duro. Observe quanto o ferro fica mais fino a cada vez. Escolha Fechado para ver o cilindro como ele é por fora."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. O cilindro é desenhado transparente, e a caixa de vapor é mostrada como uma caixa simples com um bloco deslizante dentro. Num martelo de verdade, um operário move a alavanca; aqui o modelo a move quando o martelo bate e quando ele chega à altura escolhida. As hastes até a alavanca, o bloco da bigorna, o ferro quente e todos os tamanhos e pressões foram inventados. Os pontos azuis mostram o vapor: escuros quando novo, claros quando sai.",
  values: { "Coming in": "Entrando", "Going out": "Saindo", " m/s": " m/s", "None yet": "Nenhum ainda", " cm": " cm" },
  text: "Martelo a vapor. Cilindro fixo no alto e martelo preso à ponta de baixo da haste do pistão. O vapor, admitido alternadamente sob o pistão e deixado escapar, levanta e deixa cair o martelo."
});
