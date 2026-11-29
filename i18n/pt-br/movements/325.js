M507.tr(325, {
  title: "Régua paralela de braços oscilantes",
  lede: "Duas réguas são ligadas por dois braços do mesmo comprimento que giram como portões. As réguas podem se abrir ou se fechar, mas as bordas ficam sempre paralelas. Um lápis ao longo da borda traça linhas que nunca se encontram.",
  alt: "Duas réguas longas e chatas, uma acima da outra, sobre uma folha de papel, ligadas por dois braços inclinados com um pino em cada ponta. Um lápis traça linhas ao longo da borda de cima da régua de cima.",
  parts: {
    held: { name: "Régua de baixo", note: "Apertada contra o papel e mantida parada." },
    moving: { name: "Régua de cima", note: "Sobe e vai para o lado enquanto os braços giram, mas nunca se inclina." },
    arms: { name: "Braços oscilantes", note: "Dois braços do mesmo comprimento, presos por pinos nas duas pontas. Eles ficam sempre paralelos um ao outro." },
    pencil: { name: "Lápis", note: "Traça ao longo da borda de cima da régua de cima. Observe as linhas se acumularem." }
  },
  controls: { step: { label: "Espaço entre as linhas", presets: { "6": "Pequeno", "12": "Médio", "16": "Grande" } } },
  speed: { label: "Velocidade", unit: " ciclos/min" },
  readouts: { g: "Vão", n: "Linhas" },
  how: [
    "Cada régua tem dois pinos, e os dois braços os ligam em pares. A distância entre os pinos é a mesma nas duas réguas, e os braços têm o mesmo comprimento. Esses quatro pinos e as duas réguas formam sempre uma caixa inclinada, um paralelogramo.",
    "Num paralelogramo, os lados opostos ficam paralelos por mais que ele se incline. Então a régua de cima sobe e vai um pouco para o lado, e nunca gira. O lápis traça linhas paralelas.",
    "Experimente o espaço Pequeno, depois o Grande. Observe como os braços ficam mais em pé e a régua de cima se desloca para o lado."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. A folha de papel e o lápis foram acrescentados para mostrar as linhas. O comprimento dos braços, a posição dos pinos e as espessuras são inventados. No uso de verdade, você segura uma régua e empurra a outra; aqui a de baixo fica parada.",
  values: { "of": "de" },
  text: "Régua paralela composta por duas réguas simples, A, B, ligadas por dois braços oscilantes articulados, C, C."
});
