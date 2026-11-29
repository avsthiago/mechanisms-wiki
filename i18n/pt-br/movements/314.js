M507.tr(314, {
  title: "Escape de âncora de cronômetro",
  lede: "Um balanço oscila de um lado para o outro sobre uma mola enrolada e marca o tempo. Uma alavanca que balança, com dois ganchos, segura a roda de escape parada entre as oscilações. Quando a alavanca solta, um dente da roda empurra o próprio balanço, e não a alavanca.",
  alt: "Uma roda com dentes pontudos e inclinados. À direita dela, uma alavanca em pé balança num pino, com uma peça curva atravessada que termina numa ponta em gancho em cima e embaixo. O alto da alavanca termina num pequeno garfo, logo abaixo do eixo de um rolete redondo no canto de cima à direita. Um dedo sai do rolete na direção dos dentes da roda.",
  parts: {
    wheel: { name: "Roda de escape", note: "A mola real do relógio, que não aparece, tenta girá-la no sentido horário. Observe o ponto vermelho para ver a roda avançar num passo longo e num passo curto." },
    anchor: { name: "Alavanca e palhetas", note: "Uma peça só que balança num pino. As duas pontas em gancho, chamadas palhetas, se revezam para segurar um dente. Elas só seguram. A roda nunca as empurra. O alto da alavanca é um garfo com um entalhe." },
    balance: { name: "Balanço", note: "Uma roda que oscila para um lado e depois para o outro. O rolete no eixo dela leva um pino que movimenta o garfo e um dedo. Observe o dedo vermelho receber um empurrão de um dente." },
    spring: { name: "Mola do balanço", note: "Uma tira enrolada, presa à armação na ponta de fora e ao balanço na ponta de dentro. Ela sempre puxa o balanço de volta para o meio." }
  },
  controls: { spring: { label: "Mola do balanço", options: { s: "Macia", m: "Média", h: "Rígida" } } },
  readouts: { beat: "Batidas", swing: "Balanço" },
  how: [
    "A roda de escape está sempre tentando girar, mas uma palheta da alavanca fica no caminho de um dente e o segura. Durante a maior parte de cada oscilação, o balanço não toca em nada.",
    "Quando o balanço gira no sentido anti-horário, o pino do rolete bate no entalhe do garfo e derruba a alavanca para o outro lado. A palheta de cima escorrega para fora do dente e a roda fica livre. Um dente perto do rolete pega o dedo vermelho e o empurra. Esse empurrão mantém o balanço oscilando. Depois a palheta de baixo para a roda.",
    "Na oscilação de volta, o pino derruba a alavanca de novo. A roda só escorrega um pouco, da palheta de baixo para a de cima, e não dá empurrão. Assim o balanço recebe um empurrão a cada duas batidas. Experimente Macia, depois Rígida, e conte as batidas."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. O balanço com sua mola enrolada, a placa de trás, o número de dentes e as medidas foram inventados. Os dois pinos que param a alavanca estão no desenho. O dedo no rolete é reto aqui e curvo no desenho. A mola real foi deixada de fora e o empurrão dela na roda é considerado constante. As peças batem e deslizam umas nas outras sem atrito, e só o balanço e a roda são um pouco freados.",
  values: { " a min": " por min" },
  text: "Escape de alavanca de cronômetro. Neste, as palhetas, A e B, e a alavanca se parecem com as do escape de alavanca 296, mas estas palhetas apenas travam a roda de escape, sem dar impulso. O impulso é dado pelos dentes da roda de escape diretamente a uma palheta, C, presa ao balanço."
});
