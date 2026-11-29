M507.tr(286, {
  title: "Dedo e alçador",
  lede: "Um eixo balança de um lado para o outro. Um braço curvo nele, chamado dedo, empurra para cima um alçador chato preso a uma haste em pé. A haste levanta uma válvula de uma máquina a vapor e a deixa cair quando o dedo volta.",
  alt: "Um braço curvo num eixo redondo vai para a esquerda sob um alçador comprido e chato. O alçador está preso a uma haste em pé, à direita, com uma pequena válvula na ponta de baixo.",
  parts: {
    toe: { name: "Dedo e eixo oscilante", note: "Um braço curvo num eixo que balança de um lado para o outro. Ele é quem move tudo. A ponta dele empurra o alçador para cima." },
    lifter: { name: "Alçador", note: "Um braço comprido com a parte de baixo plana, preso à haste. O dedo o empurra." },
    rod: { name: "Haste de levantar", note: "Uma haste em pé presa por uma guia, então só pode subir e descer." },
    valve: { name: "Válvula", note: "Um disco na ponta de baixo da haste. Ela fecha a abertura que fica embaixo. Observe-a se soltar." }
  },
  controls: { a: { label: "Balanço do eixo oscilante", unit: " graus", presets: { "8": "Pequeno", "13": "Médio", "18": "Grande" } } },
  speed: { label: "Velocidade do balanço", unit: " balanços/min" },
  readouts: { a: "Eixo oscilante", l: "Válvula levantada", s: "Dedo desliza" },
  how: [
    "O eixo gira um pouco, e o dedo curvo gira com ele. A ponta do dedo sobe e empurra a parte de baixo, plana, do alçador. O alçador, a haste e a válvula sobem juntos.",
    "A ponta do dedo anda numa curva, mas o alçador só pode subir em linha reta. Então a ponta também desliza para o lado ao longo do alçador enquanto ele sobe, por um trecho curto. A guia mantém a haste em pé. Quando o eixo volta, o peso da válvula traz o alçador de novo para baixo, sobre o dedo.",
    "Experimente um balanço pequeno do eixo oscilante e depois um grande. Observe a válvula se soltar da sede. Compare até onde ela sobe e quanto o dedo desliza."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown mostra só o dedo, o alçador e a haste. A válvula e a sede dela, a guia, o mancal, a base e todos os tamanhos foram inventados. Supõe-se que o peso da válvula mantém o alçador apoiado no dedo.",
  values: {},
  text: "Dedo e alçador para acionar válvulas de cogumelo em máquinas a vapor. O dedo curvo no eixo oscilante atua sobre o alçador preso à haste de levantar, para erguer a válvula."
});
