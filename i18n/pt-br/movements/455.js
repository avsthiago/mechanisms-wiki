M507.tr(455, {
  title: "Bomba rotativa antiga",
  lede: "Um tambor gira dentro de uma carcaça redonda e leva duas abas articuladas, chamadas válvulas. Cada válvula varre a água do cano de baixo até o cano de cima. Um bloco fixo dobra cada válvula para que ela passe e recomece.",
  alt: "Uma carcaça redonda sem a tampa da frente, com um cano entrando embaixo e outro saindo no alto, à direita. Um tambor laranja oco no meio leva duas abas verdes curvas que chegam até a parede da carcaça, uma à esquerda e outra à direita. Um bloco amarelo ocupa o espaço entre o tambor e a parede, embaixo à direita.",
  parts: {
    case: { name: "Cilindro", note: "A carcaça redonda. Fica parada. A água entra pelo cano de baixo e sai pelo cano no alto, à direita. A tampa da frente foi retirada para você ver o interior." },
    drum: { name: "Tambor", note: "A peça do meio. Gira em seu eixo e leva as duas válvulas. Observe a listra vermelha dele para vê-lo girar." },
    valve: { name: "Válvulas", note: "Duas abas curvas articuladas no tambor. Cada uma abre até a borda raspar na parede da carcaça e empurra a água à sua frente. Uma tem a borda vermelha para você acompanhar." },
    block: { name: "Contraforte", note: "Um bloco fixo que encosta no tambor. Impede que a água escorregue de volta do cano de cima para o de baixo. O topo inclinado dele dobra cada válvula contra o tambor." }
  },
  readouts: { rpm: "Tambor", valve: "Válvula vermelha" },
  closed: "Carcaça",
  how: [
    "Olhe as duas válvulas verdes. Cada uma é uma aba curva articulada no tambor. Ela abre até a borda tocar a parede da carcaça. Aí funciona como uma porta atravessada no espaço entre o tambor e a parede.",
    "O tambor gira e cada válvula empurra a água à sua frente, mostrada como pontos azuis. A água sobe pelo lado esquerdo, passa por cima e sai pelo cano de cima. Atrás da válvula o espaço aumenta, e isso puxa água nova pelo cano de baixo.",
    "O bloco amarelo ocupa o espaço entre os dois canos, então a água não consegue dar a volta de novo. Mas a válvula precisa passar por ele. Acompanhe a válvula vermelha. O topo inclinado do bloco a dobra rente numa cavidade do tambor. Depois do bloco ela abre de novo e pega a carga seguinte. Escolha Fechada para ver a bomba como ela é por fora."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. A tampa da frente foi retirada, e a água é desenhada como pequenas bolas azuis para você vê-la se mover. Brown não mostra o que faz as válvulas abrirem, então aqui elas simplesmente abrem até onde a parede e o bloco deixam. A inclinação exata do bloco, o tambor oco com sua alma e eixo, e todos os tamanhos foram inventados. Um pouco de água entre o cano de cima e o bloco tem de passar por fora da válvula quando ela dobra, e o modelo não mostra isso.",
  values: { "shut": "fechada", "open": "aberta", "half open": "meio aberta" },
  text: "Bomba rotativa antiga. A abertura de baixo é a entrada da água e a de cima, a saída. A parte central gira com suas válvulas, que se ajustam com exatidão à superfície interna do cilindro externo. A saliência mostrada no lado de baixo do cilindro é um contraforte que fecha as válvulas quando elas chegam àquele ponto."
});
