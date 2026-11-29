M507.tr(360, {
  title: "Balancim, tambor e catraca",
  lede: "Um balancim balança de lá para cá, mas a roda grande atrás dele gira só para um lado. Um cordão do balancim gira um tambor para a frente e para trás, e uma pequena trava no tambor, chamada lingueta, empurra uma roda dentada, chamada roda de catraca, para um só lado. Isso transforma um movimento de balanço num giro contínuo.",
  alt: "Um balancim com uma peça curva em cada ponta balança no alto de uma coluna. Um cordão da ponta direita desce em volta de um tambor. Uma roda dentada fica dentro do tambor com uma trava apertando os dentes dela, e uma grande roda de raios gira atrás deles. Um peso pende de um cordão na ponta esquerda.",
  parts: {
    beam: { name: "Balancim", note: "Balança no alto da coluna. Uma peça curva em cada ponta deixa os cordões se enrolarem nela sem dobrar." },
    rope: { name: "Cordões", note: "O cordão da direita corre em volta do tambor. O da esquerda leva uma bola que pende reta para baixo." },
    drum: { name: "Tambor", note: "O tambor é solto no eixo. O cordão o gira para a frente e para trás, e ele leva a lingueta." },
    pawl: { name: "Lingueta", note: "Uma pequena trava presa ao tambor. Ela empurra a roda de catraca para um lado e escorrega de volta por cima dos dentes no outro." },
    ratchet: { name: "Roda de catraca", note: "Uma roda com dentes inclinados, presa ao eixo. A lingueta a empurra para um lado e estala por cima dos dentes no outro. Observe-a." },
    wheel: { name: "Roda grande e eixo", note: "Pesada, então depois que começa a girar continua girando enquanto a lingueta escorrega de volta." }
  },
  controls: { sw: { label: "Quanto o balancim balança", presets: { 8: "Pouco", 14: "Médio", 20: "Muito" } } },
  speed: { label: "Balanços do balancim", unit: " por min" },
  readouts: { b: "Balancim", d: "Tambor", f: "Roda grande" },
  how: [
    "Observe o cordão da ponta direita do balancim. Quando essa ponta sobe, o cordão puxa o tambor para um lado. Quando ela desce, o tambor volta. O tambor só balança, nunca dá volta completa.",
    "A lingueta é presa ao tambor e se apoia nos dentes da roda de catraca. Indo para um lado, ela empurra um dente e gira a roda, e a roda grande junto. Voltando, ela desliza por cima dos dentes com um estalo e deixa a roda em paz. A roda grande, pesada, continua girando nesse intervalo.",
    "Experimente um balanço pequeno, depois um grande. Um balanço maior gira o tambor mais longe, então a lingueta empurra mais dentes a cada curso."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. O balancim é balançado por uma mão ou manivela que não aparece. A coluna, a base e os dois mancais foram acrescentados para o conjunto ficar de pé, e os tamanhos, o número de dentes e o atrito na roda grande foram inventados. O cordão é amarrado nas duas pontas, então a bola só fica pendurada e acompanha a ponta esquerda do balancim.",
  text: "Movimento rotativo contínuo a partir de um oscilante. Fazendo-se o balancim vibrar, o tambor ao qual o cordão é preso, trabalhando solto no eixo do volante, dá movimento ao dito eixo por meio da lingueta e da roda de catraca, estando a lingueta presa ao tambor e a roda de catraca fixa no eixo."
});
