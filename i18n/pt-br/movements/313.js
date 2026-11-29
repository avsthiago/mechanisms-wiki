M507.tr(313, {
  title: "Escape de cronômetro com trava de mola",
  lede: "Este é o escape de um cronômetro de navio, um relógio muito exato que era usado para descobrir a posição de um navio no mar. Uma pequena trava numa alavanca elástica segura a roda de escape. O balanço a solta por um instante, recebe um empurrão e depois balança sozinho.",
  alt: "Uma roda com dentes de serra. Acima dela, à direita, há um rolete redondo com um pequeno bloco saindo dele, no eixo de um balanço que oscila. Uma alavanca longa e fina fica em pé à direita da roda, presa num bloco na base. Uma pequena trava na alavanca pega um dente. Uma segunda tira, mais fina, corre ao longo da alavanca, passa sob um gancho na ponta de cima e chega quase ao eixo do balanço.",
  parts: {
    wheel: { name: "Roda de escape", note: "A mola real, que não aparece, tenta girá-la no sentido horário. Observe o ponto vermelho para ver a roda avançar um dente de cada vez." },
    detent: { name: "Alavanca e trava", note: "Uma alavanca elástica presa na base. A pequena trava na lateral dela bloqueia um dente da roda. Um gancho na ponta de cima passa por cima da mola fina." },
    thin: { name: "Mola de passagem", note: "Uma tira fraca presa na alavanca. A ponta dela sai para além do gancho. Empurrada para a alavanca, ela leva a alavanca junto. Empurrada para o outro lado, ela se dobra sozinha." },
    balance: { name: "Balanço", note: "Uma roda que oscila para um lado e depois para o outro. No eixo dela há um rolete grande com um bloco que a roda empurra, e um pequeno pino que toca a mola de passagem." },
    spring: { name: "Mola do balanço", note: "Uma tira enrolada, presa à armação na ponta de fora e ao balanço na ponta de dentro. Ela sempre puxa o balanço de volta para o meio." }
  },
  controls: { spring: { label: "Mola do balanço", options: { s: "Macia", m: "Média", h: "Rígida" } } },
  readouts: { beat: "Batidas", swing: "Balanço" },
  how: [
    "A roda de escape está sempre tentando girar. Um dente descansa na pequena trava da alavanca, então a roda não consegue andar. Durante a maior parte da oscilação, o balanço não toca em nada.",
    "Quando o balanço gira no sentido anti-horário, o pequeno pino perto do eixo pega a ponta da mola de passagem e a pressiona contra o gancho. A alavanca também precisa se mover, e a trava solta o dente. A roda salta para a frente. Outro dente, que esperava ao lado do rolete grande, bate no bloco do rolete e dá um empurrão no balanço. A alavanca volta a tempo de pegar o dente seguinte.",
    "Na oscilação de volta, o pino apenas dobra a mola de passagem para longe da alavanca e passa. Nada é solto, então a roda anda um dente a cada duas batidas. A mola do balanço marca o ritmo. Experimente Macia, depois Rígida, e conte as batidas."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. O balanço com sua mola enrolada, a placa de trás, o número de dentes e as medidas foram inventados. A alavanca aqui é reta e no desenho é arqueada, e a mola de passagem aponta direto para o eixo do balanço. As duas molas são mostradas como tiras rígidas em dobradiças, a alavanca na base e a mola de passagem no gancho, em vez de se dobrarem ao longo do comprimento. A mola real foi deixada de fora e o empurrão dela na roda é considerado constante. As peças batem e deslizam umas nas outras sem atrito, e só o balanço e a roda são um pouco freados.",
  values: { " a min": " por min" },
  text: "Escape de cronômetro, na forma comumente construída hoje. Quando o balanço gira no sentido da seta, o dente, V, no eixo do balanço pressiona a mola de passagem contra a alavanca, empurrando a alavanca para o lado e retirando a trava do dente da roda de escape. Quando o balanço volta, o dente, V, empurra a mola de passagem para o lado e passa por ela sem mover a alavanca, que então descansa contra a parada, E. P é a única palheta na qual o impulso é dado."
});
