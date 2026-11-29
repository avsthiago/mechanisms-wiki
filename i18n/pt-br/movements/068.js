M507.tr(68, {
  title: "Dente único e roda entalhada",
  lede: "Uma roda com um dente só gira uma roda entalhada um entalhe de cada vez. Entre os empurrões, a borda redonda da primeira roda mantém a roda entalhada parada. Por isso não é preciso nenhuma trava a mais para pará-la.",
  alt: "Dois discos de tamanho parecido, lado a lado, em eixos curtos numa placa em pé. O disco da esquerda tem um pequeno dente vermelho na borda. O disco da direita tem pequenos entalhes em volta da borda, com um côncavo raso entre cada par. Uma manivela gira o disco da esquerda.",
  parts: {
    drive: { name: "Engrenagem motora", note: "Um disco redondo com um pequeno dente na borda, girado pela manivela. Observe o dente vermelho entrar num entalhe uma vez a cada volta." },
    driven: { name: "Engrenagem movida", note: "Tem pequenos entalhes em volta da borda, com um côncavo raso entre cada par. A faixa escura mostra quanto ela girou." },
    crank: { name: "Manivela", note: "O cabo que gira a engrenagem motora. Numa máquina de verdade, uma máquina a vapor faria isso." }
  },
  readouts: { in: "Engrenagem motora", out: "Engrenagem movida" },
  how: [
    "Gire a manivela e a roda da esquerda gira sem parar. Uma vez a cada volta, o dente dela entra num entalhe da roda da direita. Ele empurra essa roda por um entalhe e depois sai de novo.",
    "No resto do tempo, a roda da direita não consegue se mexer. Um dos côncavos dela se encaixa bem justo na borda da roda da esquerda, que continua girando dentro dele. Ao lado do dente, a borda é um pouco rebaixada. Isso deixa as quinas da roda entalhada passarem enquanto ela se move.",
    "Observe as duas leituras. Cada volta da manivela move a roda exatamente um entalhe. Diminua bem a velocidade para ver o dente entrar e sair."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. A manivela, a placa que segura os eixos e os tamanhos foram inventados. Os rebaixos ao lado do dente e a curva dos côncavos foram calculados para o dente mover a roda exatamente um entalhe e nada roçar. Como numa roda de verdade, o dente dá uma pequena batida na roda quando entra.",
  values: { " turns": " voltas", " notch": " entalhe", " notches": " entalhes" },
  text: "O dente único, A, da roda motora, B, age nos entalhes da roda C e gira esta última a distância de um entalhe a cada revolução de C. Neste movimento não é necessária nenhuma trava, pois a roda motora, B, serve de trava ao se encaixar nos côncavos cortados na circunferência da roda C, entre os seus entalhes."
});
