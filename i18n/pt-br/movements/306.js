M507.tr(306, {
  title: "Escape de três pernas",
  lede: "Um peso tenta girar uma roda com apenas três dentes. A roda fica numa abertura cortada numa placa do pêndulo. Dois degraus na borda da abertura se revezam para parar um dente, e a roda anda um sexto de volta a cada oscilação.",
  alt: "Uma placa larga e chata com uma abertura comprida cortada nela, mais larga em cima à esquerda e embaixo à direita. Dentro da abertura há uma rodinha com três pernas curvas. A ponta de uma perna toca um pequeno degrau na borda de cima da abertura. A placa está presa atravessada em duas barras em pé de um pêndulo que pende de um pino no alto.",
  parts: {
    wheel: { name: "Roda de escape", note: "Um peso, que não aparece, tenta girá-la no sentido horário. Ela tem três pernas com pontas afiadas. Observe a perna vermelha." },
    plate: { name: "Placa com palhetas", note: "Uma placa parafusada no pêndulo. A borda da abertura tem um pequeno degrau em cima e outro embaixo. Esses degraus são as palhetas. As pernas da roda descansam nelas e as empurram." },
    pend: { name: "Pêndulo", note: "Duas barras que pendem de um pino e carregam a placa, com um peso pesado embaixo. O comprimento dele define a rapidez com que balança." }
  },
  controls: { len: { label: "Comprimento do pêndulo", presets: { "345": "Curto", "385": "Médio", "425": "Longo" } } },
  readouts: { beat: "Batidas", swing: "Balanço" },
  how: [
    "A roda tenta girar no sentido horário. Uma perna sobe pela esquerda e a ponta dela encontra, por baixo, a borda curva da palheta de cima. Ela descansa ali e a roda fica parada. Essa borda é parte de um círculo em volta do pino do pêndulo, então a placa pode deslizar pela ponta sem mover a roda.",
    "Quando o pêndulo balança para a direita, a quina da palheta escorrega para fora da ponta. A perna fica livre e bate no lado em pé do degrau. Agora ela empurra a placa para a direita, o mesmo lado para onde o pêndulo já vai. Esse empurrão mantém o pêndulo balançando. Quando a ponta escapa por baixo da quina, a perna seguinte cai na palheta de baixo. Na oscilação de volta acontece o mesmo embaixo, com o empurrão para a esquerda.",
    "O pêndulo marca o ritmo. Um pêndulo longo balança mais devagar, então as batidas ficam mais espaçadas. Experimente Curto, depois Longo, e conte as batidas."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. O alto do pêndulo, o peso, a placa de trás e as medidas foram inventados. O pêndulo aqui é bem mais curto do que um de verdade, então as bordas de repouso da abertura são nitidamente curvas e a oscilação é larga. No desenho elas parecem retas. O peso que gira a roda foi deixado de fora e a força dele é considerada constante. As pernas deslizam nas palhetas sem atrito, e só o pêndulo e a roda são um pouco freados.",
  values: { " a min": " por min" },
  text: "Escape de pêndulo de três pernas. As palhetas são formadas numa abertura de uma placa presa ao pêndulo, e os três dentes da roda de escape atuam alternadamente nas palhetas de cima e de baixo. Um dente é mostrado em ação na palheta de cima."
});
