M507.tr(33, {
  title: "Engrenagens elípticas",
  lede: "Duas engrenagens ovais giram uma à outra. A primeira gira com velocidade constante, mas a segunda acelera e desacelera duas vezes a cada volta. As máquinas usavam isso quando uma peça precisava andar depressa num momento e devagar no outro.",
  alt: "Duas engrenagens ovais dentadas lado a lado numa placa em pé, com os dentes encaixados. A da esquerda está em pé e a da direita está deitada. A engrenagem da esquerda move a outra, e uma faixa vermelha marca a da direita.",
  parts: {
    drive: { name: "Engrenagem motora", note: "Uma engrenagem oval que gira com velocidade constante. Numa máquina de verdade, um motor ou uma roda d'água a giraria." },
    driven: { name: "Engrenagem movida", note: "Uma engrenagem oval do mesmo formato. Observe a faixa vermelha. Ela se apressa e depois fica para trás, duas vezes a cada volta." }
  },
  controls: { shape: { label: "Formato das engrenagens", options: { round: "Quase redonda", oval: "Oval", long: "Oval comprida" } } },
  readouts: { in: "Motora", out: "Movida" },
  how: [
    "A engrenagem azul gira com velocidade constante. Agora observe a faixa vermelha na engrenagem laranja. Ela se apressa e depois fica para trás, duas vezes a cada volta. Mesmo assim, as duas engrenagens terminam cada volta completa juntas. Um sinal de menos no mostrador quer dizer o outro sentido.",
    "O motivo é o lugar onde os dentes se tocam. Quando uma ponta comprida da engrenagem azul encontra um lado reto da laranja, os dentes azuis estão longe do eixo deles e os laranja estão perto do seu. Uma alavanca comprida está movendo uma curta, então a engrenagem laranja gira mais rápido. Um quarto de volta depois é o contrário, e a laranja gira mais devagar.",
    "Os dois eixos nunca se mexem. Então, onde uma engrenagem se projeta, a outra precisa ficar recuada na mesma medida. Experimente Quase redonda, depois Oval comprida. Quanto mais comprida a oval, mais a velocidade sobe e desce."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown desenha elipses verdadeiras, cada uma num eixo que passa pelo meio. Duas elipses verdadeiras presas assim não conseguem ficar engrenadas, então as ovais daqui têm um formato um pouco diferente, que rola direito uma sobre a outra. A placa que segura os eixos, os tamanhos e o número de dentes foram inventados. A escolha do formato foi acrescentada para mostrar o que ela muda.",
  values: {},
  text: "Engrenagens elípticas de dentes retos. São usadas onde se precisa de um movimento rotativo de velocidade variável, e a variação de velocidade é determinada pela relação entre os comprimentos dos eixos maior e menor das elipses."
});
