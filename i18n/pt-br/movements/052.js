M507.tr(52, {
  title: "Embreagem de pinos",
  lede: "Dois discos ficam frente a frente em dois eixos. Um tem dois pinos saindo, o outro tem dois furos. Junte-os e os pinos caem nos furos, e os dois eixos giram como um só.",
  alt: "Um disco com dois pinos curtos na face, preso a um eixo que gira. Um segundo disco com dois furos desliza ao longo de outro eixo, movido por uma alavanca dobrada embaixo. Um acoplamento fica na ponta de longe.",
  parts: {
    drive: { name: "Disco de pinos", note: "Preso ao eixo motor, que nunca para. Dois pinos curtos saem da face dele." },
    clutch: { name: "Disco deslizante", note: "Tem dois furos que combinam com os pinos. Desliza no eixo movido numa chaveta comprida, então sempre gira com esse eixo." },
    out: { name: "Eixo movido", note: "Começa e para junto com o disco deslizante. A ponta dele gira livre num furo do disco de pinos. Observe a faixa escura." },
    lever: { name: "Alavanca", note: "Empurra o disco deslizante contra o disco de pinos ou o puxa para longe. Um anel numa ranhura deixa o disco girar enquanto a alavanca o segura." }
  },
  controls: { clutch: { label: "Embreagem", options: { in: "Engatada", out: "Desengatada" } } },
  readouts: { in: "Eixo motor", out: "Eixo movido" },
  how: [
    "O disco de pinos gira o tempo todo. O disco deslizante está um pouco afastado, então o eixo movido fica parado. Nada se toca.",
    "Empurre o disco deslizante e ele encontra as pontas dos pinos. Ele precisa esperar os furos dele chegarem aos pinos. Aí os pinos entram e os dois discos ficam travados. O eixo movido salta direto para a mesma velocidade.",
    "Experimente Engatada e conte quanto tempo o disco espera. Com só dois pinos, ele pode esperar até meia volta. Depois experimente Desengatada e observe o eixo ir parando."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Os tamanhos, os suportes e o cabo da alavanca foram inventados. Brown não mostra onde os dois eixos se encontram; aqui a ponta do eixo movido gira num furo do disco de pinos. O acoplamento na ponta direita do eixo movido foi copiado do desenho; ele ligaria o eixo ao seguinte.",
  values: {},
  text: "Outro tipo de caixa de embreagem. O disco da direita tem dois furos, correspondentes aos pinos fixados no outro disco; e, sendo pressionado contra ele, os pinos entram nos furos, e os dois discos giram juntos."
});
