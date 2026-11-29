M507.tr(237, {
  title: "Catraca de coroa e lingueta",
  lede: "Uma roda num eixo em pé tem dentes inclinados erguidos ao longo da borda, como uma coroa. Um braço acima dela balança de um lado para o outro e leva uma lingueta que fica pendurada nos dentes. Cada balanço num sentido empurra a roda alguns dentes, e o balanço de volta deixa a lingueta deslizar por cima deles.",
  alt: "Um tambor redondo e largo num eixo em pé, visto de cima e de frente. Dentes inclinados se erguem ao longo da borda. Um braço fino deitado no alto gira na ponta de cima do eixo. Perto da borda, uma pequena placa pende do braço e se apoia entre dois dentes.",
  parts: {
    wheel: { name: "Coroa", note: "Um tambor com dentes inclinados erguidos ao longo da borda. Gira no eixo em pé. Observe a listra vermelha no topo." },
    arm: { name: "Braço oscilante", note: "Uma haste fina que gira no alto do eixo. Balança de um lado para o outro e leva a lingueta." },
    pawl: { name: "Lingueta", note: "Uma pequena placa pendurada no braço. Empurra um dente para um lado e sobe por cima dos dentes no outro. Observe." },
    shaft: { name: "Eixo", note: "O eixo em pé em que a roda está presa. Fica num mancal fixo embaixo." }
  },
  controls: { swing: { label: "Balanço do braço", unit: "°", presets: { 10: "Mínimo", 30: "Médio", 50: "Largo" } } },
  speed: { label: "Balanços", unit: " por min" },
  readouts: { arm: "Braço", wheel: "Roda", teeth: "Avanço" },
  how: [
    "O braço fica deitado sobre a roda e balança de um lado para o outro em volta do eixo. Uma pequena placa chamada de lingueta pende dele e fica no vão entre dois dentes.",
    "Quando o braço balança para um lado, a lingueta empurra o lado íngreme de um dente e leva a roda junto. Quando balança de volta, a lingueta encontra a inclinação do dente seguinte. Ela sobe, desliza por cima e cai no vão seguinte. A roda fica onde está. Então a roda só gira para um lado.",
    "Experimente o balanço Mínimo. A lingueta sobe e desce no mesmo vão e a roda não se move. Depois experimente Médio e Largo, e conte quantos dentes a roda avança a cada balanço."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown mostra a lingueta como uma placa curva presa ao braço. Aqui ela é uma placa plana presa por dobradiça ao braço, para poder subir por cima dos dentes. O próprio peso dela a mantém para baixo. O tambor, o mancal, a base, os tamanhos e o número de dentes foram inventados. Um pouco de atrito no mancal impede a roda de escorregar para trás.",
  values: { " tooth": " dente", " teeth": " dentes" },
  text: "Um movimento circular de vaivém do braço de cima faz a lingueta presa a ele produzir um movimento circular intermitente da catraca de coroa, ou roda de trapos."
});
