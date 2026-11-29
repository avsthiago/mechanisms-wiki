M507.tr(119, {
  title: "Cremalheira sem fim",
  lede: "Uma engrenagem pequena gira sem parar para o mesmo lado, e a barra comprida ao lado dela desliza para a direita e depois volta para a esquerda. A engrenagem corre pelo alto da barra, dá a volta na ponta e volta por baixo. É um jeito de transformar um giro constante em um empurra e puxa de vai e vem.",
  alt: "Uma barra chata e comprida com pontas arredondadas tem dentes em toda a borda. Fica entre uma viga de cima e uma de baixo, com uma haste saindo de cada ponta. Uma engrenagem pequena se encaixa nos dentes de cima da barra. O eixo dela passa por uma ranhura comprida numa barra vertical.",
  parts: {
    pinion: { name: "Pinhão", note: "A engrenagem pequena. Gira para o mesmo lado o tempo todo. Observe a faixa vermelha para contar as voltas." },
    rack: { name: "Cremalheira sem fim", note: "Uma barra comprida com dentes em toda a borda e uma haste saindo de cada ponta. Desliza para a esquerda e para a direita em dois suportes. Não consegue girar." },
    bar: { name: "Barra com ranhura", note: "Fica parada. O eixo do pinhão desliza para cima e para baixo na ranhura dela, então o pinhão pode passar do alto da cremalheira para o fundo." },
    crank: { name: "Manivela", note: "O cabo que gira o pinhão. Numa máquina de verdade, um motor faria isso." }
  },
  controls: { dir: { label: "O pinhão gira", options: { ccw: "No sentido anti-horário", cw: "No sentido horário" } } },
  readouts: { turns: "Pinhão", pos: "Barra" },
  values: { " turns": " voltas" },
  how: [
    "Gire a manivela e a engrenagem pequena, chamada pinhão, gira com ela. Ela se encaixa nos dentes ao longo do alto da cremalheira. Pelo alto, ela empurra a cremalheira para um lado.",
    "Na ponta da cremalheira, o pinhão rola pela ponta curva. Seu eixo desliza pela ranhura até o lado de baixo. Por baixo, o mesmo giro empurra a cremalheira para o outro lado. O pinhão nunca muda de sentido, mas a cremalheira vai e volta. Uma haste em cada ponta a mantém andando em linha reta.",
    "Experimente No sentido anti-horário, depois No sentido horário. Veja para que lado a barra anda enquanto o pinhão está no trecho de cima."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. A manivela, os dois suportes, a viga de cima, a base e todas as medidas e números de dentes foram inventados. Os dois furos que Brown desenha na cremalheira foram deixados de fora. O eixo do pinhão é segurado só pela ranhura, como Brown descreve. Os dentes nas pontas curvas ficam espaçados por igual ao longo do laço, então se encaixam bem, mas não são dentes de engrenagem exatos.",
  text: "Movimento retilíneo alternado da barra que leva a cremalheira oblonga sem fim, produzido pelo movimento rotativo uniforme do pinhão, que trabalha alternadamente acima e abaixo da cremalheira. O eixo do pinhão sobe e desce na barra com ranhura e é guiado por ela."
});
