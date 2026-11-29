M507.tr(505, {
  title: "Pinhão planetário e engrenagem anular",
  lede: "Uma engrenagem pequena num braço corre entre uma engrenagem do centro e um anel com dentes por dentro. Segure uma das duas parada e gire o braço, e a outra é levada em volta mais rápido que o braço.",
  alt: "Um anel grande com dentes por dentro. No centro dele há uma engrenagem com cerca de um terço da largura. Uma engrenagem pequena fica entre os dois e engrena com ambos. Um braço reto sai do centro, passa pelo pino da engrenagem pequena e vai além do anel.",
  parts: {
    arm: { name: "Braço", note: "Gira em torno do centro e leva a engrenagem pequena, num pino. A velocidade dele é definida pelo controle de velocidade." },
    sun: { name: "Engrenagem do centro", note: "Uma engrenagem no centro com dentes por fora. A listra escura mostra que ela está girando." },
    planet: { name: "Engrenagem pequena", note: "Anda no braço entre a engrenagem do centro e o anel, tocando os dois. Ela rola naquele que estiver parado." },
    ring: { name: "Anel", note: "Uma engrenagem com os dentes por dentro. Observe a marca vermelha na borda dela." }
  },
  controls: { hold: { label: "Parado", options: { ring: "O anel", sun: "A engrenagem do centro" } } },
  readouts: { a: "Braço", s: "Engrenagem do centro", r: "Anel" },
  speed: { label: "Velocidade do braço" },
  how: [
    "O anel fica parado e o braço gira. A engrenagem pequena rola por dentro do anel. Ao rolar, ela gira no próprio pino, e os dentes dela empurram a engrenagem do centro.",
    "A engrenagem do centro ganha uma volta por causa do braço, que leva a engrenagem pequena em volta dela. Ganha mais voltas pelo giro da engrenagem pequena. O anel tem muito mais dentes que a engrenagem do centro, então essa parte extra é grande, e a engrenagem do centro dá várias voltas para cada volta do braço.",
    "Agora segure a engrenagem do centro e solte o anel. A engrenagem pequena rola na engrenagem do centro e empurra o anel. O anel é grande, então só gira um pouco mais rápido que o braço. Experimente O anel, depois A engrenagem do centro, e compare os números na tela."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown mostra só as duas engrenagens, a engrenagem pequena e o braço. O disco atrás do anel que o prende ao pino do centro, a placa de trás, a base, os tamanhos e o número de dentes foram inventados.",
  values: {},
  text: "Outra forma simples do trem epicicloidal, em que o braço, D, leva um pinhão, B, que engrena tanto com uma roda de dentes retos, A, quanto com uma roda anular, C, ambas concêntricas com o eixo do braço. Qualquer uma das rodas, A, C, pode ficar parada, e a revolução do braço e do pinhão dará movimento à outra roda."
});
