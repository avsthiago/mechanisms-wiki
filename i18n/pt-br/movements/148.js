M507.tr(148, {
  title: "Engrenagens balançando uma manivela",
  lede: "Uma engrenagem pequena gira uma engrenagem grande com raios. Um pino na engrenagem grande empurra um elo, e o elo balança um braço comprido para lá e para cá. As engrenagens só giram, mas o braço balança para a frente e para trás. Um movimento de balanço assim é útil onde uma alavanca precisa subir e descer.",
  alt: "Uma engrenagem pequena, à esquerda, engrena com a borda de uma engrenagem grande com raios. Um pino perto do meio da engrenagem grande segura um elo curto. O elo liga um braço comprido que se estende até um poste, à direita, onde ele gira.",
  parts: {
    drive: { name: "Engrenagem motora", note: "Ela é girada de fora. Os dentes dela empurram os dentes da engrenagem grande. Observe a listra vermelha para ver que ela gira." },
    driven: { name: "Engrenagem movida", note: "Ela gira devagar para o outro lado. Um pino na face dela anda em círculo e leva o elo junto." },
    link: { name: "Pino da manivela e elo", note: "O pino está preso à engrenagem grande. O elo curto o liga à ponta do braço comprido." },
    rocker: { name: "Braço oscilante", note: "O braço comprido. Uma ponta gira num poste à direita. Ele não consegue dar a volta, então balança para cima e para baixo." }
  },
  controls: { pin: { label: "Posição do pino da manivela", options: { "36": "Perto do centro", "52": "No meio", "68": "Perto da borda" } } },
  readouts: { in: "Engrenagem motora", out: "Engrenagem movida", arm: "Giro do braço" },
  how: [
    "A engrenagem pequena gira a grande. O pino da engrenagem grande anda em círculo e empurra o elo. O elo empurra a ponta do braço comprido. O braço é preso numa ponta, então balança para cima e para baixo.",
    "A engrenagem grande dá voltas e mais voltas, sempre para o mesmo lado. O braço nunca dá a volta. Ele balança para cima, depois para baixo, depois para cima de novo, uma vez a cada volta da engrenagem grande. O braço anda mais depressa no meio de cada balanço e para um instante em cima e embaixo.",
    "Experimente as três posições do pino. Observe quanto o braço balança e leia o balanço na caixa lá em cima."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. A placa atrás das engrenagens, a base, o poste do braço, o número de dentes e a espessura de cada peça foram inventados. Brown desenha uma ranhura oval na engrenagem grande e o elo dele é mais curto. A ranhura foi deixada de fora, e o elo foi feito um pouco mais longo para a engrenagem grande poder dar a volta inteira. A escolha da posição do pino foi acrescentada para mostrar o que ela muda.",
  text: "O movimento circular contínuo das engrenagens de dentes retos produz um movimento circular alternado da manivela presa à engrenagem maior."
});
