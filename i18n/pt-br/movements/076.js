M507.tr(76, {
  title: "Ressalto contador de voltas",
  lede: "Um pino numa roda grande dá uma batida numa alavanca uma vez a cada volta. A alavanca levanta um dedo articulado, que move uma roda dentada um dente. Assim, a roda dentada conta as voltas da roda grande.",
  alt: "Uma roda dentada à esquerda. À direita dela, uma alavanca na horizontal gira num pino fixo, com um dedo articulado na ponta esquerda, enfiado sob os dentes. Atrás, parte de uma roda grande leva um pino que desce sobre a ponta direita da alavanca. Um segundo dedo, no alto à esquerda, descansa nos dentes.",
  parts: {
    big: { name: "Roda grande", note: "A roda cujas voltas são contadas. O pino na face dela bate na alavanca uma vez a cada volta." },
    wheel: { name: "Roda de catraca", note: "Uma roda com dentes inclinados, chamada catraca. Ela avança um dente a cada volta da roda grande. Observe o dente vermelho." },
    finger: { name: "Lingueta articulada", note: "Um dedo, chamado lingueta, articulado na ponta da alavanca. Ao subir, levanta um dente. Ao descer, dobra para trás e desliza sobre os dentes." },
    lever: { name: "Alavanca", note: "Gira num pino fixo, e se chama ressalto. O pino empurra a ponta direita para baixo, e a ponta esquerda sobe." },
    click: { name: "Lingueta de trava", note: "Um dedo num pino fixo, chamado lingueta de trava. Ele deixa a roda contadora girar para a frente e a impede de voltar." }
  },
  controls: { studs: { label: "Pinos na roda grande", options: { "1": "1 pino", "2": "2 pinos" } } },
  speed: { label: "Roda grande", unit: " rpm" },
  readouts: { turns: "Roda grande", teeth: "Roda de catraca" },
  how: [
    "A roda grande gira devagar. Uma vez por volta, o pino dela desce sobre a ponta direita da alavanca e a empurra para baixo. A alavanca gira no pino dela, e a ponta esquerda sobe.",
    "O dedo articulado na ponta esquerda se prende por baixo de um dente e o levanta, então a roda contadora gira um pouco. Depois o pino escorrega da ponta da alavanca. A ponta esquerda, mais pesada, cai de volta com o próprio peso. Na descida, o dedo dobra para trás por cima do dente seguinte e cai por baixo dele. Enquanto isso, a lingueta de trava segura a roda contadora parada.",
    "Conte as voltas da roda grande e os dentes da roda contadora. Os números ficam iguais. Experimente 2 pinos. Agora a roda avança dois dentes a cada volta."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. A alavanca é desenhada como uma barra reta, em vez da barra com forma especial de Brown, e a roda grande aparece inteira, mas menor. As placas, o suporte, o pino de parada embaixo da alavanca, os tamanhos e o número de dentes foram inventados. A alavanca cai livremente, sem quicar.",
  values: { " turn": " volta", " turns": " voltas", " tooth": " dente", " teeth": " dentes" },
  text: "É outro mecanismo para registrar ou contar revoluções. Um ressalto, B, apoiado no pivô fixo C, é atingido a cada revolução da roda grande (representada em parte) por um pino, D, preso à dita roda. Isso faz a ponta do ressalto mais próxima da roda de catraca A ser levantada e girar a roda a distância de um dente. O ressalto volta por seu próprio peso à posição original depois que o pino D passou, tendo a ponta uma articulação para permitir que passe pelos dentes da roda de catraca."
});
