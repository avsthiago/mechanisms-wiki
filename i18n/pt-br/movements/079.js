M507.tr(79, {
  title: "Duas linguetas em braços oscilantes",
  lede: "Uma haste desliza para a frente e para trás, e uma roda dentada gira para um lado sem parar por muito tempo. Dois braços dividem o trabalho. Um empurra a roda enquanto o outro volta para pegar de novo.",
  alt: "Uma roda grande com um anel de dentes inclinados na face da frente. Dois braços balançam no eixo da roda, um em cima e outro embaixo. Cada braço leva um pequeno dedo que descansa nos dentes. Duas bielas ligam as pontas dos braços a uma haste deslizante, à direita.",
  parts: {
    rod: { name: "Haste deslizante", note: "Desliza para a esquerda e para a direita entre dois roletes. A ponta dela liga as duas bielas." },
    wheel: { name: "Roda de catraca", note: "Os dentes saem da face da frente, cada um com uma rampa e uma parte de trás íngreme. Observe a faixa vermelha: ela só gira para um lado." },
    pawl: { name: "Linguetas", note: "Uma lingueta é um pequeno dedo que descansa nos dentes. Ela empurra uma face íngreme num sentido e sobe pelas rampas no outro. Fica vermelha enquanto empurra." },
    arms: { name: "Braços oscilantes", note: "Dois braços que balançam soltos no eixo da roda. Cada um leva uma lingueta perto da ponta." },
    links: { name: "Bielas", note: "Ligam a haste às pontas dos braços. Quando a haste vai para a direita, elas puxam os braços um para o outro. Quando vai para a esquerda, os afastam." }
  },
  controls: { stroke: { label: "Curso da haste", presets: { "12": "Mínimo", "36": "Curto", "80": "Longo" } } },
  speed: { label: "Velocidade da haste", unit: " por min" },
  readouts: { in: "Haste", out: "Roda" },
  how: [
    "A haste desliza para a direita. As duas bielas puxam as pontas dos braços. O braço de cima gira para baixo e o de baixo gira para cima. A lingueta de cima pega a face íngreme de um dente e empurra a roda. A lingueta de baixo desliza de volta pelas rampas e estala sobre elas.",
    "Depois a haste desliza para a esquerda. Agora os braços se afastam. A lingueta de baixo pega um dente e empurra, e a de cima desliza de volta. Assim, cada lingueta empurra num curso e descansa no outro. A roda gira para o mesmo lado o tempo todo, com só uma pequena pausa quando a haste muda de sentido.",
    "Observe qual lingueta fica vermelha. Experimente Mínimo. Os braços balançam menos que um dente, então as linguetas nunca chegam a um dente novo e a roda fica parada. Depois experimente Curto e Longo, e conte os dentes que passam em cada curso."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Os roletes que guiam a haste, a placa em pé, o suporte, o formato das linguetas e o número de dentes foram inventados. Uma roda de verdade ainda giraria um pouco entre os empurrões. Aqui ela para na hora.",
  values: { " turns": " voltas" },
  text: "O movimento retilíneo alternado da haste B produz um movimento rotativo quase contínuo da roda de face de catraca A, por meio das linguetas presas às extremidades dos braços radiais oscilantes C, C."
});
