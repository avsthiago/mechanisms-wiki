M507.tr(293, {
  title: "Escape duplex",
  lede: "Aqui uma roda faz dois trabalhos. Os dentes longos e pontudos se apoiam num pequeno rolete do balanço e seguram a roda parada. Os pinos curtos dão um empurrão no balanço, uma vez a cada ida e volta. Era usado em relógios de bolso.",
  alt: "Uma roda com dentes longos e pontudos na borda e um anel de pinos curtos saindo da face. Acima do alto da roda fica o eixo de um balanço que oscila. Um pequeno rolete com um entalhe fica nesse eixo, onde a ponta de um dente o toca, e um braço longo e fino vai do eixo até os pinos.",
  parts: {
    wheel: { name: "Roda de escape", note: "A mola real do relógio, que não aparece, tenta girá-la sempre no sentido horário. Os dentes longos a seguram e os pinos curtos da face dela empurram. Observe o ponto vermelho para vê-la avançar." },
    roller: { name: "Rolete e palheta", note: "Os dois estão presos no eixo do balanço. O rolete pequeno tem um entalhe que deixa passar um dente. O braço longo, chamado palheta, é o que os pinos empurram." },
    balance: { name: "Balanço", note: "Uma roda que oscila para um lado e depois para o outro. Ela leva o rolete e a palheta junto." },
    spring: { name: "Mola do balanço", note: "Uma tira enrolada, presa à armação na ponta de fora e ao balanço na ponta de dentro. Ela sempre puxa o balanço de volta para o meio." }
  },
  controls: { spring: { label: "Mola do balanço", options: { s: "Mole", m: "Média", h: "Dura" } } },
  readouts: { beat: "Batidas", swing: "Balanço" },
  how: [
    "A roda está sempre tentando girar. A ponta de um dente comprido se apoia no pequeno rolete, então a roda não pode se mover. O rolete gira para lá e para cá com o balanço e o dente só desliza sobre ele.",
    "O rolete tem um entalhe. Quando o balanço oscila no sentido anti-horário, o entalhe chega, e o dente escorrega para dentro dele e é levado adiante. A roda fica livre e salta para a frente. Logo um pino da roda alcança a palheta e a empurra. Esse empurrão mantém o balanço oscilando. Depois o dente comprido seguinte pousa no rolete e a roda para de novo.",
    "Na volta, o entalhe encontra o dente indo para o outro lado. O dente entra um pouco e é empurrado para fora de novo, então a roda não avança. Assim há um passo a cada duas batidas. A mola do balanço marca o ritmo. Experimente Mole e depois Dura, e conte as batidas."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown, que mostra só o alto da roda. O resto da roda, o balanço com a mola enrolada, a placa de trás e os tamanhos foram inventados. A palheta aqui é reta e no desenho é curva. O entalhe foi girado para o ponto do rolete onde ele precisa estar para a roda funcionar. A mola real foi deixada de fora, e o empurrão dela na roda é considerado constante. O dente desliza no rolete sem atrito, e só o balanço e a roda são um pouco freados.",
  values: { " a min": " por min" },
  text: "Escape duplex, para relógios de bolso, assim chamado por reunir as características das rodas de dentes retos e das rodas de coroa. O eixo do balanço leva a palheta, B, que a cada oscilação recebe um impulso dos dentes de coroa. No eixo, A, da roda do balanço, é cortado um entalhe no qual os dentes da borda da roda caem sucessivamente depois que cada um dos dentes de coroa passa pela palheta de impulso, B."
});
