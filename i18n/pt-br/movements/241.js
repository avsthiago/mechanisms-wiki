M507.tr(241, {
  title: "Roda movida por um dente só",
  lede: "Uma roda pequena com um só dente curvo gira o tempo todo. A cada volta, o dente pega a roda grande e a empurra um dente para a frente. Depois, um braço de mola curvo impede a roda grande de voltar.",
  alt: "Uma roda grande com dentes inclinados, como dentes de serra, gira num eixo no meio. Embaixo e à esquerda dela, uma roda pequena e redonda gira atrás, com um único dente vermelho curvo que entra num vão entre os dentes. Em cima e à esquerda, um braço verde curvo num pino apoia a ponta em outro vão.",
  parts: {
    drive: { name: "Roda de um dente", note: "Uma roda pequena e redonda que gira o tempo todo. Ela leva um único dente curvo. Observe o dente vermelho entrar num vão da roda grande a cada volta." },
    driven: { name: "Roda grande", note: "Uma roda com dentes inclinados, como dentes de serra. A cada empurrão ela anda um dente e depois fica parada. A faixa escura mostra quanto ela já girou." },
    spring: { name: "Braço de mola", note: "Um braço curvo num pino, apertado contra os dentes. A ponta dele sobe por cada dente inclinado e cai no vão seguinte. Ele impede a roda grande de girar para trás." }
  },
  controls: { n: { label: "Dentes na roda pequena", options: { "1": "1", "2": "2", "3": "3" } } },
  readouts: { in: "Roda pequena", out: "Roda grande" },
  how: [
    "A roda pequena gira o tempo todo. A cada volta, o dente curvo dela entra num vão entre dois dentes da roda grande. Ele aperta o lado íngreme de um dente e empurra a roda grande. Depois ele sai do vão de novo.",
    "No resto da volta, nada empurra a roda grande, então ela fica parada. O braço de mola a segura ali. Enquanto a roda anda, a ponta do braço sobe por um dente inclinado e cai no vão seguinte. Agora o lado íngreme de um dente fica na frente da ponta, e a roda não consegue voltar.",
    "Cada dente da roda pequena faz a roda grande andar um dente. Experimente 1 dente e conte os passos numa volta da roda pequena. Depois experimente 3 e conte de novo."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. A placa e a base atrás das rodas, os pinos e a espessura das peças foram inventados. As medidas, o número de dentes e as formas do dente curvo e do braço de mola foram copiados do desenho. Brown não diz o que gira a roda pequena, então aqui ela simplesmente gira. O braço de mola foi feito como um braço rígido que gira no pino e se apoia nos dentes. Uma mola de verdade se dobraria. A escolha de 2 ou 3 dentes na roda pequena foi acrescentada para comparar.",
  values: { " turns": " voltas", " tooth": " dente", " teeth": " dentes" },
  text: "Movimento circular intermitente é transmitido à roda A pelo movimento circular contínuo da roda menor, de um só dente."
});
