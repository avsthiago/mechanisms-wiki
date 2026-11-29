M507.tr(425, {
  title: "Máquina rotativa com excêntrico",
  lede: "Esta máquina a vapor não tem pistão subindo e descendo. Um pistão redondo fica fora do centro do eixo e toca a parede do cilindro num só lugar. O vapor empurra um lado dele e gira o eixo sem parar.",
  alt: "Um cilindro redondo sobre um pé, desenhado sem a tampa da frente. Dentro, um disco laranja grande fica fora do centro de um eixo e toca a parede embaixo. Uma placa amarela desce de uma fenda alta em cima e se apoia no disco, entre dois canos.",
  parts: {
    case: { name: "Cilindro", note: "A carcaça redonda com um cano de cada lado do topo. Fica parada. A tampa da frente foi deixada de fora para você ver dentro." },
    piston: { name: "Pistão", note: "Um disco redondo preso fora do centro do eixo. Observe a faixa vermelha. Ele sempre toca a parede num só lugar, e esse lugar anda em volta." },
    gate: { name: "Placa deslizante", note: "Uma placa que desliza para cima e para baixo numa fenda entre os dois canos. Ela se apoia no pistão e separa o vapor novo do vapor usado." }
  },
  controls: { steam: { label: "O vapor entra pelo", options: { left: "Cano da esquerda", right: "Cano da direita" } } },
  readouts: { rpm: "Eixo", lift: "Placa levantada" },
  closed: "Cilindro",
  how: [
    "Olhe o pistão laranja. O eixo não passa pelo meio dele, então o pistão gira fora do centro. Ele sempre toca a parede do cilindro num só lugar, e esse lugar anda em volta da parede.",
    "Uma placa amarela desce do topo e se apoia no pistão. A placa e o lugar de contato dividem o espaço em duas salas. O vapor entra ao lado da placa e enche uma sala, mostrado como pontos azuis escuros. Ele não passa pela placa, então empurra o pistão. Os pontos claros na outra sala são vapor usado, saindo pelo outro cano.",
    "A placa precisa subir e descer uma vez a cada volta para deixar o pistão passar por baixo dela. O indicador mostra quanto ela está levantada. Agora deixe o vapor entrar pelo cano da esquerda. As salas trocam de lugar e o eixo gira para o outro lado. Escolha Fechado para ver a máquina como ela é por fora."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. A tampa da frente foi deixada de fora, e o vapor é desenhado como bolinhas azuis para você ver ele se mover. Brown não mostra o que segura a placa contra o pistão, então aqui ela simplesmente o acompanha. As medidas, o formato do pé e a escolha do cano foram inventados.",
  text: "Uma das muitas formas de máquina rotativa. A é o cilindro, com o eixo B passando pelo seu centro. O pistão C é simplesmente um excêntrico preso ao eixo e trabalhando em contato com o cilindro num só ponto. A entrada e a saída do vapor se dão como indicado pelas setas, e a pressão do vapor num lado do pistão produz a sua rotação e a do eixo. O encosto deslizante D, entre as aberturas de entrada e de saída, sai do caminho do pistão para deixá-lo passar."
});
