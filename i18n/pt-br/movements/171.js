M507.tr(171, {
  title: "Inversão de marcha de máquina oscilante",
  lede: "Duas hastes, cada uma movida por seu próprio excêntrico, balançam um elo curvo. Um bloco no elo move uma corrediça, e a corrediça move a válvula da máquina. Levar o bloco para uma ponta do elo faz a máquina andar num sentido, e levá-lo para a outra ponta a faz andar ao contrário.",
  alt: "No alto, um eixo leva dois discos redondos dentro de dois anéis. Uma haste pende de cada anel até as pontas de um elo curvo com ranhura. Uma manopla sai do elo, à esquerda. Uma haste reta pende de um bloco na ranhura até um arco curvo com uma ranhura, em volta de um mancal redondo chamado munhão. Dois suportes em pé guiam o arco, e um braço vem da esquerda até um pino na ranhura dele.",
  parts: {
    disc: { name: "Discos excêntricos", note: "Dois discos redondos fixos no eixo, cada um fora do centro. Eles giram dentro dos anéis e empurram as hastes para cima e para baixo." },
    rod: { name: "Hastes dos excêntricos", note: "Cada haste tem um anel no alto que se encaixa em volta de um disco. A outra ponta é presa por um pino a uma ponta do elo." },
    link: { name: "Elo com ranhura", note: "Uma barra curva com uma ranhura ao longo dela. As duas hastes a balançam. A manopla, à esquerda, a desloca para o lado." },
    block: { name: "Bloco e haste", note: "Um bloco anda na ranhura do elo e leva uma haste reta. Observe. Ele segue a haste de que está mais perto." },
    slide: { name: "Corrediça curva", note: "Um arco em volta do munhão, com uma ranhura curva nele. Ele sobe e desce entre dois suportes quando a haste o empurra." },
    arm: { name: "Braço da válvula", note: "Um braço no eixo basculante, com um pino na ranhura da corrediça. O pino sobe e desce com a corrediça, e isso move a válvula." }
  },
  controls: { b: { label: "Bloco na ranhura", options: { "-1": "Ponta esquerda", 0: "Meio", 1: "Ponta direita" } } },
  readouts: { v: "Válvula", s: "Curso", d: "Máquina" },
  how: [
    "O eixo gira dois discos redondos fixos fora do centro, chamados excêntricos. Cada disco empurra a sua haste para cima e para baixo. As duas hastes seguram as pontas de um elo curvo, então o elo balança. Observe o bloco vermelho.",
    "O bloco fica na ranhura do elo e anda numa haste reta. Com o bloco numa ponta da ranhura, ele copia a haste daquela ponta. Com ele na outra ponta, copia a outra haste, e a válvula trabalha ao contrário. No meio, as duas hastes se anulam e a válvula quase não se move. A haste empurra uma corrediça curva, e um pino na ranhura da corrediça leva o movimento até a válvula. A ranhura é curva em volta do munhão, então a máquina pode balançar sem mover o pino.",
    "Experimente Ponta esquerda, depois Meio, depois Ponta direita. Observe o bloco vermelho e a leitura da máquina."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. A armação, os suportes, o pilar do eixo basculante, o tamanho dos discos e a manopla no elo foram inventados. A alavanca de Brown sai do desenho, então aqui ela é uma manopla curta fixa no elo. O balanço do cilindro no munhão não é mostrado. O braço que move a válvula é desenhado reto.",
  values: { "Still": "Parada", "Forward": "Para a frente", "Reverse": "Para trás" },
  text: "Movimento de válvula e inversão de marcha usados em máquinas marítimas oscilantes. As duas hastes dos excêntricos dão um movimento oscilante ao elo com ranhura, que move a corrediça curva sobre o munhão. Dentro da ranhura da corrediça curva há um pino preso ao braço de um eixo basculante, que dá movimento à válvula. A curva da ranhura da corrediça é um arco de círculo descrito a partir do centro do munhão e, como ela se move com o cilindro, não interfere no curso da válvula. Os dois excêntricos e o elo são como os do movimento de elo usado nas locomotivas."
});
