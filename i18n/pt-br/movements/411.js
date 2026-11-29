M507.tr(411, {
  title: "Nível autorregistrador",
  lede: "Um agrimensor empurra este carrinho pelo chão, e ele desenha num rolo de papel o registro de cada inclinação. Um pêndulo pendurado fica na vertical enquanto o carrinho se inclina, e o lápis dele se move pelo papel.",
  alt: "Um carrinho com uma roda de raios em cada ponta e uma armação alta em arco no meio, sobre um terreno com morros. Um tambor de papel pautado fica atravessado no meio, girado por um parafuso e uma engrenagem a partir da roda da esquerda. Um pêndulo pende do alto do arco, com um lápis encostado no tambor.",
  parts: {
    frame: { name: "Carrinho", note: "A armação em arco e o cabo. As duas rodas ficam nos cantos de um triângulo, então o carrinho se inclina exatamente o mesmo que o chão entre elas." },
    wheels: { name: "Rodas", note: "Uma roda em cada ponta. Cada roda dá uma volta na distância entre as duas rodas." },
    gear: { name: "Parafuso e engrenagem", note: "Um parafuso no eixo da esquerda gira uma engrenagem no eixo do tambor. A cada volta da roda, a engrenagem avança um dente, então o tambor gira devagar." },
    drum: { name: "Tambor de papel", note: "Leva o papel pautado. Ele gira enquanto o carrinho anda, e o papel passa sob o lápis." },
    pend: { name: "Pêndulo", note: "Pende do alto do arco e sempre aponta para baixo. Observe a ponta vermelha do lápis nele." }
  },
  controls: { g: { label: "Terreno", options: { level: "Plano", gentle: "Suave", hilly: "Com morros" } } },
  speed: { label: "Velocidade da roda" },
  readouts: { s: "Inclinação", t: "Rolado" },
  how: [
    "O carrinho rola pelo chão e se inclina para cima e para baixo com ele. O pêndulo pende do alto do arco e continua apontando para baixo. Então, quando o carrinho se inclina, o lápis do pêndulo desliza pelo tambor, para a esquerda na subida e para a direita na descida.",
    "O tambor é girado pela roda da esquerda, então o papel anda junto com o carrinho. A linha do lápis vai pelo tambor tanto quanto o chão é inclinado. Ao longo do tambor, ela acompanha a distância percorrida. A linha no papel é um registro da inclinação em cada ponto do caminho.",
    "Experimente Plano, depois Suave, depois Com morros. No chão plano o lápis fica na linha do meio. No chão com morros a linha se afasta mais nos trechos íngremes."
  ],
  note: "Este modelo foi refeito a partir da descrição e do desenho de Brown. O parafuso e a engrenagem que giram o tambor, os suportes que o seguram, os tamanhos e o formato do terreno foram inventados. O pêndulo é mostrado pendurado parado; um de verdade balançaria um pouco depois de cada solavanco. O tambor de Brown também pode deslizar de lado para começar uma tira nova de papel; aqui a linha antiga simplesmente é apagada depois de cada volta do tambor.",
  values: { " turns": " voltas" },
  text: "Nível autorregistrador para agrimensores. Consiste num carrinho cuja forma é governada por um triângulo isósceles de base horizontal. A circunferência de cada roda é igual à base do triângulo. Um pêndulo, quando o instrumento está em terreno plano, divide a base ao meio e, quando está numa inclinação, pende para a direita ou para a esquerda do centro conforme o caso. Um tambor, girado por engrenagem a partir de uma das rodas do carrinho, leva papel pautado em seções, sobre o qual um lápis no pêndulo traça um perfil correspondente ao do terreno percorrido. O tambor pode ser deslocado na vertical para se ajustar a qualquer escala dada, e na horizontal, para evitar a retirada do papel já preenchido."
});
