M507.tr(337, {
  title: "Movimento paralelo com haste curta",
  lede: "A ponta de um balancim anda numa curva, mas a haste do pistão precisa subir e descer em linha reta. Uma haste curta pendurada e uma haste de raio lateral puxam a curva até deixá-la quase reta. A haste do pistão pende perto do meio da haste curta.",
  alt: "Um balancim comprido e afunilado, preso a um pivô à direita, com a ponta esquerda balançando para cima e para baixo. Uma haste curta amarela pende da ponta do balancim. A ponta de baixo dela é segurada por uma haste laranja comprida presa a uma coluna à esquerda. Uma haste vermelha de pistão pende do meio da haste curta para dentro de um cilindro transparente, e uma linha escura mostra o caminho do topo dela.",
  parts: {
    beam: { name: "Balancim", note: "Balança para cima e para baixo em torno do pivô à direita. A ponta dele anda numa curva que se dobra para a direita." },
    link: { name: "Haste curta", note: "Pende da ponta do balancim. Ela se inclina um pouco de um lado para o outro quando o balancim balança." },
    radius: { name: "Haste de raio", note: "Balança em torno de um pino fixo à esquerda. Ela segura a ponta de baixo da haste curta, e a ponta dela anda numa curva que se dobra para a esquerda." },
    piston: { name: "Haste do pistão", note: "Pende do meio da haste curta e desce para dentro do cilindro. Observe o topo dela: a linha escura é o caminho." }
  },
  controls: { amp: { label: "Balanço do balancim", presets: { 8: "Pequeno", 14: "Normal", 20: "Grande" } } },
  readouts: { off: "Desvio da reta", y: "Pistão" },
  closed: "Cilindro",
  how: [
    "A ponta do balancim anda numa curva. No ponto mais alto e no mais baixo do balanço, ela vai para a direita. A haste de raio também anda numa curva. Nas pontas do balanço, ela vai para a esquerda.",
    "A haste curta liga as duas pontas. O topo dela é puxado para a direita e a parte de baixo é puxada para a esquerda, quase na mesma medida. Então um ponto perto do meio dela quase não anda para o lado. É ali que a haste do pistão pende, e ela sobe e desce numa linha quase reta.",
    "A linha é só quase reta. Olhe a leitura Desvio da reta. Experimente Pequeno, depois Grande, e veja o caminho escuro se abrir num oito fino. Escolha Fechado para ver o cilindro como ele é visto por fora."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown mostra só a ponta do balancim e as hastes. O cilindro, o pistão, as colunas e os mancais, o chão e todos os tamanhos foram inventados. O balancim balança de um lado para o outro como se uma manivela na ponta distante o movesse; ela foi deixada de fora. A haste do pistão é presa um pouco acima do meio da haste curta, no ponto que dá a linha mais reta para esses comprimentos de hastes.",
  text: "Movimento paralelo em que a haste de raio é ligada à ponta de baixo de uma haste curta que vibra, cuja ponta de cima é ligada ao balancim, e ao centro da qual a haste do pistão é ligada."
});
