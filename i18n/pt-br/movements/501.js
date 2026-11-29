M507.tr(501, {
  title: "Barômetro de mercúrio",
  lede: "Um tubo de vidro dobrado guarda uma coluna de mercúrio, um metal líquido e pesado. O ar que aperta a ponta aberta sustenta a coluna. Quando o ar aperta mais, a coluna sobe, então o tubo mostra as mudanças do tempo.",
  alt: "Um tubo de vidro alto, dobrado em forma de J. A perna comprida é fechada no alto e tem uma escala ao lado da ponta de cima. A perna curta é aberta no alto. O mercúrio enche a curva e sobe muito mais na perna comprida do que na curta.",
  parts: {
    tube: { name: "Tubo de vidro", note: "Um tubo dobrado em J. O lado comprido é fechado no alto e o lado curto é aberto para o ar." },
    mercury: { name: "Mercúrio", note: "Um metal líquido, mais de treze vezes mais pesado que a água. Acima dele, no alto do lado comprido, não há ar nenhum." },
    scale: { name: "Escala", note: "Marcas para ler a altura da coluna, em centímetros de mercúrio." }
  },
  controls: { air: { label: "Pressão do ar", unit: " hPa", presets: { "700": "Topo da montanha", "965": "Tempestade", "1013": "Normal", "1040": "Tempo bom" } } },
  readouts: { p: "Ar", h: "Coluna" },
  how: [
    "Olhe as duas superfícies do mercúrio. A do lado curto é aberta para o ar, e o ar a empurra para baixo. A do lado comprido não tem nada em cima, nem ar. Então o ar empurra o mercúrio pela curva e para cima pelo lado comprido.",
    "O mercúrio sobe até o peso dele equilibrar o empurrão do ar. Num dia normal isso dá cerca de 760 mm de mercúrio, medidos da superfície de baixo até a de cima. Quando o ar empurra mais, a coluna cresce, e quando empurra menos, ela desce. Pressão em queda muitas vezes traz chuva.",
    "As duas superfícies se movem, na mesma medida e em sentidos opostos. Por isso as marcas da escala ficam com metade da distância dos centímetros de verdade. Experimente Tempestade, depois Tempo bom. Depois experimente Topo da montanha, onde há muito menos ar acima de você."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Ele é desenhado em escala, então as mudanças do tempo movem o mercúrio só um pouco. A tábua, as presilhas e a largura do tubo foram inventadas, e a ponta aberta aparece com uma cobertura de pano. A escala de Brown é em polegadas; esta é em centímetros.",
  values: {},
  keep: ["hPa"],
  text: "Barômetro de mercúrio. A perna mais comprida do tubo dobrado, junto da qual está marcada a escala de polegadas, é fechada no alto, e a mais curta é aberta para a atmosfera ou apenas coberta com algum material poroso. A coluna de mercúrio na perna mais comprida, da qual o ar foi retirado, é sustentada pela pressão do ar sobre a superfície do mercúrio na mais curta, e sobe ou desce conforme a pressão da atmosfera varia. O antigo barômetro de parede é composto de um tubo semelhante preso à parte de trás de um mostrador, com um flutuador inserido na perna mais curta do tubo e ligado, por uma cremalheira e um pinhão, ou por um cordão e uma polia, ao eixo do ponteiro."
});
