M507.tr(488, {
  title: "Hélice",
  lede: "Duas pás torcidas num eixo, na traseira de um barco. Cada pá é um pedaço curto de filete de parafuso. Quando gira, ela se atarraxa para a frente pela água, como um parafuso girando numa porca, e empurra o barco.",
  alt: "Uma hélice com duas pás largas num eixo horizontal, vista de lado. Pontos azuis passam por ela da esquerda para a direita e aceleram atrás dela.",
  parts: {
    blades: { name: "Pás", note: "Duas pás largas, cada uma uma fatia de filete de parafuso. A inclinação delas empurra a água para trás quando giram." },
    hub: { name: "Cubo", note: "A parte grossa que prende as pás ao eixo. Observe a listra vermelha para acompanhá-lo girando." },
    shaft: { name: "Eixo", note: "Sai da traseira do barco. A máquina o faz girar." }
  },
  controls: { pitch: { label: "Passo", options: { "200": "Fino", "330": "Como no desenho", "520": "Grosso" } } },
  readouts: { p: "Avanço por volta", v: "Barco" },
  viewLabels: { side: "De frente" },
  how: [
    "Olhe para uma pá. Ela não é plana, é torcida, como uma volta de parafuso cortada curta. Quando o eixo gira, as faces inclinadas varrem a água e a empurram para trás, para a direita. Observe os pontos acelerarem atrás das pás.",
    "Um parafuso girando numa porca avança um filete a cada volta. A hélice tenta fazer o mesmo na água, então cada volta deveria levar o barco para a frente por uma volta da pá. Essa distância se chama passo. A água cede um pouco, então o barco anda um pouco menos. Essa perda se chama escorregamento.",
    "Experimente um passo grosso. As pás ficam mais inclinadas, então cada volta leva o barco mais longe, mas cada volta dá mais trabalho para a máquina. Um passo fino é fácil de girar, mas leva o barco menos longe. Compare a rapidez com que os pontos vão embora."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Os tamanhos e a curva exata das pás foram inventados. O fluxo usa uma regra simples: a água chega às pás na velocidade do parafuso e sai mais rápida do que chegou. O escorregamento foi fixado em um quarto.",
  values: {},
  text: "Hélice. As pás são seções de um filete de parafuso, e a revolução delas na água tem o mesmo efeito que o funcionamento de um parafuso numa porca, produzindo movimento na direção do eixo e assim impulsionando a embarcação."
});
