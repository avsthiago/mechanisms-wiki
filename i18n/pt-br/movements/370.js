M507.tr(370, {
  title: "Movimento para polir espelhos",
  lede: "Uma máquina que esfrega um espelho sobre uma base de polimento num desenho que sempre muda. Uma manivela balança uma barra comprida, e o espelho vai na barra. Uma lingueta, um pequeno gancho que empurra um dente, gira o espelho um pouco a cada volta, então nenhuma passada esfrega do mesmo jeito.",
  alt: "Visto de cima: uma manivela, sob um trilho fixo de cima, balança o alto de uma barra comprida, cuja ponta de baixo desliza entre dois pinos num trilho de baixo. Sob a barra, uma roda de catraca dentada leva um espelho quadrado deitado numa base de polimento clara. Uma alavanca e uma lingueta ao lado da roda são movidas por uma haste ligada a um disco no eixo da manivela. Uma linha escura na base mostra o caminho de uma marca vermelha no espelho.",
  parts: {
    crank: { name: "Manivela e cabo", note: "Girada pelo cabo em cima. Embaixo, um braço move a barra e um disco fora do centro, chamado excêntrico, move a lingueta." },
    bar: { name: "Barra comprida", note: "O alto dela é preso à manivela. A ponta de baixo desliza entre dois pinos, então a barra desliza e balança." },
    ratchet: { name: "Roda de catraca", note: "Uma roda com dentes de serra num pino sob a barra. O espelho é preso a ela." },
    click: { name: "Lingueta e alavanca", note: "Uma alavanca com uma lingueta, movida por uma haste do excêntrico. Uma vez a cada volta, a lingueta empurra a roda por um dente." },
    mirror: { name: "Espelho", note: "Fica com a face para baixo na base de polimento. Observe a marca vermelha: o caminho dela é desenhado na base." },
    bed: { name: "Base de polimento", note: "Uma base plana coberta com pano e pó de polir. Fica parada enquanto o espelho a esfrega." }
  },
  controls: { teeth: { label: "Dentes da roda" } },
  readouts: { n: "Passadas", turn: "Espelho girado" },
  viewLabels: { front: "De cima, como no desenho" },
  how: [
    "Gire o cabo e o alto da barra anda em círculo. A ponta de baixo só consegue deslizar entre os dois pinos. Então a barra desliza para a frente e para trás e balança de um lado para o outro ao mesmo tempo, e o espelho esfrega a base num laço comprido.",
    "Se fosse só isso, o espelho seguiria o mesmo laço para sempre. Mas o excêntrico puxa a alavanca da lingueta para a frente e para trás uma vez a cada volta. A cada empurrão, a lingueta move a roda de catraca por um dente. O espelho gira junto, então o próximo laço esfrega num ângulo novo.",
    "Observe a linha na base se encher em volta do meio. Experimente 12 dentes, depois 20. Menos dentes significa um giro maior a cada passada, então o desenho se completa mais cedo."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Os postes sob os trilhos, a base de polimento, os tamanhos e o número de dentes foram inventados. O excêntrico é desenhado grande, com o centro perto do pino da manivela, para a lingueta andar um pouco mais que um dente. Os pinos deixam a barra com um pouco de folga, e a barra aparece centralizada entre eles. Nada segura a roda entre os empurrões, exceto o atrito do espelho na base.",
  values: {},
  text: "Movimento para polir espelhos, cujo atrito deve variar o mais possível. O cabo gira a manivela, à qual estão ligadas a barra comprida e a roda de catraca presa a ela. O espelho é preso rigidamente à roda de catraca. A barra comprida, que é guiada por pinos no trilho de baixo, tem um movimento longitudinal e um oscilante, e a roda de catraca é obrigada a girar de modo intermitente por uma lingueta movida por um excêntrico no eixo da manivela, e assim o espelho tem um movimento composto."
});
