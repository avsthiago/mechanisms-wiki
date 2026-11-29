M507.tr(316, {
  title: "Pêndulo de mercúrio",
  lede: "Um pêndulo de relógio cujo peso é um pote de vidro com mercúrio. O calor alonga a haste, o que atrasaria o relógio. O mercúrio se expande para cima na medida certa para anular isso.",
  alt: "A parte de baixo de um pêndulo. A haste termina numa porca e, abaixo dela, uma peça rosqueada passa por uma tampa chata e entra num pote de vidro alto. Duas tiras pendem da tampa e seguram o gargalo do pote com parafusos. O pote está cheio de mercúrio até cerca de um terço. Uma linha vermelha dá a volta no pote, no meio do mercúrio.",
  parts: {
    rod: { name: "Haste do pêndulo", note: "Uma haste longa de aço pendurada numa mola curta. Quando está quente, ela fica um pouco mais comprida, o que abaixa tudo que pende dela." },
    stirrup: { name: "Porca e tampa", note: "A porca sobe ou desce rosqueando, para acertar o relógio. A tampa e as duas tiras seguram o pote pelo gargalo." },
    jar: { name: "Pote de vidro", note: "Um pote de vidro comum. Ele desce junto com a haste quando está quente." },
    mercury: { name: "Mercúrio", note: "Um metal líquido pesado. Ele se expande muito mais do que o aço quando está quente, então o nível dele sobe no pote." },
    mark: { name: "Marca do centro", note: "Não é uma peça de verdade. A linha vermelha marca o centro da oscilação. Observe-a ficar na altura da linha escura da tábua enquanto o pote sobe e desce." }
  },
  controls: { temp: { label: "Temperatura" } },
  readouts: { rod: "Haste mais longa", hg: "Mercúrio sobe", plain: "Peso comum" },
  how: [
    "Mude a temperatura e observe o pote. Quando está quente, a haste fica mais longa e o pote desce. Ao mesmo tempo, o mercúrio sobe dentro do pote. A linha vermelha fica na altura da linha escura da tábua.",
    "Um pêndulo marca o tempo pelo comprimento dele, medido até o meio do peso. Um pêndulo mais longo balança mais devagar. Com um peso maciço, um dia quente faria o relógio atrasar cerca de 7 segundos. Aqui o mercúrio sobe o dobro do que a haste desce, então o meio do mercúrio fica na mesma altura.",
    "As mudanças reais são pequenas demais para ver, menos de meio milímetro. O modelo as faz muito maiores. Experimente 5 °C, depois 35 °C, e fique de olho na linha vermelha."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown, que mostra só a ponta do pêndulo com o pote. A haste de cima, a mola, o suporte e a tábua de trás foram inventados, e a haste é desenhada bem mais curta do que uma de verdade. As mudanças de comprimento são feitas bem maiores do que as reais para que você possa vê-las. Os valores mostrados são calculados para uma haste de aço de cerca de um metro, e o vidro é considerado como se não mudasse.",
  values: { " s a day": " s por dia" },
  text: "Pêndulo compensado de mercúrio. Um pote de vidro com mercúrio é usado como peso do pêndulo. Quando a haste do pêndulo se alonga com o aumento da temperatura, a expansão do mercúrio no pote o leva a uma altura maior dentro dele e, assim, eleva o centro de gravidade em relação à haste o bastante para compensar a expansão da haste para baixo. Quando a haste se contrai com a redução da temperatura, a contração do mercúrio o abaixa em relação à haste. Desse modo o centro de oscilação é sempre mantido no mesmo lugar, e o comprimento efetivo do pêndulo é sempre o mesmo."
});
