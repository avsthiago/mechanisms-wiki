M507.tr(48, {
  title: "Embreagem com engrenagem louca",
  lede: "Uma engrenagem gira o tempo todo, mas o eixo em que ela fica continua parado. Empurre uma embreagem deslizante contra a engrenagem e o eixo começa a girar com ela. O motor nunca precisa parar.",
  alt: "Uma engrenagem pequena, em cima, move uma engrenagem grande que está solta num eixo. A metade dentada de uma embreagem está presa à engrenagem grande. Uma segunda metade dentada desliza ao longo do eixo, movida por uma alavanca dobrada embaixo.",
  parts: {
    drive: { name: "Pinhão", note: "A engrenagem pequena de cima, que move. Ela nunca para de girar." },
    loose: { name: "Engrenagem louca", note: "Girada pelo pinhão. Ela não está presa ao eixo, então gira sozinha. Metade da embreagem, com dentes quadrados chamados de garras, está presa ao lado dela." },
    clutch: { name: "Embreagem deslizante", note: "A outra metade da embreagem. Desliza no eixo numa chaveta comprida, então sempre gira com o eixo." },
    out: { name: "Eixo", note: "O eixo que é movido. Observe a faixa escura perto da ponta direita." },
    lever: { name: "Alavanca", note: "Empurra a embreagem deslizante para dentro ou a puxa para fora. Um anel numa ranhura deixa a embreagem girar enquanto a alavanca a segura." }
  },
  controls: { clutch: { label: "Embreagem", options: { in: "Engatada", out: "Desengatada" } } },
  readouts: { in: "Eixo motor", out: "Eixo movido" },
  how: [
    "Uma engrenagem pequena, chamada de pinhão, gira a engrenagem grande o tempo todo. A engrenagem está solta no eixo, então o eixo fica parado. Metade de uma embreagem está presa ao lado da engrenagem e gira com ela.",
    "A outra metade desliza no eixo numa chaveta comprida. Ela não consegue girar no eixo, só deslizar. Empurre-a e as garras dela entram entre as garras da metade que gira. Agora a engrenagem, a embreagem e o eixo giram todos juntos. A engrenagem grande gira para o lado oposto ao do pinhão, então a velocidade dela tem um sinal de menos.",
    "Experimente Engatada e observe as garras. Elas esperam ponta com ponta até os vãos chegarem, depois caem dentro, e o eixo salta para a velocidade total de uma vez. Experimente Desengatada e o eixo vai parando devagar."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown desenhou dentes arredondados na embreagem; aqui foram usadas garras quadradas. No desenho, o pinhão parece ficar dentro da borda da engrenagem grande, então aqui ele engrena na parte de cima da frente da engrenagem, o que parece igual visto de frente. Os tamanhos, o número de dentes, o suporte e o cabo foram inventados.",
  values: {},
  text: "Caixa de embreagem. O pinhão de cima dá um movimento rotativo contínuo à engrenagem de baixo, à qual está presa metade da embreagem, e as duas giram soltas no eixo. Quando se quer dar movimento ao eixo, a outra parte da embreagem, que desliza numa chaveta fixada no eixo, é empurrada para engrenar pela alavanca."
});
