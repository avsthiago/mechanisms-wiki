M507.tr(62, {
  title: "Duas velocidades com diferencial variável",
  lede: "Uma correia vinda de um tambor pode girar um eixo em duas velocidades. Uma delas vem de engrenagens escondidas dentro de uma polia. Uma segunda correia gira uma dessas engrenagens, e assim pode deixar essa velocidade menor ou maior.",
  alt: "Um tambor largo e uma polia pequena num eixo de cima. O tambor move uma correia que desce até três polias num eixo mais baixo, e a polia pequena move uma segunda correia até uma quarta polia. Parte da borda da terceira polia está cortada para mostrar três engrenagens cônicas lá dentro. Um garfo segura a correia.",
  parts: {
    drive: { name: "Tambor e polia pequena", note: "Um tambor largo e uma polia pequena no eixo de cima, girados por uma máquina. O tambor move a correia. A polia pequena move a segunda correia." },
    shaft: { name: "Eixo e polia do meio", note: "A polia do meio é fixa no eixo. Uma engrenagem de dentes inclinados, chamada engrenagem cônica, também é fixa na ponta do cubo dela." },
    carrier: { name: "Polia da direita", note: "Ela gira solta no eixo. Lá dentro, uma engrenagem cônica pequena gira num pino que sai para o lado. Observe a engrenagem pequena rolar entre as duas grandes." },
    third: { name: "Terceira engrenagem e polia da ponta", note: "Uma segunda engrenagem cônica grande, que gira solta no eixo, de frente para a primeira. Ela é fixa na polia da ponta, então a segunda correia a gira." },
    belt: { name: "Correias, garfo e polia louca", note: "O garfo desliza a correia de uma polia para outra. A polia louca não é fixa no eixo. A segunda correia pode ser aberta ou cruzada." }
  },
  controls: {
    band: { label: "Correia em", options: { loose: "Louca", mid: "Meio", right: "Direita" } },
    rb: { label: "Correia da direita", options: { open: "Aberta", cross: "Cruzada" } }
  },
  closed: "Polia",
  readouts: { d: "Tambor", s: "Eixo", t: "Terceira engrenagem" },
  how: [
    "A correia vai do tambor até uma de três polias. O garfo a desliza de uma para outra enquanto o tambor continua girando. Na polia do meio, o eixo gira na mesma velocidade do tambor, porque essa polia é fixa nele.",
    "A polia da direita leva uma engrenagem cônica pequena num pino, entre duas engrenagens cônicas grandes. Uma engrenagem grande é fixa no eixo. A outra, a terceira engrenagem, é fixa na polia da ponta, que uma segunda correia gira a partir do eixo de cima. Se a terceira engrenagem ficasse parada, o eixo giraria duas vezes mais rápido que a polia da direita.",
    "Com a correia aberta, a terceira engrenagem gira no mesmo sentido do tambor, e a velocidade dela é tirada dessa velocidade dobrada. Com a correia cruzada, ela gira no sentido contrário, e a velocidade dela é somada. Ponha a correia na Direita, depois experimente Aberta e Cruzada e compare a velocidade do eixo. Escolha Fechada para ver a polia como ela é vista por fora."
  ],
  note: "Este modelo foi refeito a partir do desenho e da descrição de Brown. As linhas pontilhadas dele mostram as engrenagens escondidas dentro das polias. Aqui, parte da borda da polia da direita está cortada, abaixo da correia, para você ver as engrenagens. Os tamanhos, o número de dentes, a armação e o garfo foram inventados. Brown desenha a correia na polia louca e a segunda correia aberta.",
  text: "Para transmitir duas velocidades, uma das quais é um movimento diferente e variável. Este é muito parecido com o último, exceto que a terceira engrenagem cônica está presa a uma quarta polia, à direita das outras três, e é movida por uma correia a partir de uma polia pequena no eixo de cima. Quando a correia da esquerda está na polia que leva a engrenagem cônica do meio, e a polia da direita gira no mesmo sentido, a quantidade de rotação da terceira engrenagem cônica deve ser deduzida da velocidade dupla que o eixo teria se essa engrenagem estivesse parada. Se, ao contrário, a correia da direita for cruzada de modo a girar a polia em sentido oposto, essa quantidade deve ser somada."
});
