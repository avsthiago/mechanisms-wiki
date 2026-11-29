M507.tr(88, {
  title: "Came e batentes",
  lede: "Uma came gira o tempo todo, mas o disco atrás dela se move aos saltos. Cada volta da came empurra o disco meia volta e depois o deixa descansar. Isso transforma um giro constante em um giro de anda-e-para.",
  alt: "Um disco plano grande com dois pinos quadrados perto da borda, um de cada lado. Na frente dele, uma came plana menor, em forma de concha de caracol, gira num eixo um pouco para o lado do centro do disco. Um degrau na borda da came fica logo abaixo do pino da esquerda.",
  parts: {
    cam: { name: "Came", note: "Uma placa plana em forma de concha de caracol, fixa no eixo que gira. O degrau da borda pega os batentes e os empurra." },
    disc: { name: "Disco", note: "Gira no próprio centro, um pouco para o lado do eixo da came. Só se move enquanto a came empurra um dos batentes." },
    stops: { name: "Batentes", note: "Dois pinos quadrados no disco, um oposto ao outro. Observe-os: o degrau empurra um e depois o solta." },
    brake: { name: "Freio", note: "Uma sapata pressionada contra a borda do disco por uma mola. Ela roça o suficiente para manter o disco parado enquanto ele descansa." }
  },
  controls: { centre: { label: "Centro do disco", options: { off: "Ao lado do eixo da came", on: "No eixo da came" } } },
  readouts: { cam: "Came", disc: "Disco" },
  how: [
    "A came gira sem parar. A borda dela tem um degrau. Quando o degrau chega, ele pega um batente do disco e o empurra. Enquanto empurra, o disco gira junto com a came.",
    "O disco gira num centro um pouco para o lado do eixo da came. Assim, o batente que está sendo empurrado vai se afastando devagar do eixo da came. Depois de meia volta, ele passa do alto do degrau e escapa. O disco descansa enquanto a came termina a volta. O resto da borda da came desce em rampa para dentro, então desliza pelos batentes que esperam. Depois o degrau chega ao outro batente, que agora espera onde o primeiro começou.",
    "Experimente No eixo da came. Agora o batente fica sempre à mesma distância do eixo da came. Ele nunca escapa do degrau, então o disco só gira junto com a came. Compare as duas leituras em cada caso."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. O formato da borda da came foi calculado para o degrau pegar cada batente e soltá-lo depois de meia volta. A placa de trás, o cubo redondo fixo onde o disco gira e todos os tamanhos foram inventados. Brown não diz o que mantém o disco parado enquanto ele descansa, então foi acrescentada uma sapata de freio pressionada por uma mola. A escolha do centro do disco foi acrescentada para mostrar por que os dois centros precisam ficar afastados.",
  values: { " turns": " voltas" },
  text: "Movimento rotativo contínuo convertido em movimento rotativo intermitente. A roda de disco B, que leva os batentes C, D, gira num centro excêntrico em relação à came A. Quando se dá movimento rotativo contínuo à came A, é comunicado à roda B um movimento rotativo intermitente. Os batentes se soltam do deslocamento da came a cada meia revolução, ficando a roda B em repouso até a came completar a sua revolução, quando o mesmo movimento se repete."
});
