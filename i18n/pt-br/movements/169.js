M507.tr(169, {
  title: "Manivela, elo e biela",
  lede: "Uma manivela que gira move uma barra chata e comprida, chamada biela. A barra empurra uma alavanca para lá e para cá. Um elo curto liga a ponta de longe da barra a uma segunda manivela. A segunda manivela não é movida por nada além do elo, mas mesmo assim gira sem parar.",
  alt: "Uma barra chata e comprida sobe inclinada, de uma alavanca embaixo, à esquerda, até um elo curto no alto, à direita. Uma manivela pequena num eixo no meio segura a barra pelo pino dela. O elo termina no braço de uma segunda manivela, à direita.",
  parts: {
    crank: { name: "Manivela motriz", note: "A manivela no eixo de acionamento. É a peça que você gira. O pino dela anda num círculo, mostrado pelos tracinhos." },
    pitman: { name: "Biela", note: "A barra chata e comprida. O pino da manivela motriz a segura perto do meio. Uma ponta balança a alavanca e a outra ponta balança o elo." },
    link: { name: "Elo curto", note: "Uma barra curta que liga a ponta da biela à segunda manivela. Observe. Ele deixa a segunda manivela ser empurrada em volta sem nenhuma ranhura." },
    second: { name: "Segunda manivela", note: "Uma manivela de comprimento fixo no seu próprio eixo. O elo a gira, e ela anda em volta sozinha." },
    lever: { name: "Alavanca", note: "O braço à esquerda que leva o trabalho. A biela o balança de um lado para o outro." }
  },
  controls: { l: { label: "Comprimento do elo", options: { 90: "Como no desenho", 120: "Mais longo" } } },
  readouts: { s: "Segunda manivela", t: "Inclinação da biela", x: "Ponta da alavanca" },
  how: [
    "O pino da manivela motriz anda num círculo. Ele segura a barra comprida perto do meio, então a barra desliza e se inclina quando o pino se move. A ponta da esquerda balança a alavanca. A ponta da direita balança o elo curto, e o elo gira a segunda manivela.",
    "A segunda manivela não gira num ritmo uniforme. Ela acelera e desacelera enquanto a manivela motriz gira de modo uniforme. Isso acontece porque o elo empurra a segunda manivela de um ângulo inclinado que está sempre mudando.",
    "Experimente o elo mais longo e observe a segunda manivela. A velocidade dela muda de outro jeito, e a barra se inclina igual."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. A placa de trás, os eixos, os pinos, a espessura de cada barra e o comprimento da alavanca foram inventados. O pivô da alavanca fica abaixo da imagem, e o comprimento dela foi escolhido para o modelo girar inteiro sem travar. O elo mais longo foi acrescentado para comparação.",
  values: {},
  text: "Uma modificação do 168, em que um elo é usado para ligar a biela à manivela principal, dispensando assim a ranhura na dita manivela."
});
