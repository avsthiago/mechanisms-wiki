M507.tr(317, {
  title: "Pêndulo de barra composta",
  lede: "O peso deste pêndulo de relógio leva uma barra curvada com um pequeno peso em cada ponta. Quando esquenta, a haste fica mais longa e o peso desce. Mas a barra se curva para cima e levanta os pesinhos, e isso anula a descida.",
  alt: "A parte de baixo de um pêndulo. Um peso alto e arredondado pende da haste. Atravessada no alto dele há uma barra longa e fina, curvada para cima nas duas pontas, com um pequeno peso quadrado perto de cada ponta. Uma porca está rosqueada embaixo do peso. Uma linha vermelha dá a volta no peso.",
  parts: {
    rod: { name: "Haste do pêndulo", note: "Uma haste longa de aço pendurada numa mola curta. Quando está quente, ela fica um pouco mais comprida, o que abaixa tudo que pende dela." },
    bob: { name: "Peso do pêndulo", note: "O peso principal do pêndulo. A porca embaixo sobe ou desce rosqueando, para acertar o relógio." },
    bar: { name: "Barra de dois metais", note: "Uma tira de latão com uma tira de aço presa por cima. O latão se expande mais do que o aço quando está quente, então a barra se curva para cima." },
    weights: { name: "Pesinhos", note: "Dois pesos presos perto das pontas da barra. Eles sobem e descem conforme a barra se curva." },
    mark: { name: "Marca do centro", note: "Não é uma peça de verdade. A linha vermelha marca o centro da oscilação. Observe-a ficar na altura da linha escura da tábua." }
  },
  controls: { temp: { label: "Temperatura" } },
  readouts: { rod: "Haste mais longa", w: "Pesinhos sobem", plain: "Peso comum" },
  how: [
    "Mude a temperatura e observe a barra. Quando está quente, a haste fica mais longa e o peso desce. Ao mesmo tempo, a barra se enrola para cima nas pontas e levanta os dois pesinhos. A linha vermelha fica na altura da linha escura da tábua.",
    "A barra é de latão embaixo e de aço em cima, presos um ao outro ao longo do comprimento. O latão se expande mais do que o aço quando está quente. A parte de baixo fica mais comprida que a de cima, então a barra precisa se curvar para cima. Os pesinhos são leves, então precisam subir cerca de cinco vezes mais do que o peso desce para manter o meio do peso total no mesmo lugar.",
    "Um pêndulo marca o tempo pelo comprimento, então este marca o mesmo tempo no quente e no frio. As mudanças reais são pequenas demais para ver, e o modelo as faz muito maiores. Experimente 5 °C, depois 35 °C, e observe os pesinhos."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown, que mostra só a ponta do pêndulo com o peso. A haste de cima, a mola, o suporte e a tábua de trás foram inventados, e a haste é desenhada bem mais curta do que uma de verdade. Cada pesinho é considerado um quarto tão pesado quanto o peso do pêndulo. A curvatura e as mudanças de comprimento são feitas bem maiores do que as reais para que você possa vê-las. Os valores mostrados são calculados para uma haste de aço de cerca de um metro.",
  values: { " s a day": " s por dia" },
  text: "Pêndulo compensado de barra composta. C é uma barra composta de latão e ferro ou aço, soldados com o latão para baixo. Como o latão se expande mais do que o ferro, a barra se curva para cima quando esquenta e leva consigo os pesos, W, W, elevando o centro do peso total, M, W, para elevar o centro de oscilação tanto quanto o alongamento da haste do pêndulo o deixaria descer."
});
