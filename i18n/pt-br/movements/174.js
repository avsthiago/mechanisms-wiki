M507.tr(174, {
  title: "Grampo de bancada",
  lede: "Duas garras curvas giram em parafusos fixos numa bancada. Quando uma tábua é empurrada entre elas, as garras giram e se fecham nos lados dela. Quanto mais forte a tábua é empurrada, mais firme ela fica presa.",
  alt: "Uma placa chata com duas garras curvas, uma acima da outra, cada uma girando num parafuso. As pontas da esquerda delas se cruzam como as pontas de uma tenaz. Cada garra tem um lóbulo redondo à direita. Uma tábua comprida vem da direita, entre os lóbulos, e termina onde as garras a apertam.",
  parts: {
    board: { name: "Tábua", note: "A tábua é empurrada da direita. É a única coisa que você move. Ela gira as garras quando entra." },
    jaw: { name: "Garras", note: "Dois braços curvos, cada um girando no seu parafuso. O lóbulo redondo da direita é aberto pela tábua. A ponta da esquerda então se fecha na tábua." },
    screw: { name: "Parafusos", note: "Eles prendem cada garra à placa e deixam que ela gire. Eles não se movem." },
    mark: { name: "Listra vermelha", note: "Uma listra na tábua. Observe-a para ver até onde a tábua entrou." }
  },
  controls: { t: { label: "Espessura da tábua", presets: { 50: "Fina", 70: "Média", 80: "Grossa" } } },
  readouts: { x: "Tábua dentro", a: "Ângulo da garra" },
  how: [
    "Empurre a tábua pela direita. A ponta dela encontra o lóbulo redondo de cada garra e afasta os lóbulos. Cada garra gira no seu parafuso, então a ponta da esquerda dela se fecha em direção à tábua.",
    "As garras só giram enquanto a ponta da tábua passa pelos lóbulos. Depois disso, a tábua desliza por baixo deles. Logo a tábua chega às pontas curvas da esquerda das garras e não vai mais longe. Agora ela está presa, e empurrar com mais força a prende mais firme. Puxe a tábua para fora e as garras voltam.",
    "Experimente Fina, depois Grossa. Observe o ângulo da garra e até onde a tábua entra antes de ficar presa."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown mostra as duas garras, os dois parafusos e a tábua. O formato exato das garras, a placa de trás, a base, os batentes que seguram as garras abertas e a escolha de espessura da tábua foram inventados. As garras ficam uma na frente da outra onde as pontas se cruzam, então não se tocam. Um grampo de verdade precisaria de uma mola leve para abrir as garras de novo, e o atrito foi deixado de fora.",
  values: {},
  text: "Grampo de bancada de carpinteiro. Empurrando-se o grampo entre as garras, elas são feitas girar nos parafusos e prender os lados"
});
