M507.tr(448, {
  title: "Bomba aspirante comum",
  lede: "A bomba que se aciona à mão numa fazenda antiga. Cada vez que a alavanca desce, um pistão dentro do tubo ergue a água que está acima dele, e um pouco sai pela bica. Duas válvulas pequenas garantem que a água só suba.",
  alt: "Uma bomba cortada ao meio. Um tubo estreito se alarga numa taça em cima, com uma bica à esquerda. Uma alavanca num pino em cima à direita move uma haste que desce até um pistão no tubo. O pistão tem uma pequena válvula de tampa em cima, e outra válvula de tampa fica no fundo do tubo. Pontos azuis mostram a água.",
  parts: {
    handle: { name: "Alavanca e haste", note: "Empurre a ponta comprida da alavanca para baixo e a ponta curta ergue a haste e o pistão." },
    piston: { name: "Pistão", note: "Um anel com uma tira de couro que se ajusta firme ao tubo. É oco no meio, com uma válvula em cima, para a água passar por ele na descida." },
    valves: { name: "Válvulas", note: "Duas tampas que sobem para deixar a água passar e caem para impedir que ela volte. Observe os botões vermelhos: uma válvula abre enquanto a outra fecha." },
    body: { name: "Corpo da bomba", note: "O tubo, a taça larga em cima e a bica. O cano de baixo desce até o poço." }
  },
  controls: { d: { label: "Profundidade da água" } },
  speed: { label: "Golpes", unit: " por min" },
  closed: "Bomba",
  readouts: { q: "Bombeado", s: "Golpe" },
  how: [
    "Observe o pistão quando ele sobe. A tampa em cima dele fica fechada, então ele ergue toda a água que está acima. Embaixo dele, a válvula de baixo abre e a água do poço sobe correndo para encher o espaço. Quando a água de cima chega à bica, ela cai para fora.",
    "Na descida, a válvula de baixo cai e fecha, então nenhuma água volta para o poço. A tampa do pistão levanta, e o pistão desliza para baixo pela água. Nada sai neste golpe. A água fica onde está, pronta para ser erguida de novo.",
    "A água de baixo é empurrada para cima pelo ar que pressiona o poço, não puxada. Esse empurrão só consegue sustentar cerca de 10 m de água. Experimente 4 m, depois 12 m, e veja o tubo ficar vazio. Escolha Fechado para ver a bomba como ela é por fora."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown, que é um corte. A metade da frente da bomba foi deixada de fora para você ver dentro. As medidas, o formato das válvulas e o tamanho inventado usado para os litros não são do livro. O cano até o poço foi cortado curto, e o modelo começa com ele já cheio de água.",
  values: { "Up": "Subindo", "Down": "Descendo", "Stopped": "Parada" },
  text: "Bomba aspirante comum. No curso de subida do pistão ou balde, a válvula de baixo abre e a válvula do pistão fecha; o ar é retirado do tubo de sucção e a água sobe correndo para encher o vácuo. No curso de descida, a válvula de baixo fica fechada e a válvula do pistão abre, e a água simplesmente passa pelo pistão. A água acima do pistão é erguida e sai pela bica a cada curso de subida. Esta bomba não consegue elevar água a mais de trinta pés de altura."
});
