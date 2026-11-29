M507.tr(464, {
  title: "Fonte de Hero",
  lede: "A água despejada no vaso de cima desce por um cano até o vaso de baixo. Ela comprime o ar ali, e o ar comprimido empurra a água do vaso do meio. A água sobe por um tubo como um jato.",
  alt: "Uma fonte em corte. Um vaso largo em cima fica sobre uma tigela redonda no meio e uma base comprida. Um cano alto, à direita, liga o vaso de cima à base. Um cano fino, à esquerda, liga a base à tigela. Um tubo de jato sai da tigela, sobe pelo vaso de cima e espirra água.",
  parts: {
    upper: { name: "Vaso de cima", note: "O tanque aberto onde você despeja a água. O jato cai de volta nele." },
    middle: { name: "Tigela do meio", note: "Fechada, e cheia de água no começo. O ar comprimido empurra a água dela pelo tubo de jato." },
    lower: { name: "Vaso de baixo", note: "Fechado. A água de cima o enche por baixo e comprime o ar acima dela." },
    pipes: { name: "Canos", note: "O cano largo da direita leva água para baixo. O cano fino da esquerda leva só ar. O cano alto do meio é o tubo de jato." }
  },
  controls: { jet: { label: "Tubo de jato", options: { short: "Curto", tall: "Alto" } } },
  speed: { label: "Despejo", unit: " copos/min" },
  closed: "Vasos",
  readouts: { p: "Pressão do ar", j: "Altura do jato", m: "Tigela do meio" },
  how: [
    "A água despejada no vaso de cima desce pelo cano largo até o vaso de baixo. A água sobe ali e comprime o ar acima dela. Esse ar não consegue escapar. Ele sobe pelo cano fino até a tigela do meio.",
    "O ar comprimido empurra para baixo a água da tigela do meio. A única saída é para cima, pelo tubo de jato, então a água esguicha acima do vaso de cima. Ela cai de volta nele e desce de novo. O jato só consegue subir mais ou menos até a altura do nível da água acima do vaso de baixo.",
    "Experimente o tubo de jato Curto, depois o Alto. Um tubo alto precisa de mais pressão, então o jato começa mais tarde e fica mais baixo. Escolha Fechados para ver a fonte como ela é por fora."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown, que é um corte. Os tamanhos, o despejo e o modo como o ar se comprime foram simplificados e inventados, com a pressão calculada a partir do espaço que o ar tem. Quando a tigela do meio esvazia, o modelo a enche de novo e recomeça.",
  values: { " bar": " bar", " cm": " cm", " %": " %" },
  keep: ["bar"],
  text: "Fonte de Hiero. A água despejada no vaso de cima desce pelo tubo da direita até o de baixo; estando também cheio o vaso intermediário, e despejando-se mais água no de cima, o ar confinado nas cavidades acima da água nos vasos de baixo e intermediário e no tubo de comunicação da esquerda, sendo comprimido, impele por sua força elástica um jato pelo tubo central."
});
