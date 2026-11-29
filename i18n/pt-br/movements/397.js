M507.tr(397, {
  title: "Acionamento da lançadeira de uma máquina de costura",
  lede: "Uma manivela gira em ritmo constante, mas a lançadeira fica parada durante metade de cada volta. Depois ela dispara para um lado e volta. As máquinas de costura usavam isso para esperar a agulha e então passar a lançadeira pela laçada da linha.",
  alt: "Uma alavanca curva em pé, em forma de S comprido, apoiada num pino embaixo. Uma ranhura curva corre pelo meio dela. Uma manivela ao lado tem um pino vermelho que corre na ranhura. Do alto da alavanca, um elo chato vai para a esquerda até um bloco que desliza sob uma barra fixa.",
  parts: {
    crank: { name: "Manivela", note: "Gira em ritmo constante no seu eixo. O pino vermelho corre na ranhura da alavanca. Observe o pino." },
    lever: { name: "Alavanca curva", note: "Balança no pino da base. Metade da ranhura é curvada em volta do eixo da manivela, e ali o pino desliza sem mover a alavanca." },
    link: { name: "Elo", note: "Liga o alto da alavanca ao condutor da lançadeira." },
    driver: { name: "Condutor da lançadeira", note: "Desliza sob a barra e levaria a lançadeira. Ele espera, depois vai para a direita e volta." }
  },
  readouts: { cr: "Manivela", sh: "Lançadeira" },
  how: [
    "A manivela gira em velocidade constante. O pino vermelho dela fica numa ranhura curva da alavanca. A alavanca só pode balançar no pino da sua base.",
    "Metade da ranhura é curvada em círculo em volta do eixo da manivela. Enquanto o pino percorre essa metade, ele só desliza pela ranhura e a alavanca fica parada. Na outra metade da volta o pino já não está nesse círculo. Ele puxa a alavanca para a direita e a traz de volta. O elo passa isso para o condutor da lançadeira. Assim a lançadeira espera meia volta, depois vai e volta.",
    "Diminua a velocidade e observe os valores. O ângulo da manivela não para de crescer, mas o valor da lançadeira fica em 0 mm durante metade de cada volta."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. O mancal da manivela, o suporte da base, os pilares que seguram a barra e todos os tamanhos foram inventados. A manivela é desenhada mais curta que na figura de Brown. Com a manivela mais longa dele, a alavanca teria de balançar tanto que o elo não alcançaria a barra. A lançadeira em si foi deixada de fora.",
  text: "Movimento circular contínuo em movimento retilíneo alternativo intermitente. Um movimento usado em várias máquinas de costura para acionar a lançadeira. O mesmo movimento é aplicado em prensas de impressão de cilindro de três revoluções."
});
