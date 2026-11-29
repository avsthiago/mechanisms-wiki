M507.tr(394, {
  title: "Cremalheira sem fim de Parsons",
  lede: "Um pistão a vapor empurra uma armação comprida para dentro e para fora. Dentes em toda a volta, por dentro da armação, giram uma engrenagem pequena sempre para o mesmo lado. Assim o vai e vem vira um giro constante, sem manivela.",
  alt: "Uma armação comprida e chata, de pontas arredondadas, com dentes em toda a volta da abertura. Uma engrenagem pequena fica dentro da abertura e engrena com a fileira de dentes de cima. Uma haste sai da ponta direita da armação e entra num cilindro a vapor transparente, que balança sobre dois pinos.",
  parts: {
    rack: { name: "Cremalheira sem fim", note: "Uma armação com dentes em toda a volta da abertura e uma haste ligada ao pistão. O vapor a empurra para dentro e para fora." },
    pinion: { name: "Pinhão", note: "Uma engrenagem pequena, chamada pinhão, num eixo que fica sempre no mesmo lugar. Ela gira sempre para o mesmo lado. Observe a listra vermelha para contar as voltas." },
    flanges: { name: "Dois flanges", note: "Dois discos redondos atrás da engrenagem, um grande e um pequeno. Eles correm numa ranhura na lateral da armação e mantêm os dentes da engrenagem engrenados." },
    piston: { name: "Pistão", note: "O vapor o empurra de um lado para o outro dentro do cilindro. A haste dele é presa à armação." }
  },
  controls: { dir: { label: "O pinhão gira", options: { ccw: "Anti-horário", cw: "Horário" } } },
  closed: "Cilindro",
  readouts: { turns: "Pinhão", pos: "Pistão" },
  how: [
    "O vapor empurra o pistão, e a haste do pistão empurra a armação. A armação tem dentes em toda a volta da abertura. A engrenagem pequena, chamada pinhão, fica dentro e engrena com a fileira de cima.",
    "Quando a armação anda para um lado, os dentes de cima giram o pinhão. No fim do curso, o pinhão rola em volta da ponta curva e encontra a fileira de baixo. Agora a armação volta, e os dentes de baixo giram o pinhão para o mesmo lado de antes. Para isso a armação precisa subir e descer um pouco, então o cilindro balança sobre dois pinos. Dois flanges atrás do pinhão correm numa ranhura da armação e impedem que os dentes escapem.",
    "Experimente Anti-horário, depois Horário. Veja para que lado a armação anda enquanto o pinhão está na fileira de cima. Escolha Fechado para ver o cilindro como ele é visto por fora."
  ],
  note: "Este modelo foi refeito a partir da descrição e do desenho de Brown. Brown mostra só a armação, o pinhão e a haste. O cilindro oscilante, os suportes, o mancal e a base, e todos os tamanhos e números de dentes foram inventados. Como os dois flanges ficam na ranhura é um palpite nosso: o grande corre contra a parede de fora e o pequeno contra a parede de dentro. O pinhão é girado em ritmo constante para você; numa máquina de verdade, é o vapor que empurra.",
  values: { " turns": " voltas" },
  text: "Dispositivo patenteado de C. Parsons para converter movimento alternativo em rotativo: uma cremalheira sem fim, com ranhuras na lateral, engrenada com um pinhão que tem dois flanges concêntricos de diâmetros diferentes. Um substituto da manivela em máquinas com cilindro oscilante."
});
