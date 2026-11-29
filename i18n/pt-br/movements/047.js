M507.tr(47, {
  title: "Embreagem de atrito",
  lede: "Dois eixos se encontram ponta a ponta. Um cone num deles pode ser empurrado para dentro de um copo no outro, e o atrito faz o segundo eixo girar. Assim, uma máquina pesada começa a andar devagar, em vez de com um tranco repentino.",
  alt: "Um eixo com um copo largo na ponta, mostrado com um quarto cortado. Um cone num segundo eixo se encaixa dentro do copo. Uma alavanca embaixo desliza o cone para dentro e para fora.",
  parts: {
    drive: { name: "Copo motor", note: "Um copo largo preso na ponta do eixo motor. Um quarto dele está cortado para você ver dentro. A parede de dentro é inclinada, como o interior de uma tigela." },
    cone: { name: "Cone deslizante", note: "Encaixa dentro do copo. Desliza no eixo movido, mas sempre gira junto com ele. Observe a faixa escura na face dele." },
    out: { name: "Eixo movido", note: "Leva uma chaveta comprida, em que o cone desliza. A ponta dele gira livre num furo do copo." },
    lever: { name: "Alavanca", note: "Empurra o cone para dentro do copo ou o puxa para fora. O alto dela fica num anel que entra numa ranhura em volta do cubo do cone." }
  },
  controls: { clutch: { label: "Embreagem", options: { in: "Engatada", out: "Desengatada" } } },
  readouts: { in: "Eixo motor", out: "Eixo movido" },
  closed: "Copo",
  how: [
    "O eixo motor e o copo giram o tempo todo. O eixo movido só gira quando o cone é pressionado dentro do copo. Aí o lado inclinado do cone e a parede inclinada do copo se esfregam com força.",
    "O atrito não é um agarre firme. No começo, o copo escorrega pelo cone, e o eixo movido ganha velocidade pouco a pouco. Quando os dois giram na mesma velocidade, param de escorregar e giram como um só. Puxe o cone para fora e o eixo movido vai parando devagar.",
    "Experimente Desengatada e espere o eixo movido parar. Depois experimente Engatada. Observe a velocidade dele subir no mostrador em vez de saltar. Escolha Fechado para ver o copo inteiro, como ele aparece por fora."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown, que mostra a embreagem cortada ao meio. Aqui só um quarto do copo é cortado, para você ver o cone dentro dele. Os tamanhos, a inclinação do cone, os suportes e o formato da alavanca foram inventados. Brown não mostra onde o eixo movido termina; aqui ele gira num furo no cubo do copo. O ganho de velocidade é um modelo simples: o atrito soma a mesma quantidade de velocidade a cada segundo até os dois eixos se igualarem.",
  values: {},
  text: "Uma caixa de embreagem de atrito, engatada e desengatada pela alavanca de baixo. Isso é usado para ligar e desligar máquinas pesadas. O furo do disco à direita tem uma fenda que desliza sobre uma chaveta comprida fixada no eixo."
});
