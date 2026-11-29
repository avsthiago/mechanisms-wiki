M507.tr(38, {
  title: "Rotação em parte constante, em parte variada",
  lede: "Duas engrenagens iguais giram uma à outra na mesma velocidade durante a maior parte da volta. Depois os dentes delas se acabam, e dois pares de braços dentados assumem. Um par faz a segunda engrenagem se apressar e o outro a faz se arrastar, enquanto a primeira continua girando com velocidade constante.",
  alt: "Duas engrenagens iguais lado a lado numa placa em pé, cada uma com uma fatia larga cortada. Em cada corte ficam um braço dentado curto perto do centro e um braço dentado comprido que alcança a outra roda. A engrenagem da esquerda move, e uma faixa vermelha marca a da direita.",
  parts: {
    drive: { name: "Engrenagem motora", note: "Uma engrenagem com uma fatia cortada, girada com velocidade constante. Enquanto os dentes dela encontram os dentes da outra roda, as duas giram na mesma velocidade." },
    driven: { name: "Engrenagem movida", note: "A mesma engrenagem, virada meia volta. Observe a faixa vermelha. Ela gira com velocidade constante, depois se apressa e depois se arrasta." },
    fast: { name: "Par rápido", note: "Um braço dentado comprido na roda motora empurra um curto na roda movida. Um pequeno movimento do braço comprido gira o curto bem longe." },
    slow: { name: "Par lento", note: "Um braço dentado curto na roda motora empurra um comprido na roda movida. O braço curto precisa girar bem longe para balançar um pouco o comprido." }
  },
  controls: { arms: { label: "Braços dentados", options: { drawn: "Como no desenho", close: "Tamanhos mais parecidos" } } },
  readouts: { in: "Motora", out: "Movida", mesh: "Engrenada" },
  how: [
    "A engrenagem da esquerda gira com velocidade constante. Na maior parte da volta, os dentes dela empurram os dentes da engrenagem da direita. As engrenagens têm o mesmo tamanho, então a da direita gira na mesma velocidade, para o outro lado. Um sinal de menos no mostrador quer dizer o outro sentido.",
    "Cada engrenagem tem uma fatia cortada, então por um tempo os dentes grandes não se encontram. Braços dentados preenchem o corte. Primeiro um braço comprido da esquerda empurra um curto da direita. A ponta de um braço comprido percorre uma distância grande, então o braço curto é girado depressa e a engrenagem da direita se apressa. Mais tarde um braço curto da esquerda empurra um comprido da direita, e a engrenagem da direita se arrasta.",
    "A pressa e o arrasto se cancelam, então as duas engrenagens ainda terminam cada volta juntas. Experimente Como no desenho, depois Tamanhos mais parecidos, e observe o quanto a velocidade da roda movida muda."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown mostra só as duas rodas cortadas e os braços dentados entre os centros delas. A placa, os tamanhos e o número de dentes foram inventados. Um dente ou dois são deixados de fora no fim de algumas fileiras, para os dentes não baterem uns nos outros quando a velocidade muda. Numa máquina de verdade, essas mudanças de velocidade viriam como batidas fortes. A escolha do tamanho dos braços foi acrescentada para mostrar o que ela muda.",
  values: { "Fast pair": "Par rápido", "Gear teeth": "Dentes das engrenagens", "Slow pair": "Par lento" },
  text: "Um meio de converter movimento rotativo, pelo qual a velocidade se torna uniforme durante uma parte da revolução e variada durante outra parte."
});
