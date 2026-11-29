M507.tr(451, {
  title: "Bomba de pressão com câmara de ar",
  lede: "Uma bomba de pressão só empurra a água para fora na descida, então a água sai em jatos. Aqui a água vai primeiro para uma cúpula fechada, com ar preso dentro. O ar comprimido continua empurrando enquanto o pistão sobe, e a água sai de modo contínuo.",
  alt: "Uma bomba cortada ao meio. Um pistão maciço desliza num tubo aberto em cima, à direita, movido por uma alavanca presa a um suporte curvo. Uma passagem vai do fundo do tubo até uma aba articulada sob uma cúpula redonda e alta, à esquerda. Um cano desce pelo topo da cúpula e um segundo cano sai pela lateral e vira para cima. Pontos azuis mostram a água, com ar acima dela na cúpula.",
  parts: {
    handle: { name: "Alavanca e haste", note: "Empurre a ponta em forma de bola para baixo e a haste e o pistão descem." },
    piston: { name: "Pistão", note: "É maciço, com uma tira de couro em volta. Puxa a água para dentro na subida e a empurra para fora na descida." },
    valves: { name: "Válvulas", note: "Uma tampa no fundo do tubo deixa entrar a água do poço. Uma aba articulada sob a cúpula deixa a água entrar nela e não a deixa voltar. Observe as marcas vermelhas." },
    air: { name: "Câmara de ar", note: "Uma cúpula fechada com ar preso no alto. A água comprime o ar, e o ar empurra a água para fora pelos dois canos de saída." },
    body: { name: "Corpo da bomba", note: "O tubo onde o pistão desliza, o cano que vem do poço e a passagem até a cúpula." }
  },
  controls: { air: { label: "Ar na cúpula", presets: { "10": "Pouco", "50": "Metade", "100": "Cheia" } } },
  readouts: { q: "Entregue", s: "Curso", p: "Ar" },
  speed: { label: "Golpes", unit: " por min" },
  closed: "Bomba",
  how: [
    "Observe o pistão descer. Ele empurra a água pela passagem, além da aba, até a cúpula. A água não tem como sair tão rápido, então sobe na cúpula e comprime o ar que está acima dela.",
    "Quando o pistão sobe, a aba se fecha. O ar comprimido volta a se expandir e continua empurrando a água para fora pelos dois canos, e os jatos quase não diminuem entre um golpe e outro. Depois de alguns golpes o ar se ajusta a uma compressão constante, e a água sobe e desce só um pouco na cúpula.",
    "Bastante ar funciona como uma almofada macia. Pouco ar é duro, então comprime e volta rapidamente. Experimente a cúpula cheia, depois com pouco ar, e veja os jatos começarem a sair aos arrancos. Escolha Fechada para ver a bomba como ela é por fora."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown, que é um corte. A metade da frente da bomba foi retirada para você ver o interior. A passagem até a cúpula é desenhada como um cano simples, e a cintura da cúpula foi deixada de fora. Os tamanhos, o formato das válvulas, a facilidade com que a água sai dos canos e o tamanho inventado usado para os litros não vêm do livro. Os canos são cortados curtos, e o modelo começa com a bomba cheia de água e o ar já comprimido.",
  values: { " L": " L", " bar": " bar", "Up": "Subindo", "Down": "Descendo", "Stopped": "Parada" },
  keep: ["bar"],
  text: "Bomba de pressão, igual à anterior, com o acréscimo de uma câmara de ar na saída, para produzir um fluxo constante. A saída da câmara de ar é mostrada em dois lugares, de qualquer um dos quais se pode tirar água. O ar é comprimido pela água durante o curso descendente do pistão, e se expande e empurra a água para fora da câmara durante o curso ascendente."
});
