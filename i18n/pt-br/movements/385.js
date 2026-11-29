M507.tr(385, {
  title: "Fecha-porta russo",
  lede: "Duas barras unidas no alto seguram um peso acima de uma porta. Abrir a porta aproxima as pontas de baixo das barras, o que levanta o peso. Solte, e o peso desce e empurra a porta até fechar.",
  alt: "Duas barras retas se encontram numa junta no alto, como um telhado. Um peso em forma de pera pende da junta, num gancho. A ponta de baixo de uma barra fica num pino vertical preso à porta, e a da outra num pino preso à parede ao lado do vão.",
  parts: {
    frame: { name: "Pino da parede", note: "Um pino vertical que gira num encaixe preso à parede. Deixa as barras girarem para acompanhar a porta." },
    door: { name: "Porta e seu pino", note: "A porta gira nas dobradiças. O pino dela gira num encaixe preso à porta, igual ao pino da parede." },
    links: { name: "Barras", note: "Duas barras unidas no alto por um pino, formando uma junta de joelho. A ponta vermelha do pino marca a junta." },
    weight: { name: "Peso", note: "Pende da junta. A queda dele é o que fecha a porta." }
  },
  controls: { open: { label: "Abrir a porta até" } },
  readouts: { a: "Porta", h: "Peso levantado", m: "Movida por" },
  viewLabels: { top: "De cima" },
  how: [
    "Com a porta fechada, os dois pinos ficam longe um do outro e as barras ficam inclinadas e baixas, como um telhado plano. Abra a porta e o pino dela gira em direção ao pino da parede. As barras ficam mais em pé, e o peso sobe.",
    "Solte e o peso quer descer. Ele só pode descer se as barras se inclinarem de novo. Isso afasta os dois pinos, e o único jeito de eles se afastarem é a porta girar até fechar. Os pinos giram nos encaixes para as barras acompanharem a porta.",
    "Quanto mais a porta abre, mais alto o peso vai e mais forte ele empurra de volta. Experimente 45°, depois 120°, e compare a altura que o peso alcança."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown mostra só as barras, o peso e os pinos. A porta, a parede, os encaixes e todos os tamanhos foram inventados. A porta é aberta para você e depois solta. A velocidade com que ela fecha vem do peso, do peso da porta e de um pouco de atrito nas dobradiças.",
  values: { "hand": "mão", "weight": "peso", "shut": "fechada" },
  text: "Dispositivo usado na Rússia para fechar portas. Um pino é encaixado e gira num encaixe preso à porta, e o outro é preso de modo semelhante ao batente. Ao abrir a porta, os pinos se aproximam e o peso é levantado. O peso fecha a porta ao abaixar a junta da articulação em direção a uma linha reta, e assim alarga o espaço entre os pinos."
});
