M507.tr(338, {
  title: "Movimento paralelo com a barra de raio acima",
  lede: "A ponta de um balancim anda numa curva, mas a haste do pistão precisa subir e descer em linha reta. Aqui, uma haste curta é presa à ponta do balancim, e uma barra de raio acima do balancim segura o topo dela. A ponta de baixo da haste curta então sobe e desce quase em linha reta.",
  alt: "Um balancim comprido e afunilado, preso a um pivô à esquerda, com a ponta direita inclinada para baixo. Uma haste curta amarela passa por um pino na ponta do balancim. O topo dela é segurado por uma barra de raio laranja que sobe inclinada até um pino fixo acima do balancim. Uma haste vermelha de pistão pende da ponta de baixo da haste curta para dentro de um cilindro transparente, e uma linha escura mostra o caminho do topo dela.",
  parts: {
    beam: { name: "Balancim", note: "Balança para cima e para baixo em torno do pivô à esquerda. A ponta dele anda numa curva que se dobra para a esquerda." },
    link: { name: "Haste curta", note: "Presa por um pino na ponta do balancim. O topo dela é segurado pela barra de raio, e a haste do pistão pende da parte de baixo." },
    radius: { name: "Barra de raio", note: "Balança em torno de um pino fixo acima do balancim. Ela segura o topo da haste curta, então a haste se inclina quando o balancim balança." },
    piston: { name: "Haste do pistão", note: "Pende da ponta de baixo da haste curta e desce para dentro do cilindro. Observe o topo dela: a linha escura é o caminho." }
  },
  controls: { amp: { label: "Balanço do balancim", presets: { 8: "Pequeno", 16: "Como no desenho", 20: "Grande" } } },
  readouts: { off: "Desvio da reta", y: "Pistão" },
  closed: "Cilindro",
  how: [
    "A ponta do balancim anda numa curva. No ponto mais alto e no mais baixo do balanço, ela vai para a esquerda, em direção ao pivô. A haste curta vai junto, mas a barra de raio segura o topo dela numa curva própria.",
    "A barra de raio é mais curta que o balancim, então a curva dela é mais fechada. Isso inclina a haste curta. No ponto mais alto e no mais baixo do balanço, a ponta de baixo da haste vai para a direita. Isso compensa a ponta do balancim indo para a esquerda. Assim, a ponta de baixo da haste sobe e desce quase reta, e é ali que a haste do pistão pende.",
    "A linha é só quase reta. Olhe a leitura Desvio da reta. Experimente Pequeno, depois Grande, e veja o caminho escuro se abrir num oito fino. Escolha Fechado para ver o cilindro como ele é visto por fora."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. O cilindro, o pistão, as colunas e os mancais, o chão e todos os tamanhos foram inventados. O balancim balança de um lado para o outro como se uma manivela na ponta distante o movesse; ela foi deixada de fora. A barra de raio fica atrás do balancim, para o pino fixo dela ficar livre do balancim. A ponta de baixo da haste curta foi colocada onde a linha fica mais reta para esses comprimentos.",
  text: "Outra modificação, em que a barra de raio fica acima do balancim."
});
