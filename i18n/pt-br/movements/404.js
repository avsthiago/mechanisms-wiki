M507.tr(404, {
  title: "Ciclógrafo de barra curvada",
  lede: "Uma barra flexível é curvada por um parafuso até a borda dela formar parte de um círculo verdadeiro. Um lápis passado ao longo da borda desenha um arco por três pontos escolhidos. Você nunca precisa do centro do círculo, que pode ficar longe do papel.",
  alt: "Uma barra reta sobre uma folha de papel, com uma placa em pé em cada ponta. Cada placa segura um pequeno rolete. Uma barra curva e flexível, grossa no meio e fina nas pontas, passa por baixo dos roletes. Um parafuso com manípulo em asa empurra o meio da barra curva para fora, e um lápis desenha ao longo da borda de fora dela.",
  parts: {
    frame: { name: "Barra reta", note: "A base da ferramenta, com uma placa em pé em cada ponta. Cada placa segura um pequeno rolete que mantém uma ponta da barra flexível no lugar." },
    bar: { name: "Barra flexível", note: "Grossa no meio e com metade da espessura nas pontas. Esse formato faz com que ela se curve num círculo verdadeiro, e não numa curva mais fechada ou mais aberta." },
    screw: { name: "Parafuso", note: "Girado pelo manípulo em asa. Ele empurra o meio da barra flexível para fora e a curva." },
    pencil: { name: "Lápis", note: "Corre ao longo da borda de fora da barra flexível. Observe-o passar pelos três pontos escuros." }
  },
  controls: { t: { label: "Arco a desenhar", options: { "80": "Plano", "92": "Médio", "104": "Curvo" } } },
  speed: { label: "Velocidade", unit: " arcos por min" },
  readouts: { n: "Voltas do parafuso", r: "Raio" },
  how: [
    "Três pontos do arco estão marcados no papel. O parafuso é girado e empurra o meio da barra flexível para fora. Os roletes seguram as pontas dela, então a barra se curva. Quando a borda toca os três pontos, o lápis é passado ao longo dela.",
    "Uma barra de espessura igual se curvaria muito no meio e quase nada perto das pontas. Esta barra é grossa onde o empurrão a curva mais e fina onde o empurrão é fraco. Assim cada parte se curva na mesma medida, e a borda é um círculo verdadeiro em qualquer ajuste.",
    "Experimente um arco plano, depois um curvo. Conte as voltas do parafuso necessárias e veja o raio diminuir quanto mais a barra se curva."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. O papel, os três pontos e o lápis foram acrescentados. As pontas da barra flexível além dos roletes são desenhadas retas, porque nada as curva ali. Os tamanhos, a rosca do parafuso e a forma do manípulo foram inventados. A ferramenta fica pendurada para fora da borda do papel para o manípulo poder girar.",
  text: "Outro ciclógrafo. A barra elástica em arco tem metade da altura nas pontas em relação ao meio, e é feita de modo que a borda de fora coincida com um arco circular verdadeiro quando curvada ao máximo. Dados três pontos do arco desejado, a barra é curvada até eles por meio do parafuso, ficando cada ponta presa à barra reta por um pequeno rolete."
});
