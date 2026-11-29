M507.tr(102, {
  title: "Parafuso e porca",
  lede: "Um parafuso tem uma crista enrolada em volta dele, como uma rampa em espiral. Quando o parafuso gira e a porca é impedida de girar, a porca desliza pelo parafuso em linha reta. É assim que uma manivela que gira faz um empurrão ou uma puxada em linha reta.",
  alt: "Um parafuso vertical com uma grande cabeça sextavada no alto e uma rosca espiral grossa abaixo. Uma grande porca sextavada fica na rosca, perto de baixo. Um pequeno braço na porca desliza numa haste vertical, então a porca não consegue girar. Uma faixa vermelha marca a cabeça do parafuso.",
  parts: {
    bolt: { name: "Parafuso", note: "Uma haste com uma crista espiral grossa, chamada rosca, e uma cabeça sextavada. Observe a faixa vermelha sob a cabeça para contar as voltas." },
    nut: { name: "Porca", note: "Um bloco sextavado com uma ranhura espiral por dentro que encaixa na rosca. Um pequeno braço a impede de girar, então ela desliza para cima e para baixo no parafuso. Observe a marca vermelha no braço." },
    guide: { name: "Hastes-guia", note: "Duas hastes verticais. Uma passa pelo braço da porca, então a porca só consegue andar para cima ou para baixo em linha reta." }
  },
  controls: { pitch: { label: "Rosca", options: { fine: "Fina", coarse: "Grossa" } } },
  readouts: { turns: "Parafuso", dist: "Porca andou" },
  values: { " turns": " voltas" },
  how: [
    "Gire o parafuso e a porca desliza por ele, mas não gira. Um braço na porca desliza numa haste vertical, então a porca só consegue ir direto para cima ou para baixo. A cada volta do parafuso, a porca avança o espaço de uma crista da rosca até a seguinte.",
    "Esse espaço se chama passo. As leituras o mostram: a distância que a porca andou é o número de voltas vezes o passo. Um parafuso transforma giro em empurrão em linha reta, e pode empurrar com muita força, porque a porca anda pouco a cada volta. Quando a porca chega perto da cabeça, o modelo gira o parafuso para o outro lado e a porca volta.",
    "Experimente Fina, depois Grossa. Observe a marca vermelha no braço e conte as voltas do parafuso. Qual rosca move mais a porca a cada volta?"
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown mostra apenas o parafuso e a porca. A placa que segura a cabeça do parafuso, as duas hastes, o braço da porca, a base, as medidas e as duas escolhas de rosca foram inventados. A porca é mostrada maciça, então a rosca por dentro não é desenhada. O modelo gira o parafuso de volta quando a porca chega perto de uma ponta, para você poder continuar observando.",
  text: "Parafuso comum e porca; movimento retilíneo obtido a partir de movimento circular."
});
