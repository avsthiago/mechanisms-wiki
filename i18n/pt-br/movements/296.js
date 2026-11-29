M507.tr(296, {
  title: "Escape de âncora",
  lede: "Um relógio de bolso marca o tempo com uma pequena roda que balança para lá e para cá numa mola enrolada. Cada balanço bate numa alavanca que oscila, e a alavanca deixa a roda de escape avançar meio dente. Quase todo relógio de dar corda funciona assim.",
  alt: "Uma roda com dentes pontudos e inclinados. Acima dela, uma peça chata balança num pino, com uma ponta em gancho pendendo entre os dentes de cada lado. Um braço da peça vai para a esquerda e termina num pequeno garfo. O garfo se encaixa num pino de um disquinho, que fica no eixo de uma roda maior, que oscila, com uma mola enrolada.",
  parts: {
    wheel: { name: "Roda de escape", note: "A mola real do relógio, que não aparece, tenta girá-la sempre no sentido horário. Observe o ponto vermelho para vê-la avançar em passos pequenos." },
    anchor: { name: "Âncora e alavanca", note: "Uma peça chata que balança num pino. As duas pontas em gancho, chamadas palhetas, se revezam para prender um dente. O braço longo, a alavanca, termina num garfo com um entalhe." },
    balance: { name: "Balanço", note: "Uma roda que oscila para um lado e depois para o outro. O disquinho no eixo dela leva um pino. Observe o pino vermelho entrar no entalhe do garfo uma vez a cada balanço." },
    spring: { name: "Mola do balanço", note: "Uma tira enrolada, presa à armação na ponta de fora e ao balanço na ponta de dentro. Ela sempre puxa o balanço de volta para o meio." }
  },
  controls: { spring: { label: "Mola do balanço", options: { s: "Mole", m: "Média", h: "Dura" } } },
  readouts: { beat: "Batidas", swing: "Balanço" },
  how: [
    "A roda de escape está sempre tentando girar, mas a âncora não deixa. Uma palheta fica no caminho de um dente e o segura. Durante a maior parte de cada balanço, o balanço não toca em nada.",
    "No meio do balanço, o pino vermelho entra no entalhe do garfo e derruba a alavanca para o outro lado. Isso levanta a palheta e a solta do dente. A ponta da palheta é inclinada, então, quando o dente sai deslizando, empurra a âncora ainda mais para o mesmo lado. Agora o garfo dá um pequeno chute no pino, e isso mantém o balanço oscilando. A outra palheta já entrou e prende o dente seguinte.",
    "O balanço e a mola dele marcam o ritmo, como um peso pulando numa mola. Uma mola dura puxa o balanço de volta com mais força, então ele oscila mais rápido e o relógio faz tique-taque mais depressa. Experimente Mole e depois Dura, e conte as batidas."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. O balanço com a mola enrolada, os dois pinos que param a alavanca, a placa de trás e os tamanhos foram inventados. Os dentes aqui são retos e no desenho são curvos. A mola real foi deixada de fora, e o empurrão dela na roda é considerado constante. As peças batem e deslizam umas nas outras sem atrito, e só o balanço e a roda são um pouco freados.",
  values: { " a min": " por min" },
  text: "Escape de âncora. A âncora, ou peça, B, que leva as palhetas, está presa à alavanca, E, C, numa de cujas pontas há um entalhe, E. Num disco preso ao eixo do balanço está fixado um pequeno pino, que entra no entalhe no meio de cada vibração, fazendo a palheta entrar e sair do meio dos dentes da roda de escape. A roda dá um impulso a cada uma das palhetas, alternadamente, ao deixar um dente, e a alavanca dá impulso à roda do balanço em sentidos opostos, alternadamente."
});
