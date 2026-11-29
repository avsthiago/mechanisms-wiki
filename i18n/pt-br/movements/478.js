M507.tr(478, {
  title: "Purgador de vapor de dilatação",
  lede: "Um purgador que deixa a água sair de um cano de vapor, mas mantém o vapor dentro. Funciona porque um cano de metal fica um pouco mais comprido quando está quente. O vapor faz o cano empurrar a ponta contra uma válvula e fechá-la.",
  alt: "Um cano comprido preso na ponta esquerda a um bloco, entrando numa bola oca cortada ao meio. Dentro da bola, o cano termina de frente para um êmbolo que vem da direita. Uma alavanca dobrada com peso pressiona o êmbolo contra o cano. Um cano desce do fundo da bola.",
  parts: {
    pipe: { name: "Cano comprido", note: "Traz a água e o vapor. É preso na esquerda, então, quando cresce, só pode crescer para a direita. Observe a faixa vermelha perto da ponta dele." },
    ball: { name: "Bola oca", note: "Cortada para você ver dentro. O cano desliza por um anel justo no lado esquerdo, e a água sai pelo cano de baixo." },
    plunger: { name: "Êmbolo", note: "A válvula. Desliza por um anel justo à direita, e a ponta plana dele pode fechar a ponta do cano comprido." },
    lever: { name: "Alavanca com peso", note: "Uma alavanca dobrada com um peso num braço. O peso empurra o outro braço para a bola, apertando o êmbolo contra o cano." },
    screw: { name: "Parafuso de parada", note: "Passa pela alavanca e para num suporte. Define o quanto o êmbolo pode chegar perto do cano." }
  },
  controls: { screw: { label: "Parafuso de parada", options: { out: "Fora", mid: "Meio", in: "Dentro" } } },
  speed: false,
  readouts: { d: "Cano cresce", g: "Folga" },
  closed: "Bola",
  how: [
    "A água se junta na ponta do cano comprido. Enquanto o êmbolo fica um pouco afastado da ponta do cano, a água sai pela folga, entra na bola e vai embora pelo cano de baixo. Depois o vapor vem atrás dela.",
    "O vapor é mais quente que a água, então o cano esquenta e fica mais comprido. Ele é preso na esquerda, então a ponta da direita avança em direção ao êmbolo até se fechar contra ele. O vapor fica preso. À medida que mais água se junta no cano, ele esfria, encolhe, e a folga abre de novo. A alavanca com peso deixa o êmbolo ceder se o cano crescer ainda mais.",
    "Gire o parafuso de parada para dentro ou para fora. Parafusado para dentro, o êmbolo fica mais longe, então o cano abre depois de esfriar só um pouco. Parafusado para fora, o cano precisa esfriar bem mais e segura mais água. Escolha Fechada para ver o purgador como ele é por fora."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. A metade da frente da bola e do cano é cortada para mostrar o interior. Um cano de verdade cresce só cerca de um milímetro, pouco demais para se ver, então o crescimento é muitas vezes aumentado; as leituras dão tamanhos reais plausíveis. Os tempos e os tamanhos foram inventados. Os pontos mostram a água e o vapor.",
  values: { " mm": " mm" },
  text: "Outro purgador de vapor (patente de Ray). A válvula, a, fecha e abre pela expansão e contração longitudinais do cano de descarga, A, que termina no meio de uma esfera oca presa, C. Uma parte do cano é firmemente presa a um suporte fixo, B. A válvula consiste num êmbolo que trabalha numa caixa de gaxeta na esfera, em frente à ponta do cano, e é pressionada em direção à ponta do cano por uma alavanca de cotovelo carregada, D, até onde permitem um parafuso de parada, b, e um batente, c. Quando o cano está cheio de água, seu comprimento é tão reduzido que a válvula permanece aberta; mas quando está cheio de vapor, ele se expande de modo que a válvula o fecha. O parafuso, b, serve para ajustar a ação da válvula."
});
