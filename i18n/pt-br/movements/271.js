M507.tr(271, {
  title: "Alavanca com duas linguetas em barra de catraca",
  lede: "Uma alavanca balança de um lado para o outro. Duas pequenas travas, chamadas linguetas, ficam penduradas nela e prendem os dentes de uma barra comprida. Uma lingueta puxa a barra na subida e a outra puxa na descida. Assim a barra anda quase sem parar.",
  alt: "Uma barra comprida e chata com dentes finos, como de serra, apoiada numa mesa baixa. À direita, um suporte alto leva uma alavanca com um cabo comprido inclinado para cima, à direita. Duas travas compridas pendem da alavanca e ficam ao longo da barra, com as pontas sobre os dentes. Na ponta esquerda, uma tira vai da barra até um carretel pequeno.",
  parts: {
    lever: { name: "Braço oscilante", note: "Balança em torno de um pino no suporte. Uma mão no cabo comprido o move. As duas linguetas pendem dele, uma acima do pino e outra abaixo." },
    pawls: { name: "Duas linguetas", note: "Duas travas compridas. Observe: enquanto uma puxa um dente, a outra desliza de volta sobre os dentes, e depois elas trocam." },
    bar: { name: "Barra de catraca", note: "Uma barra com dentes de serra. Cada dente tem uma rampa longa e uma face curta e íngreme. As marcas vermelhas mostram quanto ela andou." },
    reel: { name: "Tira e carretel", note: "Uma tira está presa na ponta da barra e vai até um carretel pequeno. O carretel gira quando a tira é puxada." }
  },
  controls: { swing: { label: "Balanço da alavanca", options: { "0.22": "Pequeno", "0.34": "Médio", "0.46": "Grande" } } },
  readouts: { bar: "Barra", lever: "Alavanca", who: "Puxando" },
  speed: { label: "Velocidade do balanço", unit: " rpm" },
  how: [
    "Observe a alavanca balançar em torno do pino. Uma lingueta pende de um ponto acima do pino e a outra de um ponto abaixo. Quando a alavanca gira, os dois pontos andam em sentidos opostos: um vai para a esquerda enquanto o outro vai para a direita.",
    "A lingueta que é empurrada para a direita prende um dente pela face íngreme e arrasta a barra junto. No mesmo instante, a outra lingueta é levada para a esquerda. Ela sobe pela rampa longa de um dente e cai no vão seguinte. Quando a alavanca volta, as duas trocam de tarefa. Assim a barra é puxada nos dois movimentos e só para por um instante, enquanto as linguetas trocam.",
    "Experimente os três balanços. Com um balanço pequeno, cada lingueta puxa a barra só cerca de um dente. Com um balanço grande, ela puxa vários dentes, e a barra anda mais rápido."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown mostra uma barra numa mesa, um suporte com uma alavanca, duas linguetas compridas e um carretel. A mesa, o suporte, a base, as presilhas, a posição dos pinos, o tamanho dos dentes e os balanços da alavanca foram inventados. A barra é mostrada como uma tira sem fim: só os dentes e as marcas vermelhas deslizam, então ela nunca acaba. O desenho de Brown não diz para que lado a barra anda. Aqui ela anda para a direita, puxando a tira para fora do carretel.",
  values: { " teeth": " dentes", "None": "Nenhuma", "Both": "As duas", "Upper pawl": "Lingueta de cima", "Lower pawl": "Lingueta de baixo" },
  text: "Ao se fazer vibrar a alavanca à qual as duas linguetas estão presas, dá-se à barra de catraca um movimento retilíneo quase contínuo."
});
