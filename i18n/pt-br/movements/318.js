M507.tr(318, {
  title: "Regulador de relógio de bolso",
  lede: "Uma pequena alavanca num relógio de bolso deixa você fazê-lo andar mais rápido ou mais devagar. Dois pinos na alavanca seguram a mola em espiral do balanço. Mover a alavanca muda quanto da mola fica livre para dobrar.",
  alt: "Um balanço com três raios, visto de frente. Uma mola fina e enrolada fica no meio dele, com a ponta de fora presa num pequeno bloco à esquerda. Uma alavanca comprida gira em torno do meio e aponta para baixo, passando pelo balanço, até uma escala curva. Dois pinos pequenos na alavanca seguram a volta de fora da mola. A escala é marcada com lento à esquerda e rápido à direita.",
  parts: {
    balance: { name: "Balanço", note: "Oscila para um lado e depois para o outro, e marca o ritmo do relógio. Observe o ponto vermelho no aro dele." },
    spring: { name: "Mola do balanço", note: "Uma tira fina e enrolada. A ponta de dentro gira com o balanço e a ponta de fora fica parada. Só a parte de dentro dos pinos se dobra; a parte escura depois deles fica parada." },
    lever: { name: "Alavanca do regulador", note: "Gira num anel fixo em volta do meio. Os dois pinos pequenos nela, chamados pinos de regulagem, seguram a mola entre eles." },
    stud: { name: "Pino de fixação", note: "Um pequeno bloco que segura a ponta de fora da mola. Ele não se move." }
  },
  controls: { lev: { label: "Alavanca", presets: { "-5": "Lento", "0": "Meio", "5": "Rápido" } } },
  readouts: { len: "Mola usada", beat: "Batidas", gain: "Adianta" },
  how: [
    "O balanço oscila de um lado para o outro, e a mola enrolada aperta e solta junto com ele. A mola sempre puxa o balanço de volta para o meio, então ele continua oscilando. Cada oscilação deixa o relógio avançar um tique.",
    "Os dois pinos da alavanca apertam a volta de fora da mola. A mola só pode se dobrar entre o balanço e os pinos; depois dos pinos ela fica parada. Mova a alavanca para a direita e os pinos deslizam pela mola em direção ao meio. Menos mola fica livre para dobrar, então ela fica mais rígida, e uma mola mais rígida faz o balanço oscilar mais rápido.",
    "Um pequeno movimento faz grande diferença num relógio, porque ele faz centenas de tiques por minuto o dia todo. Experimente Lento, depois Rápido, e veja quanto o relógio adianta ou atrasa num dia."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. A placa de trás, a ponte que segura o pino de fixação e o anel, e as medidas foram inventados. O balanço oscila bem mais devagar do que um de verdade, para você poder acompanhá-lo. O ritmo é calculado só a partir do comprimento livre da mola, e a escala na placa não tem unidades reais.",
  values: { "Slow": "Lento", "Fast": "Rápido", " a min": " por min", " min a day": " min por dia" },
  text: "Regulador de relógio de bolso. A mola do balanço é presa na ponta de fora a um pino fixo, R, e na ponta de dentro ao eixo do balanço. Um ponto neutro é formado na mola em P ao inseri-la entre dois pinos de regulagem na alavanca, que é montada para girar num anel fixo concêntrico com o eixo do balanço, e a mola só vibra entre esse ponto neutro e o eixo do balanço. Movendo a alavanca para a direita, os pinos de regulagem reduzem o comprimento da parte ativa da mola, e as vibrações do balanço ficam mais rápidas; e movendo-a para a esquerda produz-se o efeito contrário."
});
