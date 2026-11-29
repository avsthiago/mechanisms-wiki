M507.tr(353, {
  title: "Martelo de báscula como alavanca interfixa",
  lede: "Uma roda com ressaltos pontudos gira ao lado da ponta curta de uma alavanca comprida. Cada ressalto empurra a ponta curta para baixo, então a pesada cabeça do martelo, na outra ponta, sobe. Quando o ressalto escapa, a cabeça cai sobre a bigorna.",
  alt: "Um braço comprido de madeira se apoia num pivô no meio. Um bloco pesado fica na ponta esquerda, acima de uma bigorna. A ponta direita, curta, toca uma roda com quatro ressaltos pontudos que fica sobre uma coluna.",
  parts: {
    wheel: { name: "Roda de ressaltos", note: "Uma roda com ressaltos pontudos em volta da borda. Ela gira o tempo todo. Cada ressalto empurra a ponta curta do braço para baixo." },
    helve: { name: "Braço oscilante", note: "O braço comprido, chamado cabo. O pivô fica entre as duas pontas, então empurrar uma para baixo levanta a outra." },
    head: { name: "Cabeça do martelo", note: "O bloco pesado na ponta comprida. Observe como sobe devagar e cai depressa." },
    pivot: { name: "Pivô", note: "O pino em que o braço balança. Ele fica parado." },
    anvil: { name: "Bigorna", note: "O bloco que a cabeça bate. Ele não se mexe." }
  },
  controls: { n: { label: "Ressaltos na roda", options: { 2: "2 ressaltos", 4: "4 ressaltos", 6: "6 ressaltos" } } },
  speed: { label: "Velocidade" },
  readouts: { h: "Cabeça levantada", b: "Golpes" },
  how: [
    "A roda gira. Um ressalto encontra a ponta curta do braço e a empurra para baixo. Como o pivô fica entre as pontas, a ponta comprida, com a cabeça pesada, sobe.",
    "O ressalto só alcança até certo ponto. Quando a ponta dele escorrega para além da ponta do braço, nada segura o braço no alto. A cabeça cai pelo próprio peso e bate na bigorna. Pouco depois chega o ressalto seguinte.",
    "A ponta comprida anda muito mais que a curta. Um empurrão pequeno na ponta curta dá um grande balanço da cabeça. Experimente 2 ressaltos, depois 6, e conte os golpes a cada volta da roda."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. As colunas que seguram o pivô e a roda, a base, o formato da bigorna e todos os tamanhos foram inventados. Os ressaltos são desenhados como simples pontas. A cabeça cai só pelo próprio peso e quica um pouco na bigorna. A escolha de 2 ou 6 ressaltos foi acrescentada para comparação.",
  text: "Uma modificação do martelo de báscula, ilustrado pelo 74. Neste, o cabo do martelo é uma alavanca de primeira ordem. No 74 ele é uma alavanca de terceira ordem."
});
