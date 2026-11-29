M507.tr(234, {
  title: "Escape de verge",
  lede: "Uma coroa com dentes de serra é puxada por um peso. Duas pequenas abas numa haste que balança deixam ela andar só um dente por vez. É o tipo mais antigo de escape de relógio.",
  alt: "Uma roda deitada num eixo em pé, com dentes de serra erguidos ao longo da borda como uma coroa. Uma haste deitada passa logo acima, com duas abas planas penduradas entre os dentes, em lados opostos da roda. Uma barra com um peso em cada ponta fica atravessada numa ponta da haste e a balança de um lado para o outro.",
  parts: {
    wheel: { name: "Coroa", note: "Os dentes ficam em pé ao longo da borda, como as pontas de uma coroa. Um peso, que não aparece, tenta girá-la o tempo todo. Observe o dente vermelho andar um passo de cada vez." },
    verge: { name: "Haste e abas", note: "A haste é chamada de verge. As duas abas, chamadas de palhetas, saem em ângulo uma da outra e seguram os dentes em lados opostos da roda." },
    bar: { name: "Barra oscilante", note: "Uma barra com um peso perto de cada ponta, presa atravessada na haste. Ela faz a haste balançar devagar e com regularidade, como o volante de um relógio de pulso." }
  },
  controls: { r: { label: "Pesos na barra, distância da haste", presets: { 30: "Perto", 60: "Meio", 90: "Longe" } } },
  readouts: { beat: "Batidas", swing: "Balanço" },
  how: [
    "O peso puxa a coroa. Um dente de um lado da roda pressiona uma aba e a empurra para longe. Isso gira a haste, e a aba do outro lado desce entre os dentes de lá.",
    "A primeira aba balança o bastante para o dente dela escapar pela ponta. A roda salta para a frente, mas um dente do outro lado cai logo na segunda aba. Dentes de lados opostos andam em sentidos opostos, então esse dente empurra a haste de volta para o outro lado. A roda até recua um pouco enquanto a haste desacelera. Cada empurrão e escapada é uma batida, e a roda avança um dente a cada duas batidas.",
    "A barra com pesos define a rapidez com que a haste pode balançar. Pesos longe do centro a tornam lenta para começar e parar, então as batidas ficam mais lentas e a roda gira mais devagar. Experimente Perto, depois Longe, e conte as batidas."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown mostra só a roda e a haste com as abas. A barra oscilante com os pesos, os suportes, a base e os tamanhos foram inventados, e o peso que gira a roda foi deixado de fora. O atrito que mantém o balanço regular é um palpite simples.",
  values: { " a min": " por min" },
  text: "Representa um escape de verge. Ao oscilar o fuso, S, a coroa tem um movimento rotativo intermitente."
});
