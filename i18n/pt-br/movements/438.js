M507.tr(438, {
  title: "Moinho de Barker",
  lede: "A água despejada num funil desce por um eixo oco na vertical e sai pelas pontas de braços dobrados. Quando os jatos saem para um lado, o eixo inteiro é empurrado para o outro e gira. Ele transforma água que cai de uma altura num eixo que gira.",
  alt: "Um eixo oco na vertical com um funil em cima e quatro braços dobrados perto do fundo, apoiado num bloco. Um suporte preso a uma parede o mantém firme. A água cai no funil e jorra das pontas dos braços.",
  parts: {
    funnel: { name: "Funil", note: "Pega a água e a manda para baixo, para dentro do eixo. Gira com o eixo." },
    shaft: { name: "Eixo oco", note: "Um cano na vertical que se apoia numa ponta embaixo, e por isso gira fácil. Observe a faixa vermelha para ver o giro." },
    arms: { name: "Braços dobrados", note: "Canos que levam a água para fora, de lado. Cada um termina numa curva que faz o jato sair ao longo do círculo, e não reto para fora." }
  },
  controls: { flow: { label: "Água despejada", presets: { 1: "Um fio", 3: "Constante", 5: "Cheia" } } },
  readouts: { q: "Água", w: "Eixo" },
  how: [
    "A água despejada no funil cai pelo eixo oco e entra em quatro braços. Na ponta de cada braço o cano se dobra, então a água jorra de lado, ao longo do círculo.",
    "A água é empurrada para um lado, então empurra o braço para o outro. Isso se chama reação. Cada um dos quatro braços é empurrado em sentido contrário ao do seu jato, e o eixo gira na sua ponta.",
    "Mais água quer dizer jatos mais fortes e giro mais rápido. Experimente um fio, depois uma vazão cheia, e compare quão rápido a faixa vermelha dá voltas."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. A parede, o suporte dela, o bloco sob o eixo e a calha foram inventados para o moinho ficar de pé. As gotas de água são pontos simples que caem com o próprio peso. O modo como o eixo ganha velocidade foi simplificado: o empurrão dos jatos é equilibrado por um pequeno arrasto.",
  text: "Moinho de Barker, ou de reação. O movimento de rotação do eixo oco central é obtido pela reação da água que escapa nas pontas dos seus braços, sendo a rotação em sentido contrário ao da saída."
});
