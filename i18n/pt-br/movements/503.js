M507.tr(503, {
  title: "Trem epicicloidal cônico simples",
  lede: "Duas engrenagens cônicas ficam de frente uma para a outra num eixo, com uma terceira engrenagem entre elas, num braço. O braço sempre gira na média das velocidades das duas engrenagens. Os eixos dos carros usam a mesma ideia para deixar as duas rodas girarem em velocidades diferentes numa curva.",
  alt: "Um eixo na vertical com uma engrenagem cônica grande perto do alto, voltada para baixo, e outra perto da base, voltada para cima. As duas são soltas no eixo. Entre elas, um braço sai de lado do eixo e leva uma engrenagem cônica menor que engrena com as duas.",
  parts: {
    top: { name: "Engrenagem de cima", note: "Solta no eixo. A velocidade dela é definida pelo controle de velocidade. O pino nas costas dela mostra que ela está girando." },
    bottom: { name: "Engrenagem de baixo", note: "Também solta no eixo. O controle define se ela fica parada ou gira a favor ou contra a engrenagem de cima." },
    side: { name: "Engrenagem lateral", note: "Gira livre no braço e toca as duas engrenagens grandes. Ela só gira no braço quando as duas engrenagens grandes se movem de modo diferente." },
    arm: { name: "Braço e eixo", note: "O braço é preso ao eixo na vertical, então os dois giram juntos. Observe a porca vermelha na ponta do braço." }
  },
  controls: { bottom: { label: "Engrenagem de baixo", options: { held: "Parada", same: "No mesmo sentido da de cima", other: "No sentido contrário" } } },
  readouts: { t: "Engrenagem de cima", b: "Engrenagem de baixo", a: "Braço" },
  speed: { label: "Velocidade da engrenagem de cima" },
  how: [
    "A engrenagem de cima gira e a de baixo é mantida parada. A engrenagem lateral fica espremida entre elas. Ela rola na engrenagem parada e é empurrada pela que se move, então viaja em volta e leva o braço junto.",
    "Uma engrenagem que rola anda para a frente na metade da velocidade da borda de cima dela. Do mesmo jeito, o braço gira na metade da velocidade da engrenagem de cima. Em geral, a velocidade do braço fica no meio das velocidades das duas engrenagens grandes.",
    "Experimente No mesmo sentido da de cima. Agora as duas engrenagens concordam, então a engrenagem lateral para de girar e tudo gira junto. Depois experimente No sentido contrário. As duas velocidades se cancelam, o braço fica parado e a engrenagem lateral só gira nele."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown não mostra o que gira as duas engrenagens grandes; aqui elas simplesmente giram nas velocidades que você escolhe. O degrau onde o eixo se apoia, a base, as arruelas, os pinos nas engrenagens, os tamanhos e o número de dentes foram inventados.",
  values: {},
  text: "Uma forma muito simples do trem epicicloidal, em que F, G, é o braço, preso ao eixo central, A, no qual estão ajustadas soltas as rodas cônicas, C, D. O braço é formado como um eixo para a roda cônica, B, que é ajustada para girar livremente sobre ele. Pode-se dar movimento às duas rodas, C, D, a fim de produzir movimento resultante do braço, ou então ao braço e a uma das ditas rodas, a fim de produzir movimento resultante da outra roda."
});
