M507.tr(95, {
  title: "Disco inclinado e haste",
  lede: "Um disco está preso a um eixo vertical, mas inclinado. Quando o eixo gira, o disco balança, e uma haste vertical apoiada nele é empurrada para cima e depois desce de novo. Um movimento de giro vira um sobe e desce em linha reta.",
  alt: "Um eixo vertical passa por um bloco de mancal numa parede. No alto do eixo há um disco redondo e chato, inclinado para um lado. Uma haste vertical, presa por duas guias num suporte, está apoiada na borda alta do disco.",
  parts: {
    disc: { name: "Eixo e disco inclinado", note: "O eixo gira no mancal. O disco está preso a ele de forma inclinada, então a sua borda sobe e desce enquanto ele gira." },
    rod: { name: "Haste", note: "Fica apoiada no disco pelo próprio peso e desliza para cima e para baixo em duas guias. A ponta arredondada roça no disco." },
    mark: { name: "Anel marcador", note: "Um anel na haste. Observe-o subir e descer, uma vez a cada volta do eixo." }
  },
  controls: { tilt: { label: "Inclinação do disco", options: { "6": "Pequena", "13": "Como no desenho", "22": "Forte" } } },
  readouts: { w: "Eixo", t: "Curso da haste" },
  how: [
    "A haste fica sobre a borda do disco, e a ponta arredondada se apoia na face de cima. Quando o lado alto do disco está embaixo da haste, ela está no ponto mais alto. Meia volta depois, o lado baixo está embaixo dela e a haste desceu.",
    "A haste sempre se apoia no disco, então sua altura é a mesma da superfície do disco embaixo dela. O disco é plano e inclinado, então a altura sobe e desce de forma suave, uma vez a cada volta. A haste anda direto para cima e para baixo, nunca para os lados.",
    "Quanto mais forte a inclinação, mais a haste anda. Experimente Pequena, depois Forte, e observe o anel vermelho e a leitura do curso."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. As medidas, a ponta redonda da haste, as duas guias e o suporte que as segura, o cubo, o colar e a ponta do eixo foram inventados. Brown mostra a haste apoiada no disco sem guia, então foi acrescentada uma guia para mantê-la em pé. A haste é segurada para baixo só pelo próprio peso. As inclinações Pequena e Forte foram acrescentadas para comparação.",
  text: "Ao girar o eixo vertical, o disco oblíquo comunica um movimento retilíneo alternado à haste vertical apoiada na sua superfície."
});
