M507.tr(417, {
  title: "Eixo dobrado e haste oscilante",
  lede: "Girar uma manivela faz uma corrediça andar para a frente e para trás em linha reta. A ponta do eixo é dobrada, e a ponta dobrada balança em volta, descrevendo um cone. Uma haste pendurada nela passa esse balanço para a corrediça.",
  alt: "Um eixo com uma manivela gira num mancal sobre um pedestal. A ponta da esquerda é dobrada um pouco para baixo e leva uma luva no alto de uma haste inclinada. O pé da haste fica num encaixe esférico numa corrediça comprida na base.",
  parts: {
    shaft: { name: "Eixo dobrado", note: "Girado pela manivela. A ponta da esquerda é dobrada, então essa ponta gira descrevendo um cone. Observe o botão vermelho na manivela." },
    rod: { name: "Haste e luva", note: "A luva no alto se encaixa sobre a ponta dobrada e pode girar nela. A haste pende da luva." },
    slide: { name: "Corrediça", note: "Só pode andar para a esquerda e para a direita, entre as guias. O pé da haste passa por uma esfera que gira num encaixe da corrediça." }
  },
  controls: { bend: { label: "Quanto a ponta é dobrada", presets: { "5": "Um pouco", "10": "Mais", "15": "Como no desenho" } } },
  readouts: { x: "Corrediça", st: "Curso" },
  how: [
    "Gire a manivela e observe a ponta dobrada do eixo. Ela aponta para baixo e para a esquerda, depois para a frente, depois para cima, depois para trás. A luva nela gira junto, mas não gira sobre si mesma com o eixo.",
    "Quando a ponta dobrada aponta para baixo, a luva fica baixa e à direita, e a haste fica quase em pé. Meia volta depois, a ponta aponta para cima, e a haste se inclina bastante para a esquerda. O pé da haste só pode andar ao longo da corrediça, então a corrediça é empurrada para a esquerda e puxada de volta para a direita uma vez a cada volta.",
    "Quanto mais a ponta é dobrada, mais a luva balança e mais longo é o curso da corrediça. Experimente Um pouco, depois Como no desenho, e compare o curso."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. O pé da haste desliza um pouco para dentro e para fora da esfera enquanto ela balança, porque uma haste presa nas duas pontas não conseguiria acompanhar a ponta dobrada durante a volta toda; o desenho de Brown não mostra a profundidade do encaixe. As guias da corrediça, a base e os colares no eixo foram inventados.",
  text: "Movimento circular contínuo em retilíneo alternativo. O eixo, A, trabalhando num mancal fixo, D, é dobrado numa ponta e encaixado de modo a girar num soquete na ponta de cima de uma haste, B, cuja ponta de baixo trabalha num soquete na corrediça, C. As linhas pontilhadas mostram a posição da haste, B, e da corrediça, quando o eixo deu meia revolução a partir da posição mostrada em linhas cheias."
});
