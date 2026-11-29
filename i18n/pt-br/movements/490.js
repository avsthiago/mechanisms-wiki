M507.tr(490, {
  title: "Leme de navio",
  lede: "Uma roda de mão gira um tambor com uma corda enrolada. A corda passa por duas polias-guia até a ponta de uma alavanca comprida presa ao leme. Girar a roda balança a alavanca, e o leme junto.",
  alt: "Vista de cima do aparelho de governo de um navio. Uma roda de mão, vista de lado, fica num eixo com um tambor de corda. A corda vai para cima e para baixo até duas polias-guia e depois até a ponta de uma alavanca comprida, a cana do leme, que aponta para a cabeça do leme à direita.",
  parts: {
    wheel: { name: "Roda de mão e eixo", note: "O timoneiro gira esta roda. O eixo leva o tambor. Observe o cabo vermelho." },
    barrel: { name: "Tambor", note: "A corda é enrolada nele. Girando para um lado, uma ponta se enrola e a outra se solta." },
    rope: { name: "Corda", note: "Uma corda só, com as duas pontas amarradas na cana do leme. As marcas vermelhas nela mostram para onde ela anda." },
    pulleys: { name: "Polias-guia", note: "Duas rodas que viram a corda na esquina, para ela poder puxar a cana do leme para o lado." },
    tiller: { name: "Cana do leme", note: "Uma alavanca comprida presa ao alto do leme. Quando a corda puxa a ponta dela, o leme gira." }
  },
  controls: { k: { label: "Tambor", options: { "0.6": "Fino", "1": "Médio", "1.3": "Grosso" } } },
  readouts: { w: "Roda", r: "Leme" },
  how: [
    "A roda gira o tambor. Uma ponta da corda se enrola no tambor e a outra se desenrola dele. A corda vai do tambor, passa por uma polia-guia e chega à ponta da cana do leme. A outra ponta passa pela outra polia até o mesmo lugar.",
    "Então, quando uma parte da corda é puxada para dentro, a outra é solta na mesma medida. A ponta puxada arrasta a cana do leme na direção da sua polia, e o leme gira. Gire a roda de volta e a cana volta.",
    "Um tambor grosso recolhe mais corda a cada volta, então o leme balança mais longe. Experimente Fino, depois Grosso, e observe a cana do leme."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown, que é uma vista de cima, então o modelo fica deitado e é visto de cima. Brown não mostra como o conjunto é sustentado. O piso, os suportes embaixo dos mancais e das polias, o eixo do leme e os raios da roda foram inventados. A roda é girada para lá e para cá, como a roda de um navio, então a corda nunca acaba. A corda é tratada como uma corda que não estica.",
  values: { " turn": " volta" },
  text: "Aparelho de governo comum. Vista de planta. No eixo da roda de mão há um tambor no qual está enrolada uma corda que passa em volta das polias-guia e tem as pontas opostas presas à \"cana do leme\", ou alavanca, no alto do leme; ao girar a roda, uma ponta da corda é enrolada e a outra é solta, e a cana do leme se move num sentido ou no outro, conforme o sentido em que a roda é girada."
});
