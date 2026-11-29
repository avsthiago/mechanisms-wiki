M507.tr(101, {
  title: "Barra oscilante com ranhura",
  lede: "Uma barra comprida pende de um pivô no alto e balança de um lado para o outro. Um pino numa barra horizontal reta fica numa ranhura da barra oscilante. Conforme a barra oscilante se move, ela empurra a barra horizontal para lá e para cá em linha reta.",
  alt: "Um teto no alto com um pivô embaixo dele. Uma barra comprida pende do pivô e está inclinada. A meio caminho, tem uma ranhura oval. Uma barra redonda horizontal passa da esquerda para a direita por duas guias, e um pino nela fica dentro da ranhura.",
  parts: {
    arm: { name: "Barra oscilante", note: "Pende do pivô no alto e balança como um pêndulo. A ranhura perto da ponta de baixo segura o pino. A cauda comprida abaixo da ranhura é o cabo." },
    pin: { name: "Pino", note: "Preso à barra horizontal e dentro da ranhura. Observe-o. Ele é empurrado para o lado e desliza para cima e para baixo na ranhura conforme a barra se inclina." },
    bar: { name: "Barra horizontal", note: "Uma barra redonda presa por duas guias. Só consegue deslizar para a esquerda e para a direita. As faixas escuras ajudam a ver o movimento." }
  },
  controls: { a: { label: "Tamanho da oscilação", presets: { "12": "Pequeno", "22": "Médio", "35": "Grande" } } },
  readouts: { x: "Barra", t: "Oscilação", v: "Velocidade" },
  how: [
    "O alto da barra comprida está preso a um pivô, então a parte de baixo balança de um lado para o outro. O pino faz parte da barra horizontal e precisa ficar na ranhura. As guias deixam a barra horizontal andar só para a esquerda e para a direita.",
    "Quando a barra comprida se inclina, a ranhura empurra o pino para o lado. O pino também precisa deslizar ao longo da ranhura, porque a ranhura fica mais longe do pivô quando se inclina. A barra anda um pouco mais rápido quando a barra comprida está muito inclinada. Ela é mais lenta quando a barra comprida pende reta para baixo.",
    "Experimente Pequeno, depois Grande. Com uma oscilação pequena, a barra anda quase em ritmo constante. Com uma oscilação grande, a leitura da velocidade muda mais do meio para as pontas."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown não mostra o que move a barra comprida, então o modelo a balança de um lado para o outro pelo cabo. O teto, a placa no pivô, os suportes, as guias e todas as medidas foram inventados. A barra horizontal é desenhada redonda. Os diferentes tamanhos de oscilação foram acrescentados para comparação.",
  text: "Movimento retilíneo da barra horizontal, por meio de uma barra vibratória com ranhura, pendurada no alto."
});
