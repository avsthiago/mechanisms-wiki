M507.tr(30, {
  title: "Engrenagens retangulares",
  lede: "Uma engrenagem quadrada pequena move uma engrenagem quadrada grande. A pequena gira em velocidade constante, mas a grande não para de acelerar e desacelerar. Uma prensa de impressão usava isso para girar um rolo quadrado que levava os tipos.",
  alt: "Duas engrenagens quadradas lado a lado numa placa em pé. A pequena, à esquerda, fica sobre um canto como um losango, e esse canto encontra o meio de um lado da grande. O eixo da engrenagem grande fica num bloco deslizante com uma mola em espiral atrás.",
  parts: {
    drive: { name: "Engrenagem motora", note: "A engrenagem quadrada pequena. Ela gira em velocidade constante num eixo que fica no mesmo lugar. Observe a faixa vermelha dela girar de modo uniforme." },
    driven: { name: "Engrenagem movida", note: "A engrenagem quadrada grande. A pequena a empurra, mais rápido e depois mais devagar. Observe a faixa vermelha dela apressar e depois atrasar." },
    slide: { name: "Bloco deslizante", note: "Um bloco que segura o eixo da engrenagem grande. Ele desliza de lado entre dois trilhos, para a engrenagem grande poder recuar quando um canto precisa de espaço." },
    spring: { name: "Mola", note: "Empurra o bloco deslizante em direção à engrenagem pequena. Ela mantém os dentes juntos enquanto o bloco vai e vem." }
  },
  controls: { shape: { label: "Forma", options: { square: "Quadrada", round: "Mais redonda" } } },
  readouts: { in: "Motora", out: "Movida", shift: "Bloco deslocado" },
  how: [
    "Observe as duas faixas vermelhas. A faixa da engrenagem azul pequena gira de modo uniforme. A faixa da engrenagem laranja grande acelera e desacelera conforme os lados e os cantos passam.",
    "Um canto de uma engrenagem quadrada fica mais longe do eixo que o meio de um lado. Então os dentes num canto andam mais rápido que os dentes num lado, e o empurrão na engrenagem laranja muda sem parar. Um canto também precisa de mais espaço que um lado. É por isso que o eixo laranja fica num bloco verde que desliza. A mola empurra o bloco de volta para os dentes sempre ficarem juntos.",
    "Reduza bem a velocidade e observe o bloco verde ir e vir. Depois escolha Mais redonda. As engrenagens ficam abauladas, o bloco quase não se mexe e a velocidade fica mais constante. Volte para Quadrada e compare."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown mostra só as duas engrenagens. Duas engrenagens quadradas não conseguem ficar engrenadas em eixos que nunca se mexem, então o bloco deslizante, os trilhos e a mola foram inventados para deixá-las funcionar. Os lados são um pouco arqueados e os cantos arredondados para as engrenagens rolarem suavemente. Os tamanhos, o número de dentes, as faixas vermelhas e o suporte foram inventados. A prensa de impressão foi deixada de fora.",
  text: "Engrenagens retangulares. Elas produzem uma rotação da engrenagem movida com velocidade variável. Foram usadas numa prensa de impressão, cujos tipos eram colocados num rolo retangular."
});
