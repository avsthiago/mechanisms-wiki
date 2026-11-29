M507.tr(359, {
  title: "Broca de bomba",
  lede: "Um disco pesado gira num bastão, e o bastão leva uma broca. Aperte uma barra para baixo e os cordões se desenrolam, o que faz o bastão girar. O disco continua girando e enrola os cordões de volta no outro sentido, levantando a barra.",
  alt: "Um fuso em pé com uma broca na ponta de baixo e um disco redondo e pesado perto do fim. Uma barra atravessada desliza no fuso. Dois cordões vão das pontas da barra até o topo do fuso e se enrolam nele.",
  parts: {
    bar: { name: "Barra atravessada", note: "Uma barra com um furo, solta no fuso. Você a aperta para baixo com a mão. Os cordões são amarrados nas duas pontas dela." },
    cords: { name: "Cordões", note: "Dois cordões das pontas da barra até o topo do fuso. Eles se enrolam no fuso, primeiro num sentido e depois no outro." },
    spindle: { name: "Fuso e broca", note: "O bastão que gira. A broca é fixada na ponta de baixo dele." },
    disc: { name: "Disco pesado", note: "Fixo no fuso. Depois que começa a girar, é difícil de parar, então mantém o fuso girando. Observe a listra vermelha nele." }
  },
  controls: { m: { label: "Peso do disco", options: { 150: "Leve", 400: "Médio", 900: "Pesado" } } },
  speed: { label: "Força na barra" },
  readouts: { w: "Fuso", y: "Barra", t: "Cordão enrolado" },
  values: { " turns": " voltas" },
  how: [
    "Olhe os cordões. Eles são enrolados no topo do fuso e amarrados nas pontas da barra. Quando a barra desce, os cordões se esticam e se desenrolam. Puxar um cordão para fora faz o fuso girar.",
    "A barra chega embaixo, mas o disco pesado ainda está girando. Ele enrola os cordões de novo, desta vez no outro sentido. Isso levanta a barra. Depois você aperta de novo, e o fuso gira num sentido, depois no outro, sem parar.",
    "Experimente o disco leve, depois o pesado. Um disco pesado continua girando por mais tempo e dá um giro mais firme. Aumente ou diminua a força e veja a velocidade do fuso."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. A mão não é desenhada: o modelo aperta a barra para baixo por você enquanto ela desce. Os comprimentos, o peso do disco e o atrito foram inventados. Um batente deixa a barra subir só até certo ponto.",
  text: "Aparelho primitivo de furar. Uma vez posto em movimento, é mantido à mão, apertando e soltando alternadamente a barra transversal à qual as correias são presas, fazendo com que as correias se enrolem no fuso alternadamente em sentidos opostos, enquanto o disco pesado ou volante dá um impulso constante ao fuso da broca no seu movimento de rotação."
});
