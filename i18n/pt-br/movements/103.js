M507.tr(103, {
  title: "Parafuso e corrediça",
  lede: "Um parafuso comprido é girado por um cabo. Um bloco nele não consegue girar, então é empurrado ao longo do parafuso. É assim que um torno ou uma morsa move algo em linha reta, devagar e com exatidão.",
  alt: "Um parafuso comprido e nivelado passa por uma placa vertical à esquerda, com um cabo do lado de fora. Um bloco com um furo para o parafuso fica sobre um trilho reto embaixo dele. Uma faixa vermelha no bloco mostra onde ele está.",
  parts: {
    screw: { name: "Parafuso", note: "Uma haste comprida com uma rosca enrolada em volta. Observe a faixa vermelha na ponta para contar as voltas." },
    crank: { name: "Cabo", note: "Gira o parafuso com a mão. Numa máquina de verdade, um motor poderia fazer isso." },
    slide: { name: "Corrediça", note: "Um bloco com um furo roscado, chamado porca, em volta do parafuso. Anda sobre um trilho e não consegue girar. Observe a faixa vermelha: ela mostra quanto a corrediça andou." }
  },
  controls: { dir: { label: "Giro", options: { fwd: "Para frente", back: "Para trás", both: "Vai e volta" } } },
  readouts: { t: "Parafuso girou", s: "Corrediça andou" },
  values: { " turns": " voltas" },
  how: [
    "Gire o cabo e o parafuso gira. A corrediça tem um furo roscado em volta do parafuso, mas fica sobre um trilho e não consegue girar com ele. Então a rosca a empurra para a frente, como uma porca correndo por um parafuso.",
    "A cada volta do parafuso, a corrediça anda exatamente o espaço de uma rosca até a seguinte. Duas voltas a movem o dobro. As pequenas marcas no trilho ficam a esse espaço uma da outra, então você pode contá-las. Gire o parafuso no outro sentido e a corrediça volta.",
    "Experimente Para frente. A corrediça anda até chegar perto do fim do parafuso, e então o parafuso para. Agora experimente Para trás, e depois Vai e volta. Compare as voltas com os milímetros andados."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. O cabo, o trilho, a base, o tamanho da rosca e as marcas da régua foram inventados. Brown mostra apenas uma ponta quadrada no parafuso para um cabo. O parafuso é segurado por uma placa, como no desenho, e a outra ponta fica livre. No modelo, o parafuso para de girar quando a corrediça chega perto de qualquer ponta.",
  text: "Movimento retilíneo da corrediça produzido pela rotação do parafuso."
});
