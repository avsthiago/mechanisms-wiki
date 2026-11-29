M507.tr(333, {
  title: "Movimento paralelo especial",
  lede: "Um balancim se apoia em dois suportes oscilantes, em vez de num pino fixo. Quando ele balança, a ponta mais distante desliza numa linha quase reta. Essa ponta pode mover uma haste de pistão sem nenhuma outra guia.",
  alt: "Um balancim comprido e inclinado. Um elo preso a um pino fixo à esquerda segura o meio dele, e uma coluna oscilante curta à direita segura a ponta de baixo. Uma haste de pistão pende da ponta de cima do balancim para dentro de um cilindro transparente e inclinado. Embaixo, uma haste pende do meio do balancim até uma alavanca que balança no mesmo pino da coluna.",
  parts: {
    beam: { name: "Balancim", note: "Ele não tem pino fixo próprio. Fica pendurado entre o elo de raio e a coluna oscilante, então as duas pontas se mexem." },
    radius: { name: "Elo de raio", note: "Balança num pino fixo à esquerda e leva o meio do balancim por uma curva." },
    post: { name: "Coluna oscilante", note: "Uma coluna curta num pino fixo. O topo dela segura a ponta de baixo do balancim e o deixa deslizar quase em linha reta para o lado." },
    drive: { name: "Alavanca e haste de baixo", note: "Uma haste vai do meio do balancim até uma alavanca no pino da coluna. Elas acompanham o balancim e poderiam passar o balanço dele para uma bomba ou uma manivela." },
    rod: { name: "Haste do pistão", note: "Pende da ponta de cima do balancim. Observe que o rastro vermelho dela fica reto." }
  },
  controls: { swing: { label: "Balanço do elo", presets: { 6: "Curto", 15: "Normal", 18: "Longo" } } },
  readouts: { beam: "Balancim", off: "Desvio da reta", worst: "Pior" },
  closed: "Cilindro",
  how: [
    "Observe a ponta de cima do balancim. O rastro vermelho dela é uma linha reta e inclinada, embora nenhuma guia a segure. A ponta de baixo do balancim desliza quase em linha reta para o lado, em cima da coluna oscilante.",
    "O meio do balancim fica quase tão longe do pino fixo quanto de cada ponta do balancim. Então as duas pontas e o pino fixo ficam perto de um mesmo círculo em volta do meio. Quando uma ponta desliza ao longo de uma linha que passa por esse círculo, a outra ponta tem de andar pela linha em ângulo reto com ela, passando pelo pino fixo. O topo da coluna anda numa curva, não numa reta, então o caminho só é quase reto.",
    "A leitura Desvio da reta mostra quanto a haste se afasta da reta, em milímetros. Experimente um balanço curto, depois um longo, e compare o pior erro. Escolha Fechado para ver o cilindro como ele é visto por fora."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown diz apenas que ele é usado em casos particulares e não diz o que o move nem o que fazem a haste e a alavanca de baixo. Aqui o elo de raio balança de modo regular, e a haste e a alavanca de baixo só o acompanham. O pequeno botão no meio dessa haste foi desenhado como um colar. O pino da coluna oscilante foi movido um pouco e a ponta de cima do balancim foi alongada um pouco, para a linha ficar o mais reta possível. O cilindro, o chão e os mancais dos pinos fixos foram acrescentados. O desenho mostra o balancim no ponto mais alto do balanço.",
  text: "Um movimento paralelo usado apenas em casos particulares."
});
