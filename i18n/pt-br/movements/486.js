M507.tr(486, {
  title: "Moinho de vento vertical",
  lede: "Um moinho que gira deitado, como um carrossel, num eixo na vertical. Suas pás balançam em pinos, então pegam o vento de um lado e voltam por ele de lado, só com a borda, do outro.",
  alt: "Visto de cima: seis braços num eixo quadrado na vertical. Na ponta de cada braço, uma pá plana pende de um pino. Riscos mostram o vento soprando para o alto da imagem.",
  parts: {
    sails: { name: "Pás", note: "Tábuas planas que balançam em pinos na vertical. Cada uma vira a face ou a borda para o vento." },
    arms: { name: "Braços", note: "Seis braços, em cima e embaixo, que seguram os pinos das pás. Observe o braço com a listra vermelha." },
    shaft: { name: "Eixo", note: "Um eixo quadrado na vertical preso aos braços. Embaixo, ele acionaria as máquinas do moinho." }
  },
  controls: { mode: { label: "Pás", options: { pivot: "Articuladas", fixed: "Fixas" } } },
  readouts: { r: "Moinho", s: "Pá do braço vermelho" },
  speed: { label: "Vento", unit: " de 30" },
  how: [
    "O vento sopra para o alto da imagem. Na direita, as pás se movem no mesmo sentido do vento. Elas ficam de frente para ele, então ele as empurra, como uma mão empurrando uma porta.",
    "Na esquerda, as pás voltam contra o vento. Aqui cada pá fica de lado, com a borda para a frente, e passa pelo ar quase sem receber empurrão. O empurrão da direita é bem maior que o da esquerda, então o moinho continua girando.",
    "Experimente as pás fixas. Agora elas não balançam. As pás da esquerda são empurradas para trás com a mesma força com que as da direita são empurradas para a frente, e o moinho para."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Os braços de baixo, a base e os tamanhos foram inventados. Aqui uma regra define o ângulo de cada pá com exatidão. Um moinho de verdade usaria batentes nos braços e deixaria o vento balançar as pás.",
  values: { "Fixed": "Fixa", "Face on": "De frente", "Edge on": "De lado", "Swinging": "Balançando" },
  text: "Planta de um moinho de vento vertical. As pás são articuladas de modo a apresentar suas bordas ao voltarem em direção ao vento, mas a apresentar suas faces à ação do vento, cuja direção se supõe ser a indicada pela seta."
});
