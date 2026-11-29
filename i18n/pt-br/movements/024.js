M507.tr(24, {
  title: "Engrenagens de dentes retos",
  lede: "Duas engrenagens passam o giro de um eixo para o seguinte. Os dentes se encaixam, então não podem escorregar. Mudando o tamanho de uma engrenagem, você faz o segundo eixo girar mais rápido ou mais devagar.",
  alt: "Duas engrenagens planas lado a lado, com os dentes encaixados. Cada uma gira num eixo curto que sai de uma placa em pé. Uma manivela gira a engrenagem da esquerda, e uma faixa vermelha marca a da direita.",
  parts: {
    drive: { name: "Engrenagem motora", note: "Presa ao eixo da manivela. Uma volta da manivela a gira uma vez." },
    driven: { name: "Engrenagem movida", note: "Os dentes dela se encaixam nos vãos da engrenagem motora. Observe a faixa vermelha para contar as voltas dela." },
    crank: { name: "Manivela", note: "O cabo que gira a engrenagem motora. Numa máquina de verdade, um motor ou uma roda d'água faria isso." }
  },
  controls: { size: { label: "Engrenagem movida", options: { brown: "Um pouco maior", same: "Mesmo tamanho", big: "O dobro", small: "Metade" } } },
  readouts: { in: "Motora", out: "Movida" },
  how: [
    "Gire a manivela e a engrenagem da esquerda gira junto. Os dentes dela empurram os dentes da engrenagem da direita, então essa também gira. As duas engrenagens sempre giram para lados opostos. Um sinal de menos no valor quer dizer o outro sentido.",
    "Cada dente da engrenagem motora empurra um dente da movida para além do ponto de encontro. Então uma engrenagem movida com o dobro de dentes precisa de duas voltas da motora para dar uma volta. Ela gira na metade da velocidade, mas pode empurrar com o dobro da força.",
    "Experimente Mesmo tamanho, depois O dobro, depois Metade. Observe a faixa vermelha e conte quantas vezes ela dá a volta."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown mostra só as duas engrenagens. A manivela, a placa que segura os eixos, os tamanhos e o número de dentes foram inventados. A escolha do tamanho da engrenagem foi acrescentada para mostrar o que ela muda.",
  text: "Engrenagens de dentes retos."
});
