M507.tr(80, {
  title: "Linguetas em gancho movendo uma cremalheira",
  lede: "Uma alavanca balança para lá e para cá, e uma barra dentada sobe aos poucos. Dois ganchos pendem da alavanca e se revezam para levantar a barra. O balanço vira um empurrão reto, para um lado só.",
  alt: "Uma barra em pé com dentes de serra nas duas bordas e uma fenda comprida no meio. Atrás dela, uma alavanca na horizontal com uma bola em cada ponta balança num pino que passa pela fenda. Duas barras com gancho pendem da alavanca e se cruzam na frente da barra, cada uma prendendo nos dentes da borda mais distante.",
  parts: {
    lever: { name: "Alavanca oscilante", note: "Balança num pino fixo. As bolas pesadas nas pontas a mantêm balançando de forma regular." },
    bar: { name: "Cremalheira", note: "Uma barra com dentes de engrenagem ao longo dela, chamada cremalheira. Tem dentes nas duas bordas e uma fenda no meio. O pino da alavanca passa pela fenda, então a barra pode deslizar para cima passando por ele." },
    pawl: { name: "Linguetas em gancho", note: "Cada gancho, chamado lingueta, pende de uma ponta da alavanca e alcança os dentes da borda mais distante. Fica vermelho enquanto levanta a barra." }
  },
  controls: { swing: { label: "Balanço da alavanca", presets: { "4": "Mínimo", "9": "Pequeno", "16": "Largo" } } },
  speed: { label: "Velocidade do balanço", unit: " por min" },
  readouts: { in: "Alavanca", out: "Cremalheira" },
  how: [
    "Cada dente da barra tem a parte de baixo plana e o topo inclinado. Um gancho pende de cada ponta da alavanca. Os dois ganchos se cruzam e seguram os dentes da borda mais distante da barra.",
    "Quando a ponta direita da alavanca sobe, o gancho dela levanta a barra pelo dente que segura. Ao mesmo tempo, a ponta esquerda desce. O gancho dela desliza pelos dentes inclinados e cai embaixo de um dente mais baixo. Depois a alavanca balança de volta, e os ganchos trocam de tarefa. Assim, a barra sobe a cada balanço e nunca escorrega para trás.",
    "Observe qual gancho fica vermelho. Quando os dentes acabam, os ganchos são levantados e a barra cai de volta para recomeçar. Experimente Mínimo. Os ganchos não alcançam o dente seguinte, então a barra para. Depois experimente Largo e compare."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. A placa, o suporte do pino, as guias no pé da barra, os tamanhos e o número de dentes foram inventados. As guias seguram a barra de leve, para ela ficar parada entre as subidas. Levantar os ganchos e deixar a barra cair de volta no fim foi acrescentado para o modelo poder rodar sem parar.",
  text: "O movimento retilíneo é dado à barra com fenda A pela vibração da alavanca C, por meio das duas linguetas em gancho, que caem alternadamente nos dentes da barra-cremalheira com fenda A."
});
