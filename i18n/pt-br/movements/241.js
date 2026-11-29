M507.tr(241, {
  title: "Roda movida por um dente só",
  lede: "Uma engrenagem pequena com um só dente gira sem parar. A cada volta, o dente pega a engrenagem grande e a faz andar um dente. Depois, uma mola curva segura a engrenagem grande parada até o próximo empurrão.",
  alt: "Uma roda grande com dentes inclinados, como dentes de serra, gira num eixo no meio. Embaixo e à esquerda dela, uma roda pequena e redonda com um único dente vermelho fino gira ao lado. Em cima, um braço de mola curvo apoia a ponta num vão entre dois dentes da roda grande.",
  parts: {
    drive: { name: "Engrenagem de um dente", note: "Uma roda pequena e redonda com um único dente, girada pela manivela. Observe o dente vermelho entrar num vão da engrenagem grande a cada volta." },
    driven: { name: "Engrenagem movida", note: "A engrenagem grande, de dentes inclinados. Ela anda um dente a cada volta da engrenagem pequena. A faixa escura mostra quanto ela já girou." },
    spring: { name: "Braço de mola", note: "Uma tira curva de metal elástico. A ponta sobe por cada dente inclinado e cai no vão seguinte. Ela impede a engrenagem grande de voltar para trás." },
    crank: { name: "Manivela", note: "O cabo que gira a engrenagem pequena. Numa máquina de verdade, um motor faria isso." }
  },
  readouts: { in: "Engrenagem pequena", out: "Engrenagem grande" },
  how: [
    "Gire a manivela e a engrenagem pequena gira sem parar. A cada volta, o seu único dente entra num vão entre dois dentes da engrenagem grande. Ele empurra essa roda por um dente e depois sai do vão.",
    "No resto da volta, a engrenagem grande não recebe empurrão. A borda redonda da engrenagem pequena encosta na grande e não deixa ela girar. O braço de mola ajuda. A ponta dele sobe por um dente inclinado enquanto a roda anda e depois cai no vão seguinte. Um dente fica então na frente da mola, e a roda não consegue voltar para trás.",
    "Observe os dois indicadores. A engrenagem grande ganha um dente a cada volta da pequena. Deixe a velocidade bem baixa para ver o dente entrar no vão e a ponta da mola cair."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. A manivela, a placa e a base, os eixos, os tamanhos e o número de dentes foram inventados. O desenho mostra um dente curvo na engrenagem pequena. Aqui ele é reto e fino, e os vãos da engrenagem grande foram cortados para encaixar nele. O movimento da engrenagem grande foi calculado para que o dente a mova exatamente um dente e nada atravesse nada. O braço de mola foi desenhado como um braço curvo e rígido que gira num pino. Um de verdade se dobraria.",
  values: { " turns": " voltas", " tooth": " dente", " teeth": " dentes" },
  text: "Movimento circular intermitente é transmitido à roda A pelo movimento circular contínuo da roda menor, de um só dente."
});
