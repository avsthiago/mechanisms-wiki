M507.tr(340, {
  title: "Movimento paralelo com coluna oscilante",
  lede: "Este balancim não tem pivô fixo. Ele se apoia no alto de uma coluna que balança de um lado para o outro num pino na base. Uma barra de raio curta segura o balancim, e a ponta do balancim sobe e desce quase em linha reta, então a haste do pistão pode pender reta dela.",
  alt: "Um balancim comprido e afunilado se apoia no topo de uma coluna amarela alta que balança num pino no chão. Uma barra de raio laranja curta liga o balancim a um suporte numa parede à direita. Uma haste vermelha de pistão pende da ponta direita do balancim para dentro de um cilindro transparente, e uma haste violeta pende da ponta esquerda. Uma linha escura mostra o caminho do topo da haste do pistão.",
  parts: {
    beam: { name: "Balancim", note: "Apoia-se no topo da coluna. Ele se inclina para cima e para baixo, e a coluna deixa o meio dele deslizar um pouco para o lado." },
    pillar: { name: "Coluna oscilante", note: "Fica sobre um pino no chão e balança de um lado para o outro. O topo dela leva o balancim." },
    radius: { name: "Barra de raio", note: "Balança em torno de um pino fixo no suporte da parede. Ela segura o balancim entre o meio e a ponta do pistão." },
    piston: { name: "Haste do pistão", note: "Pende da ponta direita do balancim para dentro do cilindro. Observe o pino vermelho no topo dela: a linha escura é o caminho." },
    crankrod: { name: "Haste da manivela", note: "Pende da ponta esquerda do balancim. Numa máquina de verdade, ela desce até a manivela." }
  },
  controls: { amp: { label: "Balanço do balancim", presets: { 14: "Pequeno", 28: "Como no desenho", 32: "Grande" } } },
  readouts: { off: "Desvio da reta", y: "Pistão" },
  closed: "Cilindro",
  how: [
    "O balancim não tem pivô fixo. O meio dele se apoia numa coluna que pode balançar num pino no chão. Quando o balancim se inclina, a barra de raio o puxa, e a coluna se inclina um pouco para deixar o meio do balancim andar para o lado.",
    "Se o balancim tivesse um pivô fixo, a ponta dele andaria numa curva e puxaria a haste do pistão para o lado. Aqui, quando a ponta sobe ou desce, a barra de raio e a coluna deslocam o balancim inteiro para o lado na medida certa. Então a ponta do pistão sobe e desce quase reta, mesmo quando o balancim se inclina bastante.",
    "Observe o topo da coluna andar para o lado quando o balancim se inclina. Depois olhe a leitura Desvio da reta. Experimente Pequeno, depois Grande, e veja como ela muda pouco. Escolha Fechado para ver o cilindro como ele é visto por fora."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. O cilindro, a parede, os mancais, o chão e todos os tamanhos foram inventados. O balancim balança de um lado para o outro como se a manivela o movesse; ela foi deixada de fora, então a haste da ponta esquerda só fica pendurada. A barra de raio é presa um pouco mais perto da coluna do que no desenho, o que deixa a linha mais reta.",
  text: "Outro movimento paralelo. Balancim, D, C, com suporte de coluna oscilante, B, F, que vibra a partir do centro, F. A haste do pistão é ligada em C. A haste de raio, E, A, produz o movimento paralelo."
});
