M507.tr(4, {
  title: "Correia cruzada para um eixo vertical",
  lede: "Uma correia leva o giro de um eixo deitado para um eixo em pé, abaixo dele. Duas polias-guia trazem a correia para baixo e em volta de um tambor no eixo vertical. Cruzar a correia faz ela agarrar melhor nas polias.",
  alt: "Uma polia grande com raios no alto, duas polias-guia pequenas embaixo, à esquerda e à direita, e um tambor num eixo vertical entre elas. Uma correia plana se cruza abaixo da polia de cima, desce até as polias-guia e dá uma volta no tambor.",
  parts: {
    drive: { name: "Polia motora", note: "A polia grande, no alto. O eixo dela aponta direto para você. Ela gira sempre para o mesmo lado e puxa a correia." },
    driven: { name: "Tambor", note: "Um tambor num eixo vertical, entre as polias-guia. A correia dá uma volta nele. Observe a faixa escura em cima." },
    guide: { name: "Polias-guia", note: "Duas polias pequenas em pinos fixos. Elas mudam a correia de inclinada para um trecho reto na horizontal, em direção ao tambor." },
    belt: { name: "Correia", note: "Uma tira de couro fechada em volta. Entre as polias-guia e o tambor, cada metade dá um quarto de volta. Observe a marca vermelha dar a volta." }
  },
  controls: { belt: { label: "Correia", options: { cross: "Cruzada", open: "Aberta" } } },
  readouts: { in: "Polia de cima", out: "Tambor" },
  how: [
    "A polia de cima puxa a correia para baixo, até as polias-guia. De cada uma, a correia segue na horizontal até o tambor. Ela dá uma volta no tambor e sai do outro lado, um pouco mais alta.",
    "Nos trechos na horizontal, a correia dá um quarto de volta. Assim ela fica plana sobre o tambor, cujo eixo está em pé. O eixo de cima e o eixo do tambor ficam no mesmo plano, em ângulo reto.",
    "Experimente cruzada, depois aberta. Com a correia aberta, ela toca menos da metade da polia de cima. Cruzada, ela envolve quase toda a volta, então agarra bem mais. Observe também o tambor girar para o outro lado."
  ],
  note: "Este modelo foi refeito a partir do desenho e da descrição de Brown. Os tamanhos, a distância entre os eixos e a armação foram inventados. Brown não diz qual polia move; aqui é a de cima. No desenho dele, a correia parece se enrolar em espiral no tambor; aqui ela dá exatamente uma volta. Por isso a polia-guia da direita fica um pouco mais alta que a da esquerda.",
  text: "Um método de transmitir o movimento de um eixo a outro em ângulo reto, cujo eixo está no mesmo plano. Aqui ele é mostrado com uma correia cruzada. Pode-se usar uma correia aberta, mas a cruzada é preferível, pois oferece mais superfície de contato."
});
