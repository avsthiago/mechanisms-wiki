M507.tr(498, {
  title: "Manômetro de sifão",
  lede: "Um tubo de vidro em U, com mercúrio na curva, mede a pressão do vapor. O vapor empurra o mercúrio para baixo de um lado e para cima do outro. A diferença de altura mostra com que força o vapor empurra.",
  alt: "Um tubo de vidro em U, alto. A perna da esquerda é ligada no alto a um cano com uma torneira que vem de uma caldeira. A perna da direita é aberta no alto e tem uma escala ao lado. O mercúrio enche a curva e fica mais alto na perna da direita do que na da esquerda.",
  parts: {
    tube: { name: "Tubo de vidro", note: "Um tubo dobrado em U. O lado esquerdo é ligado ao cano de vapor e o lado direito é aberto para o ar." },
    mercury: { name: "Mercúrio", note: "Um metal líquido, mais de treze vezes mais pesado que a água. Observe as duas superfícies dele se moverem." },
    pipe: { name: "Cano e torneira", note: "Traz o vapor da caldeira até o alto do lado esquerdo. A torneira pode fechá-lo." },
    scale: { name: "Escala", note: "Mostra a pressão do vapor em quilopascals, lida no alto do mercúrio à direita." }
  },
  controls: { p: { label: "Pressão do vapor", unit: " kPa", presets: { "0": "Nenhuma", "20": "Baixa", "40": "Média", "60": "Alta" } } },
  readouts: { p: "Vapor", h: "Diferença de nível" },
  how: [
    "Sem vapor, os dois lados do U guardam o mercúrio na mesma altura. Então o vapor entra pelo alto do lado esquerdo. Ele empurra o mercúrio para baixo ali, e o mercúrio sobe pelo lado direito, que só tem ar em cima.",
    "O mercúrio para quando o peso a mais do lado mais alto equilibra o empurrão do vapor. Quanto mais forte o vapor empurra, maior a diferença de altura. Este é o manômetro mais exato que existe. Mas uma caldeira com dez vezes a pressão do ar precisaria de uma coluna de cerca de 7,6 m de altura, então ele só serve para pressões fracas.",
    "Um lado desce enquanto o outro sobe, então as marcas da escala ficam com metade da distância da altura real. Experimente Nenhuma, depois Alta, e observe as duas superfícies andarem a mesma distância."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. A escala de Brown tem as marcas de 0 a 6; aqui cada marca vale 10 quilopascals, e o modelo é desenhado na metade do tamanho. A tábua, as presilhas, as conexões e o formato da torneira foram inventados. O vapor de verdade viraria água no alto do mercúrio; ele é mostrado como um preenchimento claro.",
  values: {},
  keep: ["kPa"],
  text: "Manômetro de sifão. A parte de baixo do tubo dobrado contém mercúrio. A perna do tubo, junto da qual está marcada a escala, é aberta no alto, e a outra perna é ligada à caldeira a vapor ou a outro aparelho cuja pressão deve ser indicada. A pressão sobre o mercúrio numa das pernas faz com que ele desça nela e suba na outra, até que se estabeleça um equilíbrio entre o peso do mercúrio mais a pressão do vapor numa perna, e o peso do mercúrio mais a pressão da atmosfera na outra. Este é o manômetro mais exato que se conhece; mas, como a alta pressão exige um tubo tão comprido, ele cedeu lugar àqueles que são na prática exatos o bastante e de forma mais cômoda."
});
