M507.tr(374, {
  title: "Pedal, correia e excêntrico",
  lede: "Um pedal de pé balança para cima e para baixo. Uma correia o liga a um disco fora do centro, chamado excêntrico, num eixo. O eixo gira sem parar. Um volante pesado no eixo o mantém girando nos pontos mortos.",
  alt: "Um pedal comprido e afilado gira em torno da ponta da direita. Um pequeno rolete nele é ligado, por uma correia sem fim, a um disco grande montado fora do centro num eixo acima. Um círculo pontilhado mostra onde o disco estará meia volta depois. Um volante pesado fica atrás do disco.",
  parts: {
    shaft: { name: "Eixo e volante", note: "O eixo gira. O volante pesado nele leva o giro adiante nos pontos em que o pedal não puxa." },
    ecc: { name: "Excêntrico", note: "Um disco grande preso fora do centro no eixo. A listra vermelha mostra que ele gira. O círculo pontilhado é onde o disco estará meia volta depois." },
    band: { name: "Correia sem fim", note: "Um laço fechado que dá a volta no disco e no rolete. Está sempre esticada, então tem sempre o mesmo comprimento." },
    treadle: { name: "Pedal", note: "O pedal de pé. Ele balança em torno de um pino na ponta da direita." },
    roller: { name: "Rolete", note: "Uma roda pequena no pedal que segura a ponta de baixo da correia." }
  },
  controls: { throw: { label: "Quanto o disco é fora do centro", presets: { "15": "Pouco", "33": "Como no desenho", "50": "Muito" } } },
  readouts: { a: "Pedal", y: "Ponta do pé" },
  speed: { label: "Velocidade do eixo" },
  how: [
    "Observe o disco grande. Ele é preso no eixo longe do meio dele, então, quando o eixo gira, o meio do disco anda em círculo. O círculo pontilhado mostra o disco meia volta depois.",
    "A correia é um laço fechado de comprimento fixo. Ela fica esticada em volta do disco e do rolete. Então, quando o disco sobe, o rolete é puxado para cima. Quando o disco desce, o rolete é empurrado para baixo. Por isso o pedal balança.",
    "Numa oficina de verdade é o contrário: um pé empurra o pedal e a correia gira o eixo. Onde o pedal e a correia ficam alinhados, o empurrão não tem efeito de giro, e o volante segue em frente. Experimente um desvio pequeno, depois um grande, e veja quanto o pedal balança."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Aqui o eixo é girado e o pedal o acompanha, o que dá o mesmo movimento de um pé empurrando. O volante, os suportes e os tamanhos foram inventados. A correia aparece esticada e não escorrega.",
  values: {},
  text: "Movimento rotativo de um eixo a partir de um pedal, por meio de uma correia sem fim que vai de um rolete no pedal a um excêntrico no eixo."
});
