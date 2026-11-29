M507.tr(59, {
  title: "Duas velocidades por engrenagens",
  lede: "Uma correia vinda de um tambor pode girar um eixo devagar, depressa, ou não girar nada. Você só desliza a correia de lado para outra polia. O tambor de cima continua girando na mesma velocidade o tempo todo.",
  alt: "Um tambor, em cima, move uma correia que desce até três polias estreitas lado a lado. A polia do meio está presa a um eixo com uma engrenagem pequena na ponta esquerda. A polia da direita está presa a um tubo com uma engrenagem grande na ponta direita. Essas engrenagens engrenam com uma engrenagem grande e uma pequena num eixo mais baixo. Um garfo segura a correia.",
  parts: {
    drive: { name: "Tambor", note: "Um tambor no eixo de cima, girado por um motor. Ele é largo o bastante para a correia ficar em qualquer posição." },
    slow: { name: "Eixo principal", note: "Leva a polia do meio e uma engrenagem pequena na ponta esquerda. A engrenagem pequena gira devagar a engrenagem grande de baixo." },
    fast: { name: "Tubo", note: "Um tubo que gira no eixo principal, chamado de eixo oco. Leva a polia da direita e uma engrenagem grande na ponta direita." },
    out: { name: "Eixo de baixo", note: "Leva uma engrenagem grande à esquerda e uma pequena à direita. A velocidade dele depende da polia em que a correia está." },
    belt: { name: "Correia, garfo e polia louca", note: "O garfo desliza a correia de polia em polia. A polia louca não está presa ao eixo dela. Com a correia nela, gira sozinha." }
  },
  controls: { band: { label: "Correia em", options: { loose: "Louca", slow: "Lenta", fast: "Rápida" } } },
  readouts: { d: "Tambor", l: "Eixo de baixo" },
  how: [
    "A correia vai do tambor até uma de três polias. Só a polia que está sob a correia é puxada. O garfo desliza a correia de uma polia para a seguinte enquanto o tambor continua girando.",
    "A polia do meio está presa ao eixo principal, que tem uma engrenagem pequena na ponta esquerda. A polia da direita está presa a um tubo em volta do eixo principal, com uma engrenagem grande na ponta direita. Uma engrenagem pequena gira devagar uma engrenagem grande de baixo. Uma engrenagem grande gira depressa uma engrenagem pequena de baixo.",
    "Os dois pares de engrenagens estão sempre engrenados. Então, quando um par move o eixo de baixo, o eixo de baixo também gira a outra engrenagem de cima. Experimente Lenta, depois Rápida, e observe o eixo de baixo. Um sinal de menos quer dizer que ele gira para o lado oposto ao do tambor."
  ],
  note: "Este modelo foi refeito a partir do desenho e da descrição de Brown. Os tamanhos, o número de dentes, os mancais e a armação são inventados. Brown desenha a correia na polia louca; aqui ela começa na polia lenta, para o modelo abrir já em movimento. Brown não mostra como a correia é movida, então o garfo deslizante foi acrescentado. Ele não diz em que a polia louca gira; aqui ela gira livre no eixo principal.",
  values: {},
  text: "Para transmitir duas velocidades por engrenagens. A correia é mostrada na polia louca, a da esquerda entre as três de baixo. A polia do meio é fixada no mesmo eixo do pinhão pequeno, e a polia da direita num eixo oco, em cuja ponta é fixada a engrenagem grande de dentes retos. Quando a correia está na polia do meio, um movimento lento é transmitido ao eixo de baixo; mas quando está na polia da direita, é dada uma velocidade rápida, proporcional ao diâmetro das engrenagens"
});
