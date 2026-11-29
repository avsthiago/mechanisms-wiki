M507.tr(344, {
  title: "Máquina oscilante",
  lede: "O vapor empurra um pistão para lá e para cá dentro de um cilindro, e uma manivela transforma esse empurrão em giro. Aqui o cilindro é segurado pelo meio em dois pinos, então pode balançar. A haste do pistão pode assim ser ligada direto à manivela, sem guia deslizante.",
  alt: "Um cilindro de vapor, aberto para mostrar o pistão, preso por pinos no meio. Uma haste sobe do pistão até o pino de uma manivela no alto, e o cilindro balança quando a manivela gira.",
  parts: {
    cyl: { name: "Cilindro", note: "Aberto na frente para você ver dentro. Apoia-se em dois pinos no meio e balança de um lado para o outro." },
    piston: { name: "Pistão e haste do pistão", note: "O pistão desliza dentro do cilindro. A haste dele sobe reta até a manivela." },
    crank: { name: "Manivela", note: "Um braço preso a um eixo que gira. Ela transforma o empurrão de vai e vem do pistão em giro." },
    pin: { name: "Pino da manivela", note: "Onde a haste se liga à manivela. Observe como ele anda em círculo." }
  },
  controls: { arm: { label: "Braço da manivela", presets: { 20: "Curto", 30: "Médio", 42: "Longo" } } },
  readouts: { sw: "Balanço", tr: "Curso do pistão" },
  closed: "Cilindro",
  how: [
    "Observe o cilindro. Ele não fica parado. Balança um pouco para um lado, depois para o outro, uma vez a cada volta da manivela. Os pinos no meio dele são o pivô.",
    "A haste faz parte do pistão e está ligada ao pino da manivela. O pino anda em círculo, então a haste sempre aponta para ele. O cilindro tem de girar para acompanhar. Como ele gira junto com a haste, nada empurra o pistão para o lado, e não é preciso guia.",
    "Experimente um braço de manivela curto, depois um longo. O braço longo faz o pistão andar mais, e o cilindro balança mais. Escolha Fechado para ver o cilindro como ele é visto por fora."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. A metade da frente do cilindro foi cortada para o pistão aparecer. As duas vigas fixas, os pinos, o eixo e todos os tamanhos foram inventados. Canos de vapor e válvulas foram deixados de fora.",
  text: "Máquina oscilante. O cilindro tem munhões no meio do comprimento, trabalhando em mancais fixos, e a haste do pistão é ligada diretamente à manivela, sem uso de guias."
});
