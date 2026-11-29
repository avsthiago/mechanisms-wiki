M507.tr(37, {
  title: "Pinhão cônico e pinos em espiral",
  lede: "Um cone dentado gira com velocidade constante. Ele move um segundo cone que acelera ao longo de cada volta e depois volta a ficar lento. O segredo é uma fileira de pinos que sobe em espiral em volta do segundo cone.",
  alt: "Dois cones em pé lado a lado, em eixos verticais. O cone da esquerda é largo em cima e tem dentes compridos por toda a face inclinada. O cone da direita é largo embaixo e leva uma fileira de pinos que sobe em espiral em volta dele. Os pinos entram entre os dentes onde as duas inclinações se encontram.",
  parts: {
    drive: { name: "Cone dentado", note: "Um cone com dentes por toda a extensão da inclinação. Ele gira com velocidade constante e faz o movimento." },
    driven: { name: "Roda de pinos", note: "Um cone de ponta-cabeça, girado pelos pinos. Ele é lento quando um pino baixo é empurrado e rápido quando é um pino alto." },
    studs: { name: "Pinos", note: "Pequenas hastes postas numa espiral que sobe em volta da roda de pinos. Observe o vermelho. É o pino que os dentes estão empurrando agora." }
  },
  controls: { spiral: { label: "Espiral dos pinos", options: { steep: "Subida íngreme", gentle: "Subida suave" } } },
  readouts: { in: "Motora", out: "Movida" },
  how: [
    "O cone da esquerda gira com velocidade constante. Um dos dentes dele pega um pino do cone da direita e o empurra. Depois o dente seguinte pega o pino seguinte. O pino que está sendo empurrado aparece em vermelho. Os dois cones giram em sentidos opostos, então a velocidade da roda movida tem um sinal de menos.",
    "Os pinos sobem em espiral em volta do cone da direita. Lá embaixo, o cone dentado é fino e a roda de pinos é larga, então a roda de pinos gira devagar. Mais para cima, o cone dentado é largo e a roda de pinos é estreita, então o mesmo empurrão gira a roda de pinos bem mais rápido. Cada pino é mais alto que o anterior, então a roda de pinos acelera aos poucos, de degrau em degrau.",
    "Depois do pino de cima, o pino de baixo volta a aparecer e a velocidade cai de uma vez. Experimente Subida íngreme, depois Subida suave. Observe a velocidade da roda movida e veja qual espiral muda mais."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown não diz qual cone move, até onde a espiral sobe nem o que acontece quando ela acaba. Aqui o cone dentado move e a espiral dá uma volta só, então a roda de pinos cai da velocidade mais alta para a mais baixa com uma batida a cada volta. A velocidade muda em pequenos degraus, um para cada pino. O suporte, os tamanhos, o número de dentes e de pinos e a espiral suave foram inventados.",
  values: {},
  text: "Movimento rotativo uniforme em variável. A roda cônica, ou pinhão, à esquerda tem dentes cortados em toda a largura da face. Os dentes dela trabalham com uma série de pinos dispostos em espiral numa roda cônica."
});
