M507.tr(242, {
  title: "Freio de cinta",
  lede: "Uma cinta dá a volta numa roda, e uma alavanca a aperta. Quanto mais forte você puxa a alavanca, mais a cinta agarra e mais devagar a roda gira. Guindastes usam isso para segurar uma carga pesada que está descendo.",
  alt: "Uma roda grande num eixo curto, com uma cinta plana enrolada na borda. As duas pontas da cinta estão presas por pinos a uma alavanca que sai para a direita. Uma faixa vermelha marca a roda.",
  parts: {
    wheel: { name: "Roda do freio", note: "A roda que precisa ser freada. Observe a faixa vermelha para ver a rapidez com que ela gira." },
    strap: { name: "Cinta", note: "Uma tira plana em volta da roda. Quando fica bem esticada, ela roça na borda e faz a roda andar mais devagar." },
    lever: { name: "Alavanca", note: "Gira num pino fixo. As duas pontas da cinta estão presas nela, perto desse pino." }
  },
  controls: { pull: { label: "Puxão na alavanca", presets: { 0: "Soltar", 30: "Leve", 75: "Forte" } } },
  speed: { label: "Velocidade da roda com a cinta solta", unit: "rpm" },
  readouts: { w: "Roda", t: "Força na cinta" },
  how: [
    "A roda gira e a cinta fica em volta dela. A cinta tem duas pontas. As duas estão presas à alavanca, uma de cada lado do pino da alavanca. Quando você puxa a ponta da alavanca para baixo, a alavanca gira em torno do pino.",
    "Ao girar, a alavanca move os dois pinos de modo que a cinta fica curta demais para a volta que precisa dar. Ela aperta a roda. O roçar entre a cinta e a borda segura a roda. Um puxão mais forte dá um aperto mais forte.",
    "Experimente Soltar, depois Leve, depois Forte. Com um puxão leve, a roda só desacelera. Com um puxão forte, ela para. Solte de novo e ela acelera."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown mostra só a roda, a cinta e a alavanca. O suporte, o pino em que a alavanca gira, o eixo e os tamanhos foram inventados. Algo precisa empurrar a roda, então o modelo dá a ela um empurrão constante, como faria uma carga descendo. O modo como a roda desacelera é uma estimativa simples, não uma medição.",
  values: {},
  text: "Um freio usado em guindastes e máquinas de levantar peso. Puxando para baixo a ponta da alavanca, as pontas da cinta do freio são aproximadas uma da outra, e a cinta se aperta contra a roda do freio."
});
