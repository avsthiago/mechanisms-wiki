M507.tr(114, {
  title: "Pinhão com dentes parciais e duas cremalheiras",
  lede: "Uma engrenagem pequena, chamada pinhão, com dentes em apenas parte da borda gira sem parar. Ela empurra uma armação para um lado, descansa um momento e a empurra de volta para o outro lado. Um giro constante vira empurra, descansa, puxa, descansa.",
  alt: "Uma armação oval em forma de anel, com pontas redondas, tem uma fileira de dentes de engrenagem ao longo do lado reto de dentro, em cima, e outra embaixo. Dentro dela gira uma pequena engrenagem, com dentes em apenas parte da borda. Uma haste sai de cada ponta da armação e desliza por um suporte.",
  parts: {
    gear: { name: "Pinhão com dentes parciais", note: "Uma engrenagem pequena com dentes em apenas parte da borda. Gira o tempo todo. Observe a faixa vermelha para contar as voltas." },
    frame: { name: "Armação com cremalheiras", note: "Uma armação com uma fileira de dentes ao longo da borda de dentro, em cima, e outra ao longo da borda de baixo. Cada fileira se chama cremalheira." },
    rod: { name: "Hastes das pontas", note: "Duas hastes presas às pontas da armação. Deslizam pelos suportes e mantêm a armação andando em linha reta." }
  },
  controls: { k: { label: "Dentes no pinhão", options: { "5": "5 dentes", "6": "6 dentes", "7": "7 dentes" } } },
  readouts: { turns: "Pinhão", pos: "Armação" },
  values: { " turns": " voltas" },
  how: [
    "O pinhão gira no sentido horário o tempo todo. Primeiro seus dentes encontram a fileira de cima. O alto de uma roda que gira no sentido horário vai para a direita, então a armação é empurrada para a direita.",
    "Depois o último dente sai da fileira de cima e a armação para. A parte lisa da borda passa sem tocar em nada. Meia volta depois, o primeiro dente encontra a fileira de baixo. O fundo da roda vai para a esquerda, então a armação é empurrada de volta para a esquerda. Depois ela descansa de novo.",
    "Cada dente do pinhão move a armação um dente. Experimente 5 dentes, depois 7, e observe quanto a armação anda."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Os dentes cobrem menos da metade da borda do pinhão, para uma fileira soltar antes de a outra ser alcançada; senão a armação travaria. Os suportes, a base, a placa de trás, as hastes das pontas, as medidas e o número de dentes foram inventados. A escolha de 5, 6 ou 7 dentes foi acrescentada para comparação.",
  text: "Movimento circular uniforme em movimento retilíneo alternado, por meio de um pinhão mutilado, que aciona alternadamente a cremalheira de cima e a de baixo."
});
