M507.tr(58, {
  title: "Três velocidades por engrenagens",
  lede: "Uma correia vinda de um tambor pode girar um eixo em três velocidades diferentes, ou não girar nada. Você só desliza a correia de lado para outra polia. O tambor de cima continua girando na mesma velocidade o tempo todo.",
  alt: "Um tambor largo, em cima, move uma correia que desce até quatro polias estreitas lado a lado. Três delas ficam em eixos encaixados um dentro do outro. Cada um desses eixos leva uma engrenagem de tamanho diferente. As três engrenagens engrenam com três engrenagens de um eixo mais baixo. Um garfo segura a correia.",
  parts: {
    drive: { name: "Tambor", note: "Um tambor largo no eixo de cima, girado por um motor. Ele é largo o bastante para a correia ficar em qualquer posição." },
    slow: { name: "Eixo principal", note: "O eixo fino no meio dos outros. A polia dele fica ao lado da polia louca, e a menor engrenagem fica na ponta de longe." },
    mid: { name: "Tubo de dentro", note: "Um tubo que gira no eixo principal. Leva a segunda polia e uma engrenagem de tamanho médio." },
    fast: { name: "Tubo de fora", note: "Um tubo mais curto que gira no tubo de dentro. Leva a polia da ponta e a maior engrenagem, ao lado das polias." },
    out: { name: "Eixo de baixo", note: "Leva três engrenagens que engrenam com as três de cima. A velocidade dele depende da polia em que a correia está." },
    belt: { name: "Correia, garfo e polia louca", note: "O garfo desliza a correia de polia em polia. A polia louca não está presa ao eixo dela. Com a correia nela, gira sozinha." }
  },
  controls: { band: { label: "Correia em", options: { loose: "Louca", slow: "Lenta", mid: "Média", fast: "Rápida" } } },
  readouts: { d: "Tambor", l: "Eixo de baixo" },
  how: [
    "A correia vai do tambor até uma de quatro polias. Só a polia que está sob a correia é puxada. O garfo desliza a correia de uma polia para a seguinte enquanto o tambor continua girando.",
    "Três das polias ficam em eixos encaixados um dentro do outro, então cada uma pode girar por conta própria. Cada um desses eixos tem uma engrenagem de tamanho diferente na outra ponta. Uma engrenagem pequena gira devagar uma engrenagem grande de baixo. Uma engrenagem grande gira depressa uma engrenagem pequena de baixo.",
    "Os três pares de engrenagens estão sempre engrenados. Então, quando um par move o eixo de baixo, o eixo de baixo também gira os outros dois eixos de cima, cada um na sua velocidade. Experimente Lenta, depois Média, depois Rápida, e observe o eixo de baixo. Um sinal de menos quer dizer que ele gira para o lado oposto ao do tambor."
  ],
  note: "Este modelo foi refeito a partir do desenho e da descrição de Brown. Os tamanhos, o número de dentes, os mancais e a armação são inventados. Brown não mostra como a correia é movida, então o garfo deslizante foi acrescentado. Ele não diz em que a polia louca gira; aqui ela gira livre na ponta do eixo principal.",
  values: {},
  text: "Para transmitir três velocidades diferentes por engrenagens. A parte de baixo da correia é mostrada numa polia louca. A polia seguinte é fixada no eixo principal, em cuja outra ponta é fixada uma pequena engrenagem de dentes retos. A polia seguinte é fixada num eixo oco que gira sobre o eixo principal, e a ela é presa uma segunda engrenagem de dentes retos, maior que a primeira. A quarta e última polia, à esquerda, é fixada noutro eixo oco que gira solto sobre o último citado, em cuja outra ponta é fixada a engrenagem de dentes retos ainda maior, mais próxima da polia. À medida que a correia é feita passar de uma polia para outra, ela transmite três velocidades diferentes ao eixo de baixo."
});
