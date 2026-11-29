M507.tr(25, {
  title: "Engrenagens cônicas",
  lede: "Duas engrenagens com dentes inclinados levam o giro por uma esquina. Aqui um eixo em pé move um eixo deitado. Quando as duas engrenagens têm o mesmo tamanho, são chamadas de engrenagens de meia-esquadria.",
  alt: "Uma engrenagem cônica num eixo em pé engrena com uma engrenagem cônica num eixo deitado, em ângulo reto. O eixo em pé fica pendurado num braço de um suporte em forma de L, e o eixo deitado termina na coluna do suporte, com um ponteiro vermelho perto da ponta.",
  parts: {
    drive: { name: "Engrenagem motora", note: "No eixo em pé. Ela faz o movimento. A faixa escura no eixo mostra que ele gira." },
    driven: { name: "Engrenagem movida", note: "Os dentes inclinados dela se encaixam nos dentes da engrenagem motora, em ângulo reto com ela." },
    out: { name: "Eixo movido", note: "O eixo deitado, girado pela engrenagem movida. Observe o ponteiro vermelho para ver a velocidade dele." }
  },
  controls: { pair: { label: "Tamanhos das engrenagens", options: { mitre: "Iguais (meia-esquadria)", down: "Grande move pequena", up: "Pequena move grande" } } },
  readouts: { in: "Em pé", out: "Deitado" },
  how: [
    "Cada engrenagem é cortada em declive, como uma fatia tirada da lateral de um cone. Os dentes de uma se encaixam nos da outra onde os dois declives se tocam. Assim o eixo em pé gira o eixo deitado, em ângulo reto com ele.",
    "Imagine cada declive continuado para dentro até virar uma ponta. As duas pontas se encontram no mesmo lugar, onde os dois eixos se cruzariam. É isso que deixa os dentes rolarem suavemente um sobre o outro. Engrenagens iguais têm cada uma um declive de meio ângulo reto, como as pontas cortadas que se encontram no canto de uma moldura. Esse corte se chama meia-esquadria.",
    "Com engrenagens iguais, os dois eixos giram na mesma velocidade. Uma engrenagem grande movendo outra com metade do tamanho a faz girar duas vezes mais rápido. Experimente Iguais, depois Grande move pequena, depois Pequena move grande, e observe o ponteiro vermelho."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown desenha um par de tamanhos quase iguais. O suporte, os tamanhos, o número de dentes e os dois pares desiguais foram inventados.",
  text: "Engrenagens cônicas. As de diâmetros iguais são chamadas \"engrenagens de meia-esquadria\"."
});
