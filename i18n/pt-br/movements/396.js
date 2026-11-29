M507.tr(396, {
  title: "Escape de âncora e alavanca de Reed",
  lede: "Um balanço oscila de um lado para o outro, preso a uma mola em espiral, e marca o tempo. Uma alavanca segura a roda de escape parada entre as oscilações. O balanço recebe um empurrão a cada oscilação: num sentido pela alavanca, no outro direto de um dente da roda.",
  alt: "Um balanço grande à esquerda. Uma roda menor, com dentes pontudos e inclinados, à direita, passa por cima da borda dele. Uma alavanca reta atravessa o meio da roda dentada. A ponta da esquerda é um pequeno garfo ao lado de um rolete no eixo do balanço. A ponta da direita gira num pino e leva uma peça curva com a ponta em gancho, acima e abaixo da roda.",
  parts: {
    wheel: { name: "Roda de escape", note: "A mola principal do relógio, que não aparece, tenta sempre girá-la no sentido horário. Observe o ponto vermelho para vê-la avançar em dois passos, um mais longo que o outro." },
    anchor: { name: "Alavanca e palhetas", note: "Uma peça só, que balança num pino. As duas pontas em gancho, chamadas palhetas, se revezam para segurar um dente. A de cima só segura. A de baixo tem uma ponta inclinada em que um dente pode empurrar. A outra ponta da alavanca é um garfo com um entalhe." },
    balance: { name: "Balanço", note: "Uma roda que oscila para um lado e depois para o outro. O rolete no eixo dela leva um pino vermelho que move o garfo, e um dedo comprido com um ponto vermelho. Observe um dente empurrar o dedo numa oscilação e o garfo empurrar o pino na seguinte." },
    spring: { name: "Mola do balanço", note: "Uma tira em espiral, presa à armação na ponta de fora e ao balanço na ponta de dentro. Ela sempre puxa o balanço de volta para o meio." }
  },
  controls: { spring: { label: "Mola do balanço", options: { s: "Mole", m: "Média", h: "Dura" } } },
  readouts: { beat: "Batidas", swing: "Oscilação" },
  how: [
    "A roda de escape está sempre tentando girar, mas uma palheta da alavanca fica no caminho de um dente e o segura. Durante a maior parte de cada oscilação, o balanço não toca em nada.",
    "Quando o balanço oscila no sentido anti-horário, o pino vermelho do rolete bate no entalhe do garfo e joga a alavanca para o outro lado. A palheta de cima escorrega para fora do dente e a roda fica livre. Um dente perto do rolete pega o dedo e empurra o balanço. Depois a palheta de baixo para a roda.",
    "Na oscilação de volta, o pino joga a alavanca para o outro lado. A ponta da palheta de baixo é inclinada. Quando o dente escorrega nela, ele empurra a alavanca, e o garfo empurra o pino. Assim o balanço é empurrado nas duas oscilações, e a roda é solta só uma vez para cada empurrão. Experimente Mole, depois Dura, e conte as batidas."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. A mola em espiral, a placa de trás, o número de dentes e os tamanhos foram inventados. O balanço fica mais perto da roda de escape do que no desenho, e o dedo no rolete dele é mais comprido e reto, para que um dente consiga alcançá-lo. Os dois pinos que param a alavanca estão no desenho. A mola principal foi deixada de fora e o empurrão dela na roda é considerado constante. As peças batem e deslizam umas nas outras sem atrito, e só o balanço e a roda são um pouco freados.",
  values: { " a min": " por min" },
  text: "Escape de âncora e alavanca para relógios, patenteado por G. P. Reed. A alavanca é aplicada em combinação com o escape de cronômetro de tal modo que todo o impulso dado ao balanço num sentido é transmitido através da alavanca, e todo o impulso no sentido oposto é transmitido diretamente à palheta de impulso do cronômetro, travando e destravando a roda de escape apenas uma vez a cada impulso dado pela dita roda."
});
