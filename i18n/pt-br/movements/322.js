M507.tr(322, {
  title: "Régua paralela de esquadros",
  lede: "Dois esquadros são cortados de um mesmo retângulo e colocados com as bordas inclinadas encostadas. Um desliza ao longo do outro, e a borda de baixo dele sempre aponta para o mesmo lado. Um lápis ao longo dessa borda traça linhas que nunca se encontram.",
  alt: "Dois esquadros planos, em forma de triângulo retângulo, sobre uma folha de papel, encostados pelo lado longo e inclinado, com um furo para o dedo em cada um. Um lápis traça linhas horizontais ao longo da base do esquadro de baixo enquanto ele desliza.",
  parts: {
    held: { name: "Esquadro parado", note: "Apertado contra o papel e mantido parado. A borda inclinada dele é o trilho." },
    moving: { name: "Esquadro deslizante", note: "Desliza ao longo do trilho. A borda de baixo dele desce pela folha, mas nunca gira." },
    pencil: { name: "Lápis", note: "Traça ao longo da borda de baixo do esquadro deslizante. Observe as linhas se acumularem." }
  },
  controls: { step: { label: "Espaço entre as linhas", presets: { "8": "Pequeno", "14": "Médio", "20": "Grande" } } },
  speed: { label: "Velocidade", unit: " ciclos/min" },
  readouts: { s: "Deslizou", n: "Linhas" },
  how: [
    "Olhe para as bordas longas e inclinadas. Elas ficam face a face, então o esquadro deslizante só pode se mover ao longo dessa linha. Ele não consegue girar enquanto desliza.",
    "Como ele só desliza, todas as bordas mantêm a direção. O lápis corre pela borda de baixo a cada vez, então todas as linhas apontam para o mesmo lado e nunca se encontram. Quanto mais longe o esquadro desliza, mais afastadas ficam as linhas.",
    "Experimente o espaço Pequeno, depois o Grande. Um deslize mais longo dá vãos maiores, mas as linhas continuam paralelas."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. A folha de papel e o lápis foram acrescentados para mostrar as linhas. Os dois esquadros têm a mesma espessura, cada um com um furo para o dedo, como no desenho. No uso de verdade, você aperta um esquadro com uma mão e empurra o outro; aqui o de cima fica parado. As medidas são inventadas.",
  values: { "of": "de" },
  text: "Uma construção muito conveniente de régua paralela para desenhar, feita cortando um quadrilátero pela diagonal, formando dois triângulos retângulos, A e B. É usada deslizando a hipotenusa de um triângulo sobre a do outro."
});
