M507.tr(273, {
  title: "Hastes de junta de joelho",
  lede: "Quatro hastes deslizam em guias, e quatro elos unem as pontas delas num losango. Quando as duas hastes laterais são empurradas uma contra a outra, o losango fica mais alto e afasta a haste de cima e a de baixo. Afastar as hastes laterais faz o contrário.",
  alt: "Um losango de quatro elos. Uma haste desliza numa guia em cada canto: duas hastes na horizontal, à esquerda e à direita, e duas na vertical, em cima e embaixo.",
  parts: {
    side: { name: "Hastes laterais", note: "As hastes da esquerda e da direita. Elas deslizam na horizontal em suas guias e são as que recebem o empurrão." },
    upright: { name: "Hastes de cima e de baixo", note: "Elas deslizam para cima e para baixo. Se afastam quando as hastes laterais se aproximam." },
    link: { name: "Elos", note: "Quatro barras do mesmo comprimento que unem as pontas das hastes num losango." },
    pin: { name: "Pinos", note: "As quatro juntas. Observe: cada uma desliza em linha reta, na guia da sua haste." }
  },
  controls: { shape: { label: "Forma do losango", options: { "54": "Alto", "45": "Quadrado", "36": "Largo" } } },
  speed: { label: "Empurrões", unit: " por min" },
  readouts: { s: "Vão dos lados", u: "Vão de cima" },
  how: [
    "Os quatro elos têm o mesmo comprimento, então os cantos sempre formam um losango. Os cantos dos lados só podem andar para a esquerda e para a direita. Os cantos de cima e de baixo só podem subir e descer.",
    "Se os cantos dos lados se aproximam, o losango precisa ficar mais alto. Então os cantos de cima e de baixo se afastam. O contrário também vale. A distância andada nem sempre é igual. Num losango alto, os cantos de cima e de baixo andam menos que os dos lados.",
    "Experimente as três formas de losango. No quadrado, os dois pares de hastes andam a mesma distância. Nos outros, observe qual par anda mais."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. As guias, o suporte em forma de cruz atrás delas, o comprimento das hastes e o quanto elas empurram foram inventados. Os elos são desenhados em duas camadas para poderem se cruzar em cada pino.",
  values: {},
  text: "Movimento retilíneo em movimento retilíneo. Quando as hastes A e B são aproximadas, as hastes C e D são empurradas para mais longe uma da outra, e vice-versa."
});
