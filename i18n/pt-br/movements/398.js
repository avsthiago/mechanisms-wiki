M507.tr(398, {
  title: "Roda intermitente movida por came",
  lede: "Um disco com uma ranhura de três lóbulos gira em ritmo constante. Um pino na ranhura empurra uma armação para dentro e para fora, e uma haste da armação gira uma roda. A roda gira aos poucos, parando duas vezes a cada volta.",
  alt: "À esquerda, um disco redondo com uma ranhura em forma de trevo de três folhas. Um pino corre na ranhura, na ponta de uma haste. A haste é presa a uma pequena armação deslizante com um carretel no meio. Da armação, uma haste comprida vai para a direita até uma manivela curta numa roda grande.",
  parts: {
    cam: { name: "Came", note: "Um disco que gira em ritmo constante. Uma ranhura de três lóbulos é aberta na face dele." },
    slide: { name: "Armação deslizante", note: "O pino dela corre na ranhura. Ela só pode deslizar para a esquerda e para a direita, entre os dois trilhos fixos." },
    rod: { name: "Biela e manivela", note: "A biela comprida liga a armação a uma manivela curta na roda." },
    wheel: { name: "Roda", note: "É girada pela manivela. Observe o raio vermelho: ele para e depois segue." }
  },
  controls: { dw: { label: "Paradas na ranhura", options: { short: "Curtas", long: "Longas" } } },
  speed: { label: "Velocidade do came" },
  readouts: { w: "Roda", n: "Voltas" },
  how: [
    "O came gira em ritmo constante. O pino dele não consegue sair da ranhura, e a armação só desliza de lado. Então, conforme a distância da ranhura ao centro muda, a armação é empurrada para fora e puxada para dentro. A biela passa isso para a manivela da roda.",
    "Cada lóbulo da ranhura empurra a armação para fora e de volta uma vez, e isso gira a manivela uma vez. Três lóbulos dão três voltas da roda para cada volta do came. Entre os movimentos, partes da ranhura correm em círculo em volta do centro. Ali o pino fica sempre à mesma distância, a armação para, e a roda também.",
    "Experimente Curtas, depois Longas. Longas dá uma ranhura com trechos circulares mais compridos, então a roda espera mais tempo e depois anda mais rápido."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Os trilhos, a placa de trás, a forma exata da ranhura e todos os tamanhos foram inventados. Brown não diz onde a roda para; aqui ela para com a manivela em ângulo reto com a biela, então nunca para num ponto morto. O carretel na armação é desenhado como Brown mostra, mas aqui não faz nada.",
  text: "Movimento circular contínuo em movimento circular intermitente, sendo o came, C, o motor."
});
