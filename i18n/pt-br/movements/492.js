M507.tr(492, {
  title: "Gancho de soltar bote",
  lede: "Um bote fica pendurado em cordas por um gancho que não se solta enquanto o bote está no alto. Um puxão numa corda fina gira uma alavanca, e o gancho solta de uma vez. O bote cai na água, livre das cordas.",
  alt: "Um suporte de metal na vertical com um braço curto e torto articulado no alto. O gancho de uma talha de cordas, lá em cima, segura um pino na ponta do braço. Uma alavanca curva gira no meio do suporte. A ponta de cima dela fica no caminho do pino, e uma corda fina está amarrada na ponta de baixo.",
  parts: {
    standard: { name: "Suporte", note: "O poste na vertical, aparafusado no bote. O braço e a alavanca são presos a ele por pinos." },
    tongue: { name: "Lingueta", note: "Um braço torto articulado no alto do suporte. A talha puxa a ponta dele para cima. Observe o pino vermelho." },
    lever: { name: "Alavanca e corda", note: "Gira no meio do suporte. A ponta de cima fica no caminho do pino. A corda fina na ponta de baixo é puxada para soltar." },
    hook: { name: "Gancho da talha", note: "O gancho das cordas que seguram o bote no alto. Ele fica onde está, e o bote cai para longe dele." }
  },
  controls: { pull: { label: "Puxar a corda", options: { full: "Até o fim", part: "Um pouco" } } },
  speed: { label: "Velocidade", unit: " ciclos por min" },
  readouts: { lever: "Alavanca", boat: "Bote" },
  how: [
    "O bote fica pendurado no gancho pelo pino. O pino está na ponta da lingueta, e a talha a puxa para cima. A lingueta quer subir, mas a ponta de cima da alavanca está no caminho. Então o pino não consegue sair do gancho.",
    "Puxe a corda fina e a alavanca gira no meio do suporte. A ponta de cima dela balança para baixo e sai de perto do pino. Agora nada segura a lingueta. A puxada da talha a faz subir, e o pino escorrega para fora do gancho. O bote cai, longe das cordas.",
    "Experimente puxar só um pouco. A alavanca se move, mas a ponta de cima ainda está no caminho, então o bote continua no gancho. Depois puxe até o fim e veja quanto a alavanca precisa girar até o bote ser solto."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown mostra um olhal na alavanca por onde a lingueta passa. Aqui o olhal é desenhado como um batente redondo que fica no caminho de um pino na lingueta, para que se possa ver a soltura. A lingueta foi feita um pouco mais comprida, e a ponta dela mais baixa que no desenho, para o pino poder passar sem tocar o gancho. O gancho é mostrado como um copo largo e aberto. As cordas da talha, a viga acima delas, o formato da alavanca e a corda foram inventados. O bote não foi desenhado. Ele seria preso embaixo do suporte, então cai junto com ele.",
  values: { "free": "solto", "letting go": "soltando", "held": "preso" },
  text: "Gancho de soltar bote (de Brown & Level). O suporte na vertical é preso ao bote, e a lingueta articulada em sua extremidade superior entra num olhal na alavanca, que trabalha num apoio no meio do suporte. Um aparelho semelhante é aplicado em cada extremidade do bote. Os ganchos das talhas engatam nas linguetas, que ficam seguras até que se deseje soltar o bote; então uma corda presa à extremidade inferior de cada alavanca é puxada numa direção tal que faz o olhal da extremidade superior da alavanca sair da lingueta, que, ficando então livre, escorrega para fora do gancho da talha e solta o bote."
});
