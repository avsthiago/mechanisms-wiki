M507.tr(77, {
  title: "Alavanca com duas linguetas",
  lede: "Uma alavanca balança para a frente e para trás ao lado de uma roda com um anel de pinos. Duas hastes pendem da alavanca e empurram os pinos para girar a roda. Uma empurra a cada balanço, então a roda gira para o mesmo lado quase o tempo todo.",
  alt: "Uma roda com quatro raios e um anel de pinos curtos perto da borda. À direita dela fica uma alavanca em pé que gira num pino perto do meio. Duas hastes vão da alavanca até a roda, uma de cima do pino e outra de baixo, e cada uma termina numa ponta em gancho entre os pinos.",
  parts: {
    lever: { name: "Alavanca", note: "Balança para lá e para cá num pino. Uma haste é ligada acima do pino e a outra abaixo, então as pontas delas se movem em sentidos opostos." },
    wheel: { name: "Roda com pinos", note: "Gira no próprio eixo. Um anel de pinos curtos sai da face dela. Observe o raio vermelho para ver que ela só vai para um lado." },
    pawl: { name: "Linguetas", note: "Duas hastes com ponta em gancho, chamadas linguetas. Cada ponta empurra um pino num balanço e desliza de volta sobre os pinos no seguinte. A que está empurrando fica vermelha." }
  },
  controls: { swing: { label: "Balanço da alavanca", presets: { "15": "Mínimo", "40": "Médio", "60": "Largo" } } },
  speed: { label: "Velocidade do balanço", unit: " por min" },
  readouts: { lev: "Alavanca", turns: "Roda" },
  how: [
    "A alavanca balança para lá e para cá no pino dela. A haste de cima é ligada acima do pino e a de baixo, abaixo. Então, quando uma haste vai para a esquerda, a outra vai para a direita.",
    "Cada haste termina numa ponta em gancho que descansa entre os pinos. Uma mola leve a mantém para baixo. Quando uma haste vai para a esquerda, a frente reta da ponta empurra um pino e gira a roda. Quando vai para a direita, as costas inclinadas da ponta sobem pelos pinos de trás e caem no vão seguinte. Enquanto uma haste desliza de volta, a outra empurra. Assim, a roda gira nos dois balanços, com só uma pequena pausa cada vez que a alavanca muda de sentido.",
    "A haste que está empurrando fica vermelha. Experimente Mínimo. As pontas já não deslizam além de um pino, então a roda quase não se mexe. Depois experimente Largo e veja a roda andar quase sem parar."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown não mostra como as hastes pegam a roda. Aqui, os círculos do desenho dele são pinos curtos, e cada haste termina numa ponta em gancho que cai entre eles. O anel alto onde as pontas descansam, as molas, a placa e a base, o número de pinos e todos os tamanhos foram inventados.",
  values: { " turns": " voltas" },
  text: "A vibração da alavanca C sobre o centro ou fulcro A produz um movimento rotativo da roda B por meio das duas linguetas, que agem alternadamente. Este é quase um movimento contínuo."
});
