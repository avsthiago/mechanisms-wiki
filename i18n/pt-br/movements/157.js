M507.tr(157, {
  title: "Alavanca angular e biela",
  lede: "Um disco que gira puxa uma haste, e a haste balança uma alavanca dobrada num canto, chamada alavanca angular. O outro braço da alavanca angular empurra uma segunda haste para cima e para baixo. Assim, um giro vira um vaivém em linha reta, num ponto bem longe do disco.",
  alt: "Um disco grande à esquerda com um pino perto da borda. Uma haste longa e fina vai do pino até o alto de uma alavanca angular à direita. O outro braço dela alcança, de lado, uma haste que pende para baixo por uma guia.",
  parts: {
    disc: { name: "Disco", note: "Uma roda chata num eixo. Ela gira com velocidade constante e move todo o resto." },
    pin: { name: "Pinos", note: "Pinos redondos que unem as peças. Observe o do disco. Ele anda num círculo." },
    link: { name: "Biela", note: "Uma barra comprida do pino do disco até o alto da alavanca. Uma ponta dá voltas, então a barra balança enquanto empurra e puxa." },
    lever: { name: "Alavanca angular", note: "Uma alavanca com dois braços num canto. Ela gira num pino fixo no canto, balançando para lá e para cá." },
    rod: { name: "Haste deslizante", note: "Uma haste que pende da ponta do braço de baixo da alavanca. Uma guia fixa deixa que ela se mova só para cima e para baixo." }
  },
  controls: { r: { label: "Pino no disco", options: { 40: "Perto do centro", 55: "Meio", 70: "Longe" } } },
  readouts: { rod: "Haste", lev: "Alavanca", disc: "Disco" },
  how: [
    "O pino do disco anda num círculo. Ele puxa e empurra a haste longa. A haste balança o alto da alavanca, então a alavanca oscila para lá e para cá no pino fixo.",
    "O braço de baixo da alavanca sobe e desce junto. Ele leva a haste deslizante, e a guia faz essa haste andar em linha reta. Uma volta do disco dá uma subida e uma descida.",
    "Mude o pino do disco. Experimente Perto do centro, depois Longe, e observe a leitura da haste. Um pino mais longe do centro balança mais a alavanca, então a haste deslizante vai mais longe."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. A alavanca angular foi movida um pouco para a direita de onde Brown a desenha. Se não, a biela travaria quando o pino chegasse perto da alavanca. O eixo, os suportes, a base e a guia foram inventados. O braço de baixo termina num pino que desliza numa ranhura na cabeça da haste, porque a ponta do braço anda num pequeno arco. As posições do pino no disco foram acrescentadas para comparação.",
  values: {},
  text: "Uma modificação do movimento descrito por último, com uma biela no lugar da ranhura da alavanca angular."
});
