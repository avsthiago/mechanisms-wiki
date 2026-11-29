M507.tr(482, {
  title: "Regulador de gás",
  lede: "A pressão na rede de gás da cidade sobe e desce, e o número de lampiões acesos também muda. Este regulador mantém o gás que vai para os bicos numa pressão constante, mesmo assim. Um sino flutuante sente a pressão e move uma válvula pequena.",
  alt: "Uma caixa redonda cortada ao meio, com tampa abaulada. Dentro, um sino grande de boca para baixo tem a borda mergulhada num anel de mercúrio. Uma haste do sino move uma alavanca, e na outra ponta dela há uma pequena válvula em forma de copo sobre a ponta do cano de entrada. A borda recortada da válvula mergulha em seu próprio anel de mercúrio. O cano de saída sai embaixo, à esquerda.",
  parts: {
    bell: { name: "Sino", note: "Um copo grande de boca para baixo. O gás que vai para os bicos o enche e empurra o teto para cima. A borda mergulha no mercúrio, então nenhum gás vaza em volta." },
    valve: { name: "Válvula", note: "Um copo pequeno de boca para baixo sobre a ponta do cano de entrada. O gás escapa por recortes na borda, logo acima do mercúrio. Quando ela é empurrada para baixo, os recortes afundam e deixam passar menos gás." },
    lever: { name: "Alavanca", note: "Balança sobre um suporte. Quando o sino sobe, ela empurra a válvula para baixo." },
    mercury: { name: "Mercúrio", note: "Um metal líquido e pesado, em dois anéis. Ele veda as bordas do sino e da válvula e ainda deixa as duas subirem e descerem." }
  },
  controls: { n: { label: "Bicos acesos" } },
  readouts: { m: "Rede", o: "Bicos", v: "Válvula" },
  speed: { label: "Oscilações da rede", unit: " /min" },
  closed: "Caixa",
  how: [
    "O gás da rede sobe pelo cano da direita e sai pelos recortes da válvula pequena. Ele enche o espaço debaixo do sino grande e daí sai pelo cano da esquerda, rumo aos bicos. O gás debaixo do sino empurra o teto dele para cima.",
    "Se a pressão sobe, o sino é empurrado para cima. A alavanca então empurra a válvula para baixo, os recortes afundam no mercúrio e passa menos gás. Se a pressão cai, o sino desce e a válvula abre mais. O sino se acomoda onde o gás só consegue sustentar o peso dele, então a pressão que vai para os bicos fica quase igual.",
    "O sino é bem maior que a válvula, então o empurrão no sino vence. Observe a pressão da rede oscilar enquanto a pressão nos bicos quase não muda. Depois acenda 2 bicos, depois 12, e veja quanto a válvula abre. Escolha Fechada para ver o regulador como ele é por fora."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. A caixa é redonda e cortada ao meio para você ver dentro. O suporte da alavanca, os tamanhos, o peso do sino e as pressões foram inventados, e a vista de fora da válvula foi deixada de fora. O mercúrio é desenhado nivelado; num regulador de verdade o gás o empurra um pouco para baixo dentro do sino e da válvula.",
  values: {},
  keep: ["kPa"],
  text: "Regulador de gás (patente de Powers) para igualar o fornecimento de gás a todos os bicos de um edifício ou apartamento, apesar das variações de pressão na rede ou das variações produzidas ao abrir ou fechar o gás para qualquer número de bicos. A válvula reguladora, D, da qual se dá uma vista externa separada, está disposta sobre o cano de entrada, E, e ligada por uma alavanca, d, a um copo invertido, H, cujas bordas inferiores, assim como as da válvula, mergulham em canais que contêm mercúrio. Não há escape de gás em volta do copo, H, mas há entalhes, b, na válvula para permitir que o gás passe sobre a superfície do mercúrio. À medida que a pressão do gás aumenta, ela age sobre a superfície interna do copo, H, que é maior que a da válvula, e o copo é assim levantado, causando um rebaixamento da válvula no mercúrio, contraindo a abertura dos entalhes, b, e diminuindo a quantidade de gás que passa. À medida que a pressão diminui, produz-se um resultado oposto. A saída para os bicos é em F."
});
