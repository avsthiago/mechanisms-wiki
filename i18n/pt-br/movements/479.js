M507.tr(479, {
  title: "Gasômetro",
  lede: "Um copo grande, virado de cabeça para baixo, flutua num tanque de água e guarda gás. Quando o gás entra, o copo sobe. Quando o gás sai, ele desce. Pesos em cordas carregam parte do peso do copo e decidem o quanto o gás é comprimido.",
  alt: "Um sino em forma de cúpula, aberto embaixo, fica num tanque de água cortado para mostrar o interior. Duas cordas vão do sino, sobem por duas polias e chegam a duas bolas pesadas. Dois canos finos sobem pelo fundo do tanque até dentro do sino.",
  parts: {
    bell: { name: "Sino", note: "Um copo virado, sem fundo. A borda dele fica debaixo da água, então o gás não escapa. Observe a faixa vermelha subir e descer." },
    weights: { name: "Contrapesos", note: "Duas bolas pesadas em cordas. Seguram parte do peso do sino, não tudo." },
    ropes: { name: "Cordas e polias", note: "Cada corda vai do sino, passa por uma polia e chega a uma bola. Quando o sino sobe, as bolas descem." },
    pipes: { name: "Canos de gás", note: "Um cano traz o gás e o outro o leva embora. Os dois terminam acima da água, dentro do sino." }
  },
  controls: { cw: { label: "Contrapesos", options: { small: "Pequenos", mid: "Médios", large: "Grandes" } } },
  readouts: { g: "Vazão", v: "Gás", p: "Empurrão" },
  closed: "Tanque",
  how: [
    "O gás entra no sino por um cano. O sino não tem fundo, então o gás empurra o teto para cima e o sino sobe. Quando o gás sai pelo outro cano, o sino desce. A água veda a borda em qualquer posição.",
    "Olhe a água dentro do sino. Ela fica mais baixa que a água de fora. O gás precisa empurrar a água para baixo para abrir espaço, e a diferença mostra o quanto o gás é comprimido. Essa compressão é o peso que o gás carrega, espalhado pelo teto.",
    "As bolas tiram peso do gás. Experimente bolas pequenas, depois grandes. Com bolas grandes o sino fica mais leve, a compressão é mais suave e a água dentro fica quase no mesmo nível da de fora. Escolha Fechado para ver o gasômetro como ele é por fora."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. O tanque é redondo e cortado na frente para você ver dentro. Os suportes das polias, os tamanhos, o comprimento das cordas e os três tamanhos de bola foram inventados. O nível da água de fora é mantido constante, e os pontos de gás só mostram quanto gás há no sino.",
  values: { "In": "Entrando", "Out": "Saindo", "Still": "Parado", " %": " %", " mm": " mm" },
  text: "Gasômetro. O vaso de fundo aberto, A, é colocado no tanque, B, de água, e parcialmente contrabalançado por pesos, C, C. O gás entra no gasômetro por um dos dois canos inseridos pelo fundo do tanque e sai por outro. À medida que o gás entra, o vaso, A, sobe, e vice-versa. A pressão é regulada acrescentando ou reduzindo os pesos, C, C."
});
