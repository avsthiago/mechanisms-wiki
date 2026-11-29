M507.tr(270, {
  title: "Mancal antiatrito para polia",
  lede: "Uma corda puxa uma polia, e a polia precisa girar no eixo dela. Metal roçando em metal gasta esforço e se desgasta. Aqui a polia fica sobre um anel de pequenos roletes, então as superfícies rolam uma sobre a outra e não roçam.",
  alt: "Duas polias iguais lado a lado, com uma corda pendurada em cada uma. À esquerda, a polia é vista por fora, com uma placa redonda e parafusos em volta do meio. À direita, ela está cortada: seis pequenos roletes ficam num anel em volta do eixo.",
  parts: {
    pulley: { name: "Polia", note: "A roda grande por onde passa a corda. À direita, o cubo dela está cortado para você ver por dentro. A corda a faz girar." },
    rollers: { name: "Roletes", note: "Seis pequenos cilindros entre o eixo e a polia. Cada um gira no próprio eixo e também anda em volta do eixo da polia. Observe a faixa vermelha num rolete." },
    shaft: { name: "Eixo", note: "O pino grosso no meio que leva a polia. Ele fica preso à placa de trás." },
    rope: { name: "Corda", note: "Passa por cima de cada polia e pende dos dois lados. As marcas vermelhas mostram a rapidez com que ela anda." }
  },
  controls: { shaft: { label: "Eixo", options: { "0": "Preso e parado", "0.5": "Gira no mesmo sentido", "-0.5": "Gira no sentido contrário" } } },
  readouts: { p: "Polia", o: "Roletes em volta", s: "Roletes girando" },
  how: [
    "À esquerda você vê a polia por fora: uma placa redonda com parafusos, e a ponta do eixo no meio. À direita, a mesma polia está cortada. Entre o eixo e a roda há seis pequenos roletes.",
    "A corda gira a roda. O furo da roda rola sobre os roletes, e os roletes rolam sobre o eixo. Nada desliza. Um rolete anda em volta do eixo mais devagar do que a roda gira, e gira no próprio eixo mais rápido que a roda.",
    "Experimente as três opções para o eixo. Preso e parado, os roletes dão voltas em torno dele. Se o eixo também gira, os roletes dão voltas mais rápido ou mais devagar, mas nunca deslizam."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown mostra uma polia por fora e a mesma polia cortada, com uma corda em cada uma. A placa de trás e a base, as pontas do eixo, os parafusos, o número e o tamanho dos roletes e as velocidades foram inventados. Aqui os roletes não têm gaiola para mantê-los separados. Brown desenha as pontas das cordas pendendo; aqui elas seguem para fora da vista.",
  values: {},
  text: "Mancal antiatrito para uma polia."
});
