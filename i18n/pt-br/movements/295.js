M507.tr(295, {
  title: "Escape de cilindro, roda de perto",
  lede: "Este é um escape de cilindro visto de cima. Dentes em forma de cunha passam um de cada vez por um tubo com metade da parede cortada. Cada dente dá um pequeno empurrão no tubo ao entrar e outro ao sair.",
  alt: "Visto de cima, um meio anel grosso, a parede cortada de um tubo, fica no caminho de uma fileira de dentes em cunha na borda de uma roda grande. Um dente está dentro do meio anel e o seguinte espera do lado de fora. Um balanço fraco e uma mola enrolada ficam por cima.",
  parts: {
    wheel: { name: "Roda de escape", note: "A mola real, que não aparece, tenta girá-la sempre. Cada dente é uma pequena cunha apoiada num pino. Observe o dente vermelho passar pelo cilindro." },
    cyl: { name: "Cilindro", note: "Um tubo fino com metade da parede cortada onde os dentes passam. Um dente descansa primeiro na parte de fora da parede, depois na de dentro." },
    balance: { name: "Balanço", note: "Um anel pesado preso ao alto do cilindro. Ele balança o cilindro para lá e para cá e define o ritmo." },
    spring: { name: "Mola do balanço", note: "Uma mola fina e enrolada. Ela sempre puxa o balanço de volta para o meio, então ele continua oscilando." }
  },
  controls: { k: { label: "Mola do balanço", presets: { "20": "Mole", "40": "Média", "80": "Dura" } } },
  readouts: { beat: "Batidas", swing: "Balanço" },
  how: [
    "Você está olhando direto para dentro do tubo, que se chama cilindro. O meio anel grosso é a parede dele. A outra metade é cortada. Uma mola, que não aparece, tenta girar a roda de escape, então os dentes vêm para o cilindro pela direita. Um dente é parado quando a ponta dele encontra a parte de fora da parede.",
    "O balanço gira o cilindro até a ponta da parede passar pela ponta do dente. O dente entra, e as costas inclinadas dele empurram a ponta da parede para cima e para o lado. Esse é o empurrão que mantém o balanço oscilando. Depois a ponta descansa contra a parte de dentro da parede. Na volta, a outra ponta da parede passa pela ponta do dente. O dente sai deslizando e dá um empurrão no outro sentido.",
    "A mola do balanço puxa o balanço de volta para o meio, e isso marca o ritmo. Uma mola dura deixa os balanços mais rápidos, então os dentes passam mais depressa. Experimente Mole e depois Dura, e observe o dente vermelho."
  ],
  note: "Este modelo foi refeito a partir do desenho e da descrição de Brown. Brown desenha o cilindro em várias posições ao mesmo tempo, com linhas pontilhadas. Aqui ele é mostrado uma vez e se move. O balanço, a mola do balanço e o alto do cilindro são desenhados fracos para você ver os dentes abaixo deles. Escolha um para vê-lo sólido. A seta no desenho de Brown aponta para o outro lado em relação à roda daqui, porque dentes com este formato só funcionam quando as pontas mais baixas vão na frente. A borda, os raios e os postes da roda, o balanço, a mola do balanço, a placa e os tamanhos foram inventados. O atrito que mantém o balanço regular é um palpite simples.",
  values: { " a min": " por min" },
  text: "Um escape de cilindro. O 294 mostra o cilindro em perspectiva, e o 295 mostra parte da roda de escape em escala grande e representa as diferentes posições tomadas pelo cilindro, A, B, durante uma oscilação. As palhetas, a, b, c, na roda repousam alternadamente na parte de dentro e na de fora do cilindro. No alto do cilindro está preso o balanço. As palhetas da roda são chanfradas para manter o impulso do balanço, deslizando contra a borda chanfrada do cilindro."
});
