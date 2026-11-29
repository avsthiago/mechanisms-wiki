M507.tr(178, {
  title: "Velocidade variável para uma plaina de entalhar",
  lede: "Uma manivela gira com velocidade constante, mas o bloco deslizante dela é preso por uma ranhura redonda que fica para um lado do eixo. Quando a manivela gira, ela fica mais longa e mais curta. O carro da ferramenta anda devagar enquanto corta e depressa na volta, então se perde pouco tempo.",
  alt: "Uma placa redonda e grande com uma ranhura circular. Uma manivela comprida com ranhura sai em pé de um eixo perto do fundo da ranhura circular. Um bloco vermelho desliza na ranhura da manivela e na ranhura circular. Uma biela vai da ponta da manivela até um carro de ferramenta na ponta da esquerda, que anda entre dois trilhos.",
  parts: {
    crank: { name: "Manivela com ranhura", note: "Uma barra comprida com uma ranhura ao longo dela. Ela é presa ao eixo e gira com velocidade constante. É a única peça que é movida de fora." },
    block: { name: "Bloco deslizante", note: "O bloco vermelho fica na ranhura da manivela e na ranhura redonda ao mesmo tempo. Observe a que distância do eixo ele está quando dá a volta." },
    slot: { name: "Ranhura circular", note: "Uma ranhura redonda na placa fixa. O centro dela fica para um lado do eixo, então o bloco fica perto do eixo de um lado e longe dele do outro." },
    rod: { name: "Biela", note: "Uma barra comprida. Uma ponta é presa por um pino à ponta da barra deslizante na manivela. A outra ponta puxa o carro da ferramenta." },
    slide: { name: "Carro da ferramenta", note: "Um carro que anda em linha reta entre dois trilhos. Ele leva a ferramenta de corte." }
  },
  controls: { e: { label: "Deslocamento da ranhura", presets: { 0: "Nenhum", 21: "Pequeno", 42: "Grande" } } },
  readouts: { x: "Carro", s: "Curso" },
  how: [
    "A manivela gira com velocidade constante. Um bloco vermelho anda na ranhura da manivela. O bloco também é preso numa ranhura redonda na placa fixa. A ranhura não está centrada no eixo.",
    "Perto do fundo da ranhura, o bloco fica perto do eixo, então a manivela é curta ali e a biela anda devagar. Esse é o curso de corte. Do lado de longe, o bloco fica longe do eixo, então a manivela é longa e a biela anda depressa. Essa é a volta. A manivela em si nunca muda de velocidade.",
    "Leve o deslocamento para Nenhum e o bloco fica sempre à mesma distância do eixo. Depois experimente Pequeno e Grande. Observe a leitura do curso e como o carro da ferramenta acelera e desacelera."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown mostra a manivela com ranhura, a ranhura redonda e o começo de uma biela. A placa de trás, os trilhos, o carro da ferramenta, a ponta de corte, o comprimento da biela e a base foram inventados. A barra deslizante que leva o pino da biela é desenhada ao longo da ranhura da manivela. O controle de deslocamento foi acrescentado para comparação.",
  values: { "Cutting": "Cortando", "Returning": "Voltando" },
  text: "Dispositivo para variar a velocidade da corrediça que leva a ferramenta de corte em plainas de entalhar e de moldar, etc. O eixo motriz trabalha por uma abertura num disco fixo, no qual há uma ranhura circular. Na ponta do dito eixo há uma manivela com ranhura. Uma corrediça se encaixa na ranhura da manivela e na ranhura circular; e na ponta de fora dessa corrediça está presa a biela que move a corrediça que leva a ferramenta de corte. Quando o eixo motriz gira, a manivela é levada em volta, e a corrediça que leva a ponta da biela é guiada pela ranhura circular, que fica colocada excentricamente em relação ao eixo; por isso, à medida que a corrediça se aproxima do fundo, o comprimento da manivela se encurta e a velocidade da biela diminui."
});
