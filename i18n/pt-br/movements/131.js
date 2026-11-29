M507.tr(131, {
  title: "Braço com ranhura e setor dentado",
  lede: "Um disco que gira tem um pino que desliza numa ranhura comprida. A ranhura é aberta num braço que balança de um lado para o outro. O braço leva um pedaço de engrenagem, chamado setor. Ele empurra de lado a lado uma barra reta com dentes, chamada cremalheira.",
  alt: "Um disco redondo com um pino vermelho perto da borda. O pino está numa ranhura comprida num braço que aponta para cima e para a direita. O braço balança num pivô abaixo do disco. Um pedaço de engrenagem em forma de leque está preso ao braço e engrena com uma barra dentada deitada embaixo, sobre uma haste redonda.",
  parts: {
    disc: { name: "Disco", note: "O disco redondo gira em velocidade constante. É a única peça que recebe força de fora." },
    pin: { name: "Pino da manivela", note: "O pino vermelho no disco. Ele sobe e desce pela ranhura enquanto dá a volta. Observe como ele empurra o braço para cada lado." },
    arm: { name: "Braço com ranhura e setor", note: "O braço e o leque de dentes são uma peça só. Eles balançam juntos em um pivô." },
    rack: { name: "Cremalheira", note: "A barra reta com dentes, numa haste redonda que desliza por dois blocos. Ela vai e volta. Observe a faixa vermelha na haste." }
  },
  controls: { r: { label: "Distância do pino ao meio", presets: { "25": "Perto", "40": "Média", "54": "Longe" } } },
  readouts: { d: "Disco", a: "Setor", x: "Cremalheira" },
  how: [
    "O disco gira sem parar. O pino vermelho dele desliza pela ranhura e empurra o braço para a esquerda, depois para a direita. O braço e o setor balançam juntos, e os dentes do setor empurram os dentes da cremalheira.",
    "O disco dá a volta inteira, mas o braço só balança para lá e para cá. Então a cremalheira não gira. Ela desliza para um lado e volta. Quanto mais longe do meio do disco fica o pino, mais o braço balança e mais a cremalheira desliza.",
    "Experimente Perto, depois Longe. Observe a faixa vermelha na haste e veja quanto ela anda cada vez."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. A placa de fundo, a base, o pino do pivô, os dois blocos que seguram a haste, as medidas e o número de dentes foram inventados. As janelas do setor foram deixadas de fora. A escolha da distância do pino foi acrescentada para mostrar o que ela muda.",
  text: "Ao girar o disco que leva o pino de manivela que trabalha no braço com ranhura, é transmitido um movimento retilíneo alternado à cremalheira, embaixo, pela vibração do setor dentado."
});
