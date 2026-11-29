M507.tr(291, {
  title: "Escape de cronômetro",
  lede: "Este escape foi feito para cronômetros, os relógios muito exatos usados antigamente para descobrir a posição de um navio no mar. Uma pequena trava numa tira elástica segura a roda de escape. O balanço a libera por um instante, recebe um empurrão e depois balança sozinho.",
  alt: "Uma roda com dentes de serra. Acima e à esquerda, um rolete redondo com um entalhe, no eixo de um balanço que oscila. Uma tira longa e fina fica na horizontal sobre o alto da roda, presa a um bloco na ponta direita. Uma pequena trava pende sob a tira e prende um dente. Uma segunda tira, mais fina, fica sobre a primeira, passa sob um gancho na ponta esquerda e chega quase ao eixo do balanço.",
  parts: {
    wheel: { name: "Roda de escape", note: "A mola real, que não aparece, tenta girá-la sempre no sentido horário. Observe o ponto vermelho para vê-la avançar um dente de cada vez." },
    detent: { name: "Mola longa e trava", note: "Uma tira elástica presa na ponta direita. A pequena trava sob ela segura um dente da roda. Um gancho na ponta esquerda passa por cima da mola fina." },
    thin: { name: "Mola fina", note: "Uma tira fraca presa na mola longa. A ponta dela sai além do gancho. Empurrada para baixo, ela se dobra sozinha. Empurrada para cima, encontra o gancho e levanta a mola longa junto." },
    balance: { name: "Balanço", note: "Uma roda que oscila para um lado e depois para o outro. No eixo dela há um rolete grande com um entalhe, que a roda empurra, e um pequeno pino que toca a mola fina." },
    spring: { name: "Mola do balanço", note: "Uma tira enrolada, presa à armação na ponta de fora e ao balanço na ponta de dentro. Ela sempre puxa o balanço de volta para o meio." }
  },
  controls: { spring: { label: "Mola do balanço", options: { s: "Mole", m: "Média", h: "Dura" } } },
  readouts: { beat: "Batidas", swing: "Balanço" },
  how: [
    "A roda de escape está sempre tentando girar. Um dente fica apoiado na pequena trava sob a mola longa, então a roda não pode se mover. Durante a maior parte do balanço, o balanço não toca em nada.",
    "Quando o balanço oscila no sentido anti-horário, o pequeno pino perto do eixo pega a ponta da mola fina e a levanta. A mola fina encontra o gancho, então a mola longa também sobe e a trava solta o dente. A roda salta para a frente. Outro dente, que esperava ao lado do rolete grande, bate no lado reto do entalhe e dá um empurrão no balanço. A trava volta a tempo de prender o dente seguinte.",
    "Na volta, o pino só dobra a mola fina para baixo e passa. Nada é solto, então a roda anda um dente a cada duas batidas. A mola do balanço marca o ritmo. Experimente Mole e depois Dura, e conte as batidas."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. O balanço com a mola enrolada, a placa de trás e os tamanhos foram inventados. As duas molas são mostradas como tiras rígidas em dobradiças, a longa na base e a fina no gancho, em vez de se dobrarem ao longo do comprimento. A mola real foi deixada de fora, e o empurrão dela na roda é considerado constante. As peças batem e deslizam umas nas outras sem atrito, e só o balanço e a roda são um pouco freados.",
  values: { " a min": " por min" },
  text: "Escape livre, ou de cronômetro, de Arnold, às vezes usado em relógios de bolso. Uma mola, A, é fixada ou parafusada na platina do relógio em b. No lado de baixo dessa mola está presa uma pequena trava, d, contra a qual repousam sucessivamente os dentes da roda de escape, B; e no alto da mola está fixado um pino, i, que segura uma mola mais leve e mais flexível, a qual passa sob um gancho, k, na ponta de A, de modo que fica livre quando é abaixada, mas, ao subir, levantaria A. No eixo do balanço há um pequeno pino, a, que toca a mola fina a cada oscilação da roda do balanço. Quando o movimento é no sentido mostrado pela seta, o pino abaixa a mola ao passar, mas, ao voltar, levanta-a, e com ela a mola A e a trava d, e assim deixa passar um dente da roda de escape, deixando-os cair logo em seguida para prender o dente seguinte. No mesmo instante em que esse dente escapa, outro bate contra o lado do entalhe, g, e restitui à roda do balanço a força perdida durante uma vibração. Compreende-se que só num ponto o movimento livre do balanço é contrariado durante uma oscilação."
});
