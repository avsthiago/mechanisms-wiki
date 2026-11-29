M507.tr(416, {
  title: "Mola passando o ponto morto",
  lede: "Um pedal, chamado pedal de pé, gira uma roda por meio de uma manivela e uma biela. Duas vezes por volta, a biela aponta direto para o eixo, e um empurrão ali não faz nada. Uma mola puxa a manivela para longe desses pontos mortos, e assim o pedal sempre dá partida.",
  alt: "Uma roda pesada com uma manivela na face. Uma biela comprida pende do pino da manivela até um pedal que gira perto do chão. Um cordão vai do pino da manivela até um tambor de mola num suporte à esquerda.",
  parts: {
    treadle: { name: "Pedal", note: "O pedal de pé. Ele balança num pino perto do chão. O pé aperta para baixo a ponta comprida da esquerda." },
    wheel: { name: "Roda e manivela", note: "Uma roda pesada com uma manivela na face. Observe o pino vermelho da manivela dar voltas." },
    rod: { name: "Biela", note: "Liga o pino da manivela à ponta curta do pedal. Ela só pode empurrar ou puxar ao longo do seu comprimento." },
    spring: { name: "Mola e cordão", note: "Uma mola em espiral enrola um tambor no suporte fixo. Um cordão do tambor sempre puxa o pino da manivela para o suporte." }
  },
  controls: { k: { label: "Força da mola", presets: { "1": "Fraca", "5": "Como no desenho", "10": "Forte" } } },
  readouts: { foot: "Pé", rpm: "Roda", dc: "Distância do ponto morto" },
  how: [
    "O pé aperta o pedal por algumas voltas, depois descansa. Observe onde a manivela para a cada vez. O pé só pode empurrar para baixo, então move a roda durante metade de cada volta. A roda pesada leva o pedal pela outra metade.",
    "Quando o pino da manivela está bem acima ou bem abaixo do eixo, a biela empurra direto contra o eixo. Esse empurrão não consegue girá-lo. Esses são os pontos mortos. Sem ajuda, o peso do pedal deixa a manivela parar num deles, e então o pé fica preso. O cordão puxa o pino para a esquerda, então a manivela para longe dos pontos mortos.",
    "Quando a manivela para de lado, um empurrão no pedal a põe em movimento na hora. Experimente uma mola fraca e veja a manivela parar perto de um ponto morto, ou do lado errado, onde o pé não consegue dar partida. Depois experimente a mola como no desenho."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown mostra a mola como um círculo em volta de um suporte, com uma linha até o pino da manivela; aqui é uma mola em espiral que enrola um tambor, e a linha é um cordão. A armação, o piso, o peso das peças, o atrito nos mancais e o empurrão do pé foram inventados. O pé não é mostrado; ele só aperta enquanto o pedal pode descer.",
  values: { "Pushing": "Empurrando", "Resting": "Descansando" },
  text: "Dispositivo para ajudar a manivela de um movimento de pedal a passar pelos pontos mortos. A mola helicoidal, A, tende a mover a manivela, B, numa direção em ângulo reto com os pontos mortos."
});
