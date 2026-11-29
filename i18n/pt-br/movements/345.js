M507.tr(345, {
  title: "Máquina pendular",
  lede: "O vapor empurra um pistão para lá e para cá dentro de um cilindro, e uma manivela transforma esse empurrão em giro. Aqui o cilindro pende de pinos na ponta de cima e balança como um pêndulo. A manivela fica embaixo dele, e a haste do pistão se liga direto a ela.",
  alt: "Um cilindro de vapor, aberto para mostrar o pistão, pendurado por pinos na ponta de cima. Uma haste desce do pistão até o pino de uma manivela embaixo, e o cilindro balança quando a manivela gira.",
  parts: {
    cyl: { name: "Cilindro", note: "Aberto na frente para você ver dentro. Pende de pinos na ponta de cima e balança de um lado para o outro." },
    piston: { name: "Pistão e haste do pistão", note: "O pistão desliza dentro do cilindro. A haste dele desce reta até a manivela." },
    crank: { name: "Manivela", note: "Um braço preso a um eixo que gira. Ela transforma o empurrão de vai e vem do pistão em giro." },
    pin: { name: "Pino da manivela", note: "Onde a haste se liga à manivela. Observe como ele anda em círculo." }
  },
  controls: { arm: { label: "Braço da manivela", presets: { 18: "Curto", 28: "Médio", 38: "Longo" } } },
  readouts: { sw: "Balanço", tr: "Curso do pistão" },
  closed: "Cilindro",
  how: [
    "Observe o cilindro. Ele pende da ponta de cima e balança um pouco para um lado, depois para o outro, uma vez a cada volta da manivela. Ele se move como o peso de um pêndulo de relógio.",
    "A haste faz parte do pistão e está ligada ao pino da manivela. O pino anda em círculo, então a haste sempre aponta para ele. O cilindro tem de balançar para acompanhar. Como ele balança junto com a haste, nada empurra o pistão para o lado, e não é preciso guia.",
    "Experimente um braço de manivela curto, depois um longo. O braço longo faz o pistão andar mais, e o cilindro balança mais. Escolha Fechado para ver o cilindro como ele é visto por fora."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. A metade da frente do cilindro foi cortada para o pistão aparecer. As duas vigas fixas, os pinos, o eixo e todos os tamanhos foram inventados. Canos de vapor e válvulas foram deixados de fora.",
  text: "Máquina oscilante invertida ou pendular. O cilindro tem munhões na ponta de cima e balança como um pêndulo. O eixo da manivela fica embaixo, e a haste do pistão é ligada diretamente à manivela."
});
