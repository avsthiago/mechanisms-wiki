M507.tr(223, {
  title: "Setores em planos diferentes",
  lede: "O eixo de cima leva dois setores dentados, fatias de engrenagens de tamanhos diferentes, um na frente do outro. Cada um move um setor correspondente no eixo de baixo. O eixo de cima gira sem variar, mas o de baixo gira depressa numa parte de cada volta e devagar no resto.",
  alt: "Dois eixos, um acima do outro, saem de uma placa em pé. Cada um leva duas fatias dentadas de engrenagens, uma logo na frente da outra. No eixo de cima, uma fatia grande de um quarto fica na frente e uma menor, de três quartos, fica atrás. No eixo de baixo, uma fatia pequena de meia volta fica na frente e uma maior, de meia volta, fica atrás. Uma listra vermelha marca a fatia pequena da frente no eixo de baixo.",
  parts: {
    drive: { name: "Setores de cima", note: "Duas fatias de engrenagens no eixo motor. A da frente é grande, mas é só um quarto de círculo. A de trás é menor e cobre os outros três quartos." },
    driven: { name: "Setores de baixo", note: "Duas fatias no eixo movido, cada uma encontrando uma fatia de cima no próprio plano. A da frente é pequena, a de trás é grande." },
    stripe: { name: "Marca vermelha", note: "Marca a fatia pequena da frente no eixo de baixo. Observe ela correr, depois se arrastar." }
  },
  readouts: { in: "Motora", out: "Movida" },
  how: [
    "O eixo de cima gira em velocidade constante. A cada volta, a fatia da frente e a de trás se revezam para mover. Só um par de fatias fica encaixado de cada vez, porque os dois pares ficam em planos diferentes.",
    "Durante um quarto de volta, a fatia grande da frente move a fatia pequena da frente. Uma engrenagem grande girando uma pequena a faz andar depressa, então o eixo de baixo dá meia volta nesse quarto. Nos outros três quartos, a fatia pequena de trás move a grande de trás. Esse é um trabalho lento, e o eixo de baixo dá só a outra meia volta.",
    "Observe a leitura Movida pular entre rápido e lento. A marca vermelha corre pela meia volta dela, depois se arrasta pela outra metade. O eixo de cima nunca muda de velocidade."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown desenha as fatias em quartos e partes de quartos; aqui cada eixo tem só duas fatias, uma em cada plano, com tamanhos que dividem uma volta inteira. A placa, a base, os tamanhos e o número de dentes foram inventados. Onde um par passa o movimento para o outro, dentes de verdade precisariam de um formato cuidadoso para passar o movimento com suavidade.",
  values: {},
  text: "Um arranjo para obter movimento circular variável. Os setores são dispostos em planos diferentes, e a velocidade relativa muda de acordo com os respectivos diâmetros dos setores."
});
