M507.tr(475, {
  title: "Ejetor de porão",
  lede: "Uma bomba sem peças móveis. Um jato rápido de vapor sopra para cima por uma câmara redonda e arrasta água junto. Era usado para esvaziar a água suja do fundo de um navio.",
  alt: "Uma câmara redonda e abaulada, cortada ao meio, com um cano que desce do fundo e outro que sobe do topo. Um cano de vapor entra pela lateral, se curva para cima e aponta para dentro do cano de cima.",
  parts: {
    chamber: { name: "Câmara", note: "A caixa abaulada no meio, cortada para você ver dentro. O jato, a água que sobe e a água que sai se encontram aqui." },
    suck: { name: "Cano de sucção", note: "Pende dentro da água a ser bombeada. A água sobe por ele porque o jato leva o ar embora lá em cima." },
    out: { name: "Cano de descarga", note: "Leva a água embora. O jato a empurra para cima por ele." },
    steam: { name: "Cano de vapor", note: "Traz o vapor da caldeira. Dentro da câmara se curva para cima, e a ponta estreita aponta direto para dentro do cano de descarga." }
  },
  controls: { jet: { label: "Jato de", options: { steam: "Vapor", air: "Ar comprimido" } } },
  speed: false,
  readouts: { q: "Vazão", v: "Levantado" },
  closed: "Canos",
  how: [
    "O vapor sai com força pela ponta estreita do cano dobrado e sobe direto pelo cano de descarga. No começo a câmara está cheia de ar. Observe a água subir pelo cano de sucção até encher a câmara.",
    "Um jato rápido arrasta junto o ar ou a água que está ao lado dele. Então o jato leva o ar para fora pelo topo, e o ar que pressiona a água lá fora a empurra para cima pelo cano de sucção para tomar o lugar dele. Depois o jato arrasta a água para fora, e mais água vem atrás, num fluxo constante. O vapor encontra a água fria e vira água de novo, então some no fluxo.",
    "Experimente ar comprimido em vez de vapor. Ele levanta a água do mesmo jeito, mas o ar não vira água. Observe as bolhas dele subirem pelo cano de descarga. Escolha Fechados para ver os canos como eles são por fora."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. A metade da frente dos canos e da câmara é cortada para mostrar o interior, como na gravura. O comprimento dos canos, as velocidades e os números de vazão foram inventados. Os pontos mostram a água, o vapor e o ar. A água de verdade perto do jato rodopia e se mistura; aqui ela simplesmente sobe por caminhos lisos.",
  values: { " L/min": " L/min", " L": " L" },
  text: "Ejetor de porão (patente de Brear) para descarregar a água do porão de embarcações, ou para elevar e forçar água em várias circunstâncias. D é uma câmara com um cano de sucção, B, e um cano de descarga, C, e com um cano de vapor entrando por um lado, com um bocal dirigido para o cano de descarga. Um jato de vapor entrando por A expulsa o ar de D e C, produz vácuo em B e faz a água subir por B e passar por D e C, num fluxo regular e constante. Pode-se usar ar comprimido no lugar do vapor."
});
