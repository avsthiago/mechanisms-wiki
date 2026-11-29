M507.tr(145, {
  title: "Balancim, manivela e volante",
  lede: "Um balancim sobe e desce e, por uma corrente de hastes, faz uma manivela e uma roda pesada girarem sem parar. Uma alavanca curta num poste pequeno mantém a junta da corrente num caminho firme. É assim que um movimento de balanço vira um giro suave.",
  alt: "Um grande volante de quatro raios, à esquerda, com um braço curto de manivela na face. Uma haste comprida vai do pino da manivela para a direita e termina numa junta. Uma alavanca curta gira num poste pequeno, à direita dessa junta. Uma haste em pé sobe da junta até a ponta esquerda de um balancim plano, no alto, que gira na ponta direita.",
  parts: {
    wheel: { name: "Volante e manivela", note: "Uma roda pesada de quatro raios, com um braço curto, a manivela, na face. O peso da roda a mantém girando suavemente." },
    beam: { name: "Balancim", note: "Um braço plano que balança para cima e para baixo num pivô na ponta direita. A ponta esquerda puxa e empurra a haste em pé." },
    rods: { name: "Hastes", note: "Duas barras finas. Uma pende do balancim. A outra liga o pino da manivela à mesma junta, embaixo." },
    lever: { name: "Alavanca e poste", note: "Uma alavanca curta que gira num poste pequeno. A ponta livre dela é a junta onde as duas hastes se encontram, então essa junta só pode balançar num arco pequeno." },
    joint: { name: "Junta", note: "O pino onde a alavanca e as duas hastes se encontram. Observe-o subir e descer no arco dele." }
  },
  controls: { r: { label: "Braço da manivela", options: { "28": "Curto", "38": "Médio", "48": "Longo" } } },
  readouts: { b: "Inclinação do balancim", l: "Inclinação da alavanca", w: "Volante" },
  how: [
    "O balancim balança. A ponta esquerda dele move uma haste fina para cima e para baixo. A haste move uma junta, e uma barra comprida dessa junta puxa o pino da manivela em volta do eixo da roda.",
    "A junta também é segurada por uma alavanca curta num poste pequeno. A alavanca faz a junta balançar num arco pequeno, então a barra comprida sempre empurra a manivela numa direção boa. A manivela dá a volta inteira, e a roda pesada a leva pelos pontos difíceis.",
    "Experimente um braço de manivela curto, depois o longo. Um braço mais longo faz a junta subir mais e o balancim balançar mais. Observe os números de inclinação."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown desenha a alavanca na horizontal. Aqui ela se inclina um pouco para cima no começo, para as hastes poderem girar a manivela a volta inteira. O poste da alavanca, o poste do pivô do balancim, a base, o mancal atrás da roda, o eixo, os pinos e todas as medidas foram inventados. Os braços de manivela mais curtos foram acrescentados para comparar.",
  text: "O movimento curvilíneo alternado do balancim dá um movimento rotativo contínuo à manivela e ao volante. O pequeno suporte da esquerda, ao qual está presa uma ponta da alavanca com a qual o balancim está ligado pela biela, tem um movimento retilíneo alternado horizontal."
});
