M507.tr(336, {
  title: "Movimento paralelo marítimo com eixo oscilante",
  lede: "Numa máquina de alavanca lateral, uma alavanca comprida balança embaixo, e uma haste lateral liga a ponta dela ao alto da haste do pistão. A ponta da alavanca anda numa curva, mas a haste do pistão precisa andar reta. Aqui, as hastes que a mantêm reta pendem de braços curtos num eixo oscilante, acima do cilindro.",
  alt: "Uma alavanca comprida balançando num eixo embaixo, à esquerda. Uma haste lateral sobe da ponta dela até a cruzeta no alto da haste do pistão, que sai de um cilindro transparente. Uma haste em pé fica sobre a alavanca; o topo dela é segurado por um braço curto num eixo num mancal fixo, e uma haste inclinada a liga à cruzeta.",
  parts: {
    lever: { name: "Alavanca lateral", note: "Uma alavanca comprida que balança num eixo lá embaixo. A ponta mais distante anda numa curva." },
    side: { name: "Haste lateral", note: "Liga a ponta da alavanca à cruzeta no alto da haste do pistão. Ela leva o empurrão entre o pistão e a alavanca." },
    links: { name: "Hastes paralelas", note: "Uma haste em pé fica sobre a alavanca, e uma haste inclinada liga o topo dela à cruzeta. Com a haste lateral e a alavanca, elas formam uma caixa cujos lados opostos ficam paralelos." },
    radius: { name: "Eixo oscilante e braço", note: "Um braço curto preso a um eixo que balança num mancal fixo. Ele segura o topo da haste em pé numa curva curta, só dele." },
    rod: { name: "Haste do pistão", note: "Leva uma peça atravessada no alto, chamada cruzeta. Observe que o rastro vermelho dela fica reto." }
  },
  controls: { swing: { label: "Balanço da alavanca", presets: { 4: "Curto", 10: "Normal", 13: "Longo" } } },
  readouts: { lever: "Alavanca", off: "Desvio da reta", worst: "Pior" },
  closed: "Cilindro",
  how: [
    "Observe a ponta da alavanca. Ela anda por parte de um círculo, e o rastro cinza dela é curvo. A cruzeta na haste do pistão fica pendurada nessa ponta pela haste lateral, mas o rastro vermelho dela é uma linha reta.",
    "A haste em pé é empurrada pelo pé dela pela alavanca, cuja curva se dobra para um lado. O topo dela é segurado pelo braço curto, cuja curva se dobra para o outro lado. Um ponto baixo na haste em pé anda quase em linha reta. A caixa de hastes copia o movimento desse ponto para a cruzeta, só que maior.",
    "A leitura Desvio da reta mostra quanto a haste se afasta para o lado, em milímetros. Um braço curto faz uma curva rápida, então o erro cresce depressa num balanço longo. Experimente um balanço curto, depois um longo, e compare o pior erro. Escolha Fechado para ver o cilindro e a caixa de válvulas como eles são vistos por fora."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown mostra uma alavanca e um conjunto de hastes; uma máquina de verdade tem um par, um de cada lado do cilindro, com os braços nas duas pontas do mesmo eixo oscilante. A pesada armação no alto, à esquerda do desenho, foi deixada de fora. A coluna do eixo oscilante fica sobre a caixa de válvulas, ao lado do cilindro. O mancal do eixo, o suporte embaixo do cilindro e o chão foram acrescentados. O eixo oscilante foi movido um pouco para a direita do lugar onde Brown o desenhou, o que deixa o braço um pouco mais longo, e a linha fica mais reta. O desenho mostra a alavanca no ponto mais baixo do balanço. Ela balança de modo regular, como a manivela da máquina a balançaria.",
  text: "Um arranjo de movimento paralelo para máquinas marítimas de alavanca lateral. As hastes paralelas ligadas às hastes laterais dos balancins ou alavancas laterais também são ligadas a braços de raio curtos num eixo oscilante que trabalha em mancais fixos."
});
