M507.tr(165, {
  title: "Roda ondulada e haste",
  lede: "Uma roda com a borda de baixo ondulada gira num eixo em pé. Um pequeno rolete anda sob essa borda e levanta e abaixa uma barra em pé. Um giro vira um sobe e desce em linha reta, e uma haste articulada vai acompanhando.",
  alt: "Uma roda larga em forma de tambor pende de um eixo em pé, com a borda de baixo cortada em ondas arredondadas. Um pequeno rolete fica sob a borda, com uma barra em pé abaixo dele. Uma haste em duas partes articuladas vai do rolete até um suporte à esquerda.",
  parts: {
    wheel: { name: "Roda ondulada", note: "Um tambor num eixo em pé. A borda de baixo é cortada em ondas, então fica mais baixa em alguns pontos e mais alta em outros." },
    bar: { name: "Rolete e barra", note: "Uma mola pressiona o rolete para cima, contra a borda ondulada. A barra em pé abaixo dele desliza numa guia, então só pode subir e descer." },
    rod: { name: "Haste articulada", note: "Dois elos unidos no meio. Uma ponta é presa ao suporte, e a outra é presa ao rolete por um pino. A haste balança quando a barra se move." },
    mark: { name: "Anel marcador", note: "Um anel na barra. Observe: ele desce e sobe uma vez para cada onda que passa pelo rolete." }
  },
  controls: { waves: { label: "Ondas na roda", options: { 4: "Poucas", 8: "Como no desenho", 12: "Muitas" } } },
  readouts: { trav: "Curso da barra", vel: "Velocidade da barra" },
  how: [
    "A roda gira e o rolete fica no mesmo lugar sob a borda. Onde a borda desce, ela empurra o rolete para baixo, e a barra desce junto. Onde a borda é alta, a mola empurra o rolete de volta para cima, contra ela.",
    "A barra só pode deslizar para cima e para baixo na guia, então o rolete anda em linha reta, para cima e para baixo. A haste articulada é presa ao rolete por um pino. Ela se dobra e se estica um pouco na junta do meio e balança em volta do suporte. Ela não move a barra. Só a acompanha.",
    "Conte as descidas que passam pelo rolete numa volta: é quantas vezes a barra desce e sobe. Experimente Poucas, Como no desenho e Muitas, e observe a velocidade da barra."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. As medidas, o formato das ondas, a mola que segura o rolete para cima, a guia, o mancal no alto do eixo, o suporte, a placa de trás e a base foram inventados. Brown não diz o que pressiona o rolete para cima, então uma mola foi acrescentada. A altura da barra é calculada com exatidão a partir do ponto em que o rolete redondo toca a borda ondulada. As opções Poucas e Muitas foram acrescentadas para comparação.",
  values: {},
  text: "Movimento circular em retilíneo. A roda ondulada ou came no eixo em pé transmite um movimento retilíneo à barra em pé por meio da haste oscilante."
});
