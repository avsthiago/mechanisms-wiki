M507.tr(105, {
  title: "Prensa de parafuso",
  lede: "Um parafuso grande gira numa porca fixa e desce enquanto gira. Ele leva um bloco pesado, chamado cabeçote, para baixo sobre um disco de metal e o esmaga. Prensas assim estampam moedas e medalhas.",
  alt: "Uma armação forte em forma de letra C fica sobre uma base. Um parafuso grosso desce por um anel no braço de cima. Uma barra comprida com uma bola em cada ponta está presa atravessada no alto do parafuso, e um bloco redondo pende do pé dele acima de um disco chato.",
  parts: {
    bar: { name: "Barra e bolas", note: "A barra é o cabo. As bolas pesadas nas pontas a mantêm girando depois que ela começa, então ela empurra com força." },
    screw: { name: "Parafuso", note: "Um parafuso grosso com rosca em espiral. Ele passa por uma porca fixa na armação, então a cada volta desce um passo da rosca." },
    ram: { name: "Cabeçote", note: "Um bloco redondo pesado no pé do parafuso. Observe-o descer em linha reta e esmagar o disco." },
    die: { name: "Base e disco", note: "O bloco chato que não se mexe e o disco de metal deitado nele. O cabeçote aperta o disco contra a base." }
  },
  controls: { pitch: { label: "Rosca", options: { f: "Fina", c: "Grossa" } } },
  readouts: { t: "Parafuso", h: "Altura do cabeçote" },
  values: { " turns": " voltas" },
  how: [
    "Empurre a barra para girar. O parafuso gira com ela. A rosca corre numa porca fixa na armação, então o parafuso não pode só girar parado. Ele precisa descer pela porca, um passo da rosca a cada volta.",
    "O cabeçote está no pé do parafuso, então desce direto sem girar. Ele para sobre o disco e o esmaga. Depois a barra é girada de volta e o parafuso levanta o cabeçote de novo. A barra é longa, então um pequeno empurrão nas bolas dá um empurrão muito grande no disco.",
    "O cabeçote sempre desce a mesma distância. Experimente Fina, depois Grossa. Conte as voltas de que o parafuso precisa a cada vez e olhe como a rosca é espaçada."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. A armação, a base, a mesa e o disco, as medidas e o espaçamento da rosca foram inventados. Brown desenha a barra balançando de um lado para o outro; aqui ela gira e volta para as voltas poderem ser contadas. A rosca grossa tem dois fios lado a lado. Foi acrescentada uma guia na armação para o cabeçote ficar em pé.",
  text: "Prensa de estampar de parafuso. Movimento retilíneo a partir de movimento circular."
});
