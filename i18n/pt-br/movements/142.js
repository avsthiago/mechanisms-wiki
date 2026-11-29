M507.tr(142, {
  title: "Mudando o curso de uma barra-guia",
  lede: "Um disco grande leva uma engrenagem em volta de uma engrenagem pequena e fixa, chamada pinhão. A engrenagem é obrigada a girar enquanto anda, então um pino de manivela nela chega mais perto do centro e depois mais longe. Uma haste liga o pino a uma barra que desliza para cima e para baixo, e o curso da barra cresce e diminui. Máquinas de seda usam isso para enrolar o fio direitinho numa bobina.",
  alt: "Um disco redondo grande com uma engrenagem pequena presa no centro. Uma engrenagem maior fica na parte de baixo do disco e engrena com a pequena. Uma manivela plana com um pino redondo está aparafusada na engrenagem grande. Uma haste vai do pino reto para baixo até uma barra que desliza por um bloco.",
  parts: {
    disc: { name: "Disco", note: "O disco grande, girado pelo cabo nas costas. Ele gira num eixo fixo e leva a engrenagem grande em volta. A listra escura mostra quanto ele girou." },
    gear: { name: "Engrenagem", note: "Uma engrenagem que gira livre num pino no disco. Quando o disco a leva em volta, os dentes dela rolam em volta do pinhão pequeno e a fazem girar." },
    pinion: { name: "Pinhão fixo", note: "Uma engrenagem pequena, chamada pinhão, que nunca gira, porque está presa ao eixo. A engrenagem grande tem de rolar em volta dela." },
    crank: { name: "Manivela e pino", note: "Uma placa curta aparafusada na engrenagem grande. O pino dela dá a volta com a engrenagem. Observe a distância do pino ao centro do disco." },
    rod: { name: "Biela e barra-guia", note: "A haste liga o pino da manivela à barra-guia. A barra só desliza para cima e para baixo pelo bloco, então copia o sobe e desce do pino." }
  },
  controls: { size: { label: "Tamanho da engrenagem", options: { "12": "Pequena", "16": "Média", "20": "Grande" } } },
  readouts: { disc: "Disco", gear: "Engrenagem", stroke: "Curso" },
  how: [
    "Gire o disco e a engrenagem grande é levada em volta do pinhão pequeno. O pinhão não pode girar, então os dentes da engrenagem grande rolam em volta dele. Isso faz a engrenagem grande girar também no próprio pino.",
    "O pino da manivela está na engrenagem grande. Quando o giro traz o pino para perto do centro do disco, a barra anda só um pouco para cima e para baixo. Quando o giro leva o pino para longe do centro, a barra anda bastante. O curso muda um pouco a cada volta do disco.",
    "Experimente a engrenagem pequena, depois a grande. Observe o curso. Uma engrenagem pequena gira mais depressa quando anda em volta, então o curso muda mais depressa."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown não mostra armação. A placa de trás, a base, o eixo, o cabo, o bloco-guia, o comprimento da haste e da barra, o pino e as cabeças de parafuso, as medidas e o número de dentes foram inventados. O anel pontilhado do disco no desenho foi deixado de fora. A escolha do tamanho da engrenagem foi acrescentada para mostrar o que ela muda.",
  text: "Movimento usado para variar o comprimento da barra-guia de percurso que, em máquinas de seda, guia a seda para os carretéis ou bobinas. A engrenagem de dentes retos, girando livremente sobre o seu centro, é levada em volta pelo disco circular maior, que gira sobre um pino central fixo que tem um pinhão preso na ponta. Sobre a engrenagem de dentes retos está aparafusada uma pequena manivela, à qual se articula uma biela presa à barra-guia de percurso. Ao girar o disco, a engrenagem de dentes retos é levada a girar em parte sobre o seu centro por meio do pinhão fixo e, em consequência, leva a manivela para mais perto do centro do disco. Se a rotação do disco fosse continuada, a engrenagem de dentes retos daria uma volta inteira. Durante meia volta, o percurso teria sido encurtado numa certa medida a cada volta do disco, conforme o tamanho da engrenagem de dentes retos; e durante a outra metade teria sido gradualmente alongado na mesma proporção."
});
