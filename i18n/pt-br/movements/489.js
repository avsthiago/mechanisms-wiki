M507.tr(489, {
  title: "Roda de pás com caçambas na vertical",
  lede: "Uma roda de pás cujas pás ficam sempre penduradas na vertical. Elas entram na água de lado, pela borda, e saem do mesmo jeito, sem bater nela.",
  alt: "Roda de pás com oito braços. Cada caçamba fica na vertical, presa por uma manivela ligada a um anel num excêntrico fixo.",
  parts: {
    a: { name: "Caçambas", note: "As pás. Cada uma pode girar onde se une aos braços. Uma está marcada de vermelho para você acompanhá-la." },
    b: { name: "Braços", note: "Presos ao eixo. Levam as pás em volta." },
    c: { name: "Manivelas", note: "Uma alavanca curta presa a cada pá. Gire a manivela e a pá gira junto." },
    d: { name: "Anel", note: "Um anel solto, com braços próprios. Cada braço segura a ponta de uma manivela." },
    e: { name: "Excêntrico", note: "Um disco redondo que não gira. Fica um pouco para o lado do eixo, e o anel gira em volta dele." }
  },
  controls: { buckets: { label: "Tipo de caçamba", options: { upright: "Caçambas na vertical", fixed: "Caçambas fixas" } } },
  readouts: { ang: "Ângulo da roda", tilt: "Inclinação da caçamba marcada", rpm: "Velocidade" },
  viewLabels: { side: "De frente" },
  how: [
    "O eixo gira os braços, e os braços levam as pás num círculo grande. O anel gira na mesma velocidade. Mas o centro do anel não está no eixo. O disco fixo o mantém um pouco para o lado.",
    "Cada manivela tem exatamente o comprimento dessa distância para o lado. Por isso a manivela sempre aponta para o mesmo lado enquanto dá a volta, como um assento de roda-gigante que fica sempre nivelado. A pá é presa à manivela, então ela também fica na vertical.",
    "Passe para as caçambas fixas para ver uma roda comum. As pás dela batem na água na entrada e levantam água na saída. As duas coisas desperdiçam esforço."
  ],
  note: "Este modelo foi refeito a partir da descrição de Brown. O número de braços, os tamanhos e a armação cinza que segura o disco foram inventados.",
  values: {}
});
