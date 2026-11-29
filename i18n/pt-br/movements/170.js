M507.tr(170, {
  title: "Regulador de braços cruzados",
  lede: "Duas bolas pesadas se afastam quando o fuso gira mais rápido. Os braços delas se cruzam no alto e puxam uma haste para baixo. A haste fecha a válvula de vapor, e assim a máquina não dispara.",
  alt: "Um fuso em pé com duas bolas redondas em braços que se cruzam num pivô no fuso. Os braços sobem além do pivô. Dois elos curtos ligam as pontas de cima deles a uma haste acima. Embaixo, um par de engrenagens cônicas gira o fuso a partir de um eixo deitado.",
  parts: {
    drive: { name: "Fuso e engrenagens", note: "A máquina gira o eixo deitado. Um par de engrenagens cônicas gira o fuso em pé. Os braços são articulados nele." },
    arms: { name: "Braços cruzados", note: "Cada braço tem uma bola numa ponta. Os braços se cruzam na articulação. A ponta comprida de cada braço sobe acima dela." },
    balls: { name: "Bolas", note: "Bolas pesadas. Elas voam para fora quando a velocidade aumenta. Observe quanto elas se afastam." },
    links: { name: "Elos", note: "Duas barras curtas. Elas ligam as pontas de cima dos braços à haste." },
    rod: { name: "Haste da válvula", note: "Ela não gira. Ela desliza para cima e para baixo. A faixa vermelha mostra quanto ela se moveu. Ela vai até a válvula de vapor." }
  },
  controls: { spring: { label: "Mola na haste da válvula", options: { none: "Nenhuma", light: "Leve", strong: "Forte" } } },
  speed: { label: "Velocidade da máquina", unit: " rpm" },
  readouts: { ang: "Bolas afastadas", rod: "Haste abaixo" },
  how: [
    "A máquina gira o fuso por duas engrenagens cônicas. As duas bolas giram junto. Bolas que giram querem voar para fora, e elas se afastam do fuso.",
    "Os braços se cruzam na articulação. Então, quando as bolas se afastam, as outras pontas dos braços se aproximam. Dois elos curtos ligam essas pontas à haste. A haste é puxada para baixo, e a válvula de vapor fecha um pouco. Quando a máquina desacelera, as bolas descem, a haste sobe e a válvula abre.",
    "Aumente o controle de velocidade e observe as bolas e a haste. Abaixo de certa velocidade, as bolas só ficam penduradas. Depois experimente uma mola mais forte na haste. As bolas precisam de mais velocidade para movê-la."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. A armação, os mancais, o tamanho das engrenagens, o peso das bolas, a mola da haste e a ponta de cima da haste foram inventados. Batentes impedem que as bolas se toquem e que subam demais. A barra curva do desenho é feita como duas metades que deslizam uma pela outra. A válvula não é mostrada. O giro aparece quatro vezes mais devagar que a velocidade mostrada, para o olho conseguir acompanhar. As bolas se abrem como abririam na velocidade real.",
  values: {},
  text: "Outra forma de regulador para máquina a vapor. Em vez de os braços serem ligados a uma corrediça que trabalha num fuso, eles se cruzam e são prolongados para cima, além do alto do fuso, e ligados à haste da válvula por dois elos curtos."
});
