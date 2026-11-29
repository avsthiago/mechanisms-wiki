M507.tr(92, {
  title: "Manivela e biela",
  lede: "Um volante pesado gira, e um pino na sua face dá voltas num círculo. Uma haste liga o pino a um bloco que só consegue deslizar em linha reta. Assim, o giro do volante vira um empurra e puxa. As máquinas a vapor funcionam desse jeito.",
  alt: "Um grande volante com raios, num eixo à esquerda, com um pino na face perto da borda. Uma haste chata vai do pino até um bloco à direita. O bloco desliza entre duas barras fixas.",
  parts: {
    wheel: { name: "Volante e manivela", note: "Um volante pesado num eixo. Um braço curto, a manivela, está preso à sua face. O peso do volante o mantém girando de forma suave." },
    pin: { name: "Pino da manivela", note: "O pino na ponta da manivela. Ele dá voltas num círculo. Observe-o." },
    rod: { name: "Biela", note: "Uma barra chata do pino da manivela até o bloco deslizante. Uma ponta dá voltas num círculo, a outra vai e volta, então a barra balança de um lado para o outro." },
    block: { name: "Cruzeta", note: "O bloco que desliza entre duas barras fixas. Ele só pode se mover em linha reta." }
  },
  controls: { l: { label: "Comprimento da biela", options: { "160": "Curta", "200": "Como no desenho", "320": "Longa" } } },
  readouts: { x: "Cruzeta", v: "Velocidade", a: "Inclinação da biela" },
  how: [
    "O pino da manivela dá voltas num círculo. A biela empurra e puxa o bloco, e as barras deixam o bloco andar só em linha reta. Uma volta do volante faz uma ida e uma volta.",
    "O bloco não anda num ritmo constante. Ele para por um instante em cada ponta do percurso. Como a biela fica inclinada, o bloco anda mais rápido na metade do percurso longe do volante do que na metade perto dele.",
    "Experimente Curta, depois Longa. Uma biela mais longa fica menos inclinada, então as duas metades do percurso ficam mais parecidas. Observe a inclinação e a velocidade diminuírem ou aumentarem."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. O eixo, o mancal, a base, os suportes sob as barras guia, as tampas do pino e todas as medidas foram inventados. As barras guia de Brown saem pela borda do desenho. As bielas mais curta e mais longa foram acrescentadas para comparação.",
  text: "Movimento comum de manivela."
});
