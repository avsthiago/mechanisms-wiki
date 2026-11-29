M507.tr(326, {
  title: "Corrediça-guia para haste de pistão",
  lede: "Um bloco desliza para cima e para baixo numa ranhura alta cortada na armação da máquina. Ele leva a haste do pistão, então a haste só pode se mover em linha reta. Uma biela da manivela empurra o bloco, e o volante mantém tudo girando com suavidade.",
  alt: "Uma armação alta de máquina, afunilada, com uma ranhura pelo meio. Um bloco desliza na ranhura. Uma biela liga o bloco a uma manivela no alto da armação, e um volante grande fica atrás.",
  parts: {
    crank: { name: "Volante e manivela", note: "Uma roda pesada num eixo, com um braço curto e um pino na ponta da frente. O peso da roda mantém a manivela girando por igual." },
    rod: { name: "Biela", note: "Liga o pino da manivela à corrediça. Ela se inclina para um lado e depois para o outro enquanto a manivela gira." },
    slide: { name: "Corrediça", note: "Um bloco que se encaixa na ranhura da armação. A ranhura impede que ele se incline, então ele só pode subir e descer." },
    wrist: { name: "Pino da corrediça", note: "Prende a biela à corrediça. Observe-o subir e descer em linha reta enquanto o pino da manivela dá a volta." },
    piston: { name: "Haste do pistão e pistão", note: "Desce da corrediça, passa pela base e entra no cilindro. É empurrada e puxada pelo vapor." }
  },
  controls: { r: { label: "Raio da manivela", presets: { "14": "Curto", "24": "Médio", "34": "Longo" } } },
  readouts: { p: "Corrediça", t: "Biela inclina", s: "Curso" },
  closed: "Cilindro",
  how: [
    "O pino da manivela anda em círculo. A biela o liga à corrediça, e a corrediça só pode subir e descer. Assim o pino que gira empurra e puxa a corrediça numa linha reta.",
    "A biela nunca fica totalmente em pé. Ela se inclina para um lado e depois para o outro. Uma biela inclinada empurra a corrediça contra o lado da ranhura. A parede da ranhura é aplainada, lisa e exata, então ela aguenta esse empurrão e a haste do pistão não se entorta.",
    "A corrediça anda mais rápido quando a manivela está na horizontal e para por um instante no alto e embaixo. Experimente um raio curto, depois um longo. Observe até onde a corrediça vai e quanto a biela se inclina. Escolha Fechado para ver o cilindro como ele é visto por fora."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown mostra só a armação, a ranhura, a corrediça, a manivela e o volante. O cilindro, a tampa dele, a base, o mancal, o braço da manivela, a biela e todas as medidas foram inventados. O cilindro é desenhado transparente para que o pistão possa ser visto.",
  text: "Um meio simples de guiar, ou de obter um movimento paralelo, a haste do pistão de uma máquina. A corrediça, A, se move na ranhura vertical da armação, que é aplainada até ficar com a superfície exata, e é guiada por ela."
});
