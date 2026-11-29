M507.tr(277, {
  title: "Catraca do tambor do revólver",
  lede: "Puxar o cão deste revólver também gira o tambor. Um dedinho no cão, chamado lingueta, empurra uma catraca na parte de trás do tambor. A cada vez que o cão é puxado, a câmara seguinte gira até o alto, pronta para disparar.",
  alt: "À esquerda, a parte de trás de um tambor redondo e grande, vista de lado, com um anel de dentes de serra na face de trás. À direita, um cão que gira num pino. Um dedo fino pende de um pino na parte de baixo do cão e sobe até os dentes. Uma mola fina, presa a um bloco fixo acima, aperta o dedo contra os dentes.",
  parts: {
    hammer: { name: "Cão", note: "Ele gira para trás em torno do pino quando você o puxa com o polegar. O furo escuro e pequeno mostra que ele está girando." },
    hand: { name: "Lingueta", note: "Um dedo fino que empurra, chamado lingueta, preso a um pino na parte de baixo do cão. Quando o cão vai para trás, ela sobe e empurra um dente. Observe a ponta dela." },
    spring: { name: "Mola", note: "Uma mola plana e fina, presa no alto. Ela mantém o dedo apertado contra os dentes." },
    ratchet: { name: "Catraca", note: "Seis dentes de serra na parte de trás do tambor, um para cada câmara. Cada dente tem um lado íngreme para o dedo empurrar." },
    cyl: { name: "Tambor", note: "Ele guarda seis tiros. A ponta vermelha da câmara mostra quanto ele girou." }
  },
  controls: { cock: { label: "Cão puxado para trás", presets: { "0": "Abaixado", "50": "Pela metade", "100": "Até o fim" } } },
  readouts: { ch: "Câmara de cima", turn: "Girou" },
  speed: { label: "Tiros por minuto", unit: "" },
  how: [
    "Puxe o cão para trás e ele gira em torno do pino. Na parte de baixo do cão há um pino que leva um dedo fino. Quando o cão gira para trás, esse pino sobe, e o dedo sobe junto.",
    "Uma mola aperta a ponta do dedo contra os dentes de serra na parte de trás do tambor. Na subida, a ponta encontra o lado íngreme de um dente e o empurra, então o tambor gira um sexto de volta. Quando o cão cai, o dedo desliza para baixo pelo lado inclinado do dente seguinte e cai atrás dele, pronto para o próximo tiro.",
    "Pause, depois mova o controle do cão devagar, de abaixado até todo para trás. Observe o dedo levantar o dente. Depois volte para abaixado e observe o dedo passar por cima de um dente enquanto o tambor fica parado."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. A placa da armação, a base, o bloco que segura a mola e o mancal da frente do tambor foram inventados. O contorno do cão foi copiado do desenho. Num revólver de verdade, uma trava prende o tambor depois de cada giro e uma mola principal joga o cão para a frente. As duas foram deixadas de fora, e aqui o tambor simplesmente fica onde o dedo o deixa. Aqui a ponta da mola está presa a um ponto do dedo. Numa arma de verdade, ela desliza um pouco ao longo dele. O gatilho e o elo na parte de baixo do cão também foram deixados de fora.",
  values: {},
  text: "Invenção do Coronel Colt para obter o movimento do tambor de uma arma de fogo giratória pelo próprio ato de armar o cão. Quando o cão é puxado para trás para armá-lo, o trinco, a, preso à noz, atua sobre a catraca, b, na parte de trás do tambor. O trinco é mantido contra a catraca por uma mola, c."
});
