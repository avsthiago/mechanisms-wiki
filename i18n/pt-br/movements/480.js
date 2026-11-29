M507.tr(480, {
  title: "Gasômetro com tubo guia",
  lede: "Um sino flutuante guarda gás sobre a água, subindo quando o gás entra e descendo quando ele sai. Um tubo preso ao sino desliza sobre um tubo fixo no tanque. O tubo fixo mantém o sino reto e em pé, então ele não consegue inclinar nem emperrar.",
  alt: "Um sino em forma de cúpula, aberto embaixo, fica num tanque redondo de água cortado para mostrar o interior. Um tubo alto e fino fica no meio do tanque e atravessa o teto do sino. Um tubo mais largo pende do teto em volta dele. Dois canos finos de gás sobem do fundo, um de cada lado.",
  parts: {
    bell: { name: "Sino e seu tubo", note: "Um copo virado, sem fundo, com um tubo curto ligado ao teto que desliza para baixo sobre o tubo fixo. Observe a faixa vermelha subir e descer." },
    post: { name: "Tubo fixo", note: "Preso ao fundo do tanque. Fica parado e guia o sino, como um trilho." },
    pipes: { name: "Canos de gás", note: "Um cano traz o gás e o outro o leva embora. Os dois terminam acima da água, dentro do sino." }
  },
  controls: { ld: { label: "Peso do sino", options: { light: "Leve", mid: "Médio", heavy: "Pesado" } } },
  readouts: { g: "Vazão", v: "Gás", p: "Empurrão" },
  closed: "Tanque",
  how: [
    "O gás entra no sino por um cano, então o sino sobe. Quando o gás sai pelo outro cano, o sino desce. A borda aberta dele sempre fica debaixo da água, que veda o gás lá dentro.",
    "O sino não tem pesos, então o próprio peso dele comprime o gás. Olhe a água dentro do sino. Ela fica mais baixa que a água de fora, e a diferença mostra a compressão. Um canal estreito entre os dois tubos mantém a água no nível de fora.",
    "O tubo do sino desliza no tubo fixo, então o sino só consegue se mover reto para cima e para baixo. Experimente um sino leve, depois um pesado. O sino pesado comprime mais o gás e empurra para baixo a água de dentro. Escolha Fechado para ver o gasômetro como ele é por fora."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. O tanque é redondo e cortado na frente para você ver dentro. Os tamanhos, a folga entre os dois tubos e os três pesos do sino foram inventados. A água de fora é mantida num só nível, e os pontos de gás só mostram quanto gás há no sino.",
  values: { "In": "Entrando", "Out": "Saindo", "Still": "Parado", " %": " %", " mm": " mm" },
  text: "Outro tipo de gasômetro. O vaso, A, tem permanentemente preso dentro de si um tubo central, a, que desliza sobre um tubo fixo, b, no centro do tanque."
});
