M507.tr(139, {
  title: "Cremalheira interna deslizante",
  lede: "Uma engrenagem pequena gira sem parar para o mesmo lado, mas a armação em volta dela desliza para a direita e depois volta para a esquerda. A engrenagem corre pela fileira de dentes de baixo, dá a volta na ponta do anel dentado e volta pela fileira de cima. Isso transforma um giro contínuo num empurra e puxa.",
  alt: "Uma armação retangular alta sobre duas rodinhas, com uma haste saindo de cada lado. Dentro dela está pendurado um anel oval com dentes em toda a borda de dentro. Uma engrenagem pequena fica no meio do anel e engrena nos dentes de baixo. O eixo dela vai para trás até uma placa e para a frente até uma manivela.",
  parts: {
    pinion: { name: "Pinhão", note: "A engrenagem pequena, chamada pinhão. Ela gira para o mesmo lado o tempo todo. Observe a listra vermelha para contar as voltas." },
    ring: { name: "Anel dentado", note: "Um anel oval com dentes em toda a parte de dentro. Ele pode deslizar para cima e para baixo dentro da armação, mas não para os lados." },
    frame: { name: "Armação", note: "A caixa que segura o anel. Ela rola sobre duas rodas, e uma haste em cada lado a mantém em linha reta. É a peça que vai e volta." },
    crank: { name: "Manivela", note: "O cabo que gira o pinhão. Numa máquina de verdade, um motor faria isso." }
  },
  controls: { dir: { label: "Pinhão gira", options: { cw: "No sentido horário", ccw: "No sentido anti-horário" } } },
  readouts: { turns: "Pinhão", pos: "Armação", slide: "Anel" },
  how: [
    "Gire a manivela e a engrenagem pequena, o pinhão, gira junto. O pinhão fica no mesmo lugar. Ele engrena nos dentes de baixo do anel. A parte de baixo de uma engrenagem que gira no sentido horário anda para a esquerda, então empurra o anel e a armação para a esquerda.",
    "Na ponta do anel, o pinhão rola em volta da extremidade curva. O anel desliza para cima dentro da armação, então o pinhão chega à fileira de cima. A parte de cima de uma engrenagem no sentido horário anda para a direita, então agora a armação vai para a direita. O pinhão nunca muda de sentido, mas a armação vai e volta.",
    "Experimente No sentido horário, depois No sentido anti-horário. Veja para que lado a armação anda enquanto o pinhão está na fileira de baixo."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. A manivela, a placa de trás, a base, os postes, as medidas e o número de dentes foram inventados. Brown também desenha duas pequenas alavancas e uma barra no alto da armação. Elas foram deixadas de fora, porque aqui só os dentes guiam o anel para cima e para baixo. A armação é mais alta que no desenho, para o anel ter espaço para deslizar. Os dentes nas pontas curvas são espaçados igualmente ao longo do laço, então engrenam bem, mas não são dentes de engrenagem exatos.",
  values: { " turns": " voltas" },
  text: "A cremalheira interna, levada pela armação retangular, pode deslizar para cima e para baixo dentro dela por uma certa distância, de modo que o pinhão pode engrenar com qualquer lado da cremalheira. O movimento circular contínuo do pinhão produz um movimento retilíneo alternado da armação retangular."
});
