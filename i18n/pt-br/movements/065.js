M507.tr(65, {
  title: "Ressalto e pinos com trava",
  lede: "Uma roda que gira o tempo todo move uma segunda roda um pequeno passo a cada volta. Entre os passos, a segunda roda fica travada e não pode escorregar. Contadores e máquinas que levam o trabalho para a frente aos poucos usam isso.",
  alt: "Dois discos lado a lado numa placa em pé. O disco da esquerda leva um braço que passa sobre a face do disco da direita, que tem um anel de pinos curtos. Embaixo, uma alavanca num pino tem um dente pontudo entre dois pinos numa ponta e se apoia na borda do disco da esquerda na outra.",
  parts: {
    drive: { name: "Disco motor", note: "Gira o tempo todo. Um entalhe na borda deixa a trava se mover, mas só enquanto o braço está empurrando." },
    studs: { name: "Roda de pinos", note: "Um disco com pinos curtos saindo da face. Ela anda um pino de cada vez. Observe o pino vermelho." },
    tappet: { name: "Braço ressalto", note: "Fixo no disco motor, ele alcança por cima da roda de pinos. Uma vez a cada volta, pega um pino e o empurra. Um braço assim se chama ressalto." },
    lever: { name: "Trava", note: "Balança num pino fixo. O dente dela fica entre dois pinos e trava a roda de pinos. A borda do disco motor a mantém ali." }
  },
  controls: { n: { label: "Pinos na roda" } },
  readouts: { t: "Motor", s: "Roda de pinos" },
  how: [
    "O disco motor gira o tempo todo. Uma vez a cada volta, o braço dele passa sobre a roda de pinos, pega um pino e o empurra para baixo. Isso move a roda de pinos exatamente um pino. Depois o braço se afasta e a roda de pinos para.",
    "Enquanto a roda de pinos espera, o dente da trava fica entre dois pinos. A trava não consegue tombar, porque a outra ponta dela está apertada contra a borda do disco motor. Justo quando o braço começa a empurrar, um entalhe da borda chega à trava. Um pino empurra o dente para baixo e a outra ponta da trava sobe para dentro do entalhe. Quando o entalhe segue adiante, o lado inclinado dele empurra essa ponta para baixo de novo, e o dente volta a subir na frente do pino seguinte.",
    "Assim, a roda de pinos precisa de tantas voltas do disco motor quantos são os pinos para dar uma volta inteira. Experimente 8 pinos, depois 12, e conte as voltas de uma viagem completa do pino vermelho."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown não dá tamanhos, então os tamanhos dos discos, do braço, do entalhe e da trava, a forma do dente e a placa em pé que segura tudo foram inventados. A escolha de 8 ou 12 pinos foi acrescentada para mostrar o que ela muda.",
  values: { " turn": " volta", " turns": " voltas", " stud": " pino", " studs": " pinos" },
  text: "O disco ou roda da esquerda, C, é a roda motora, na qual está fixo o ressalto, A. O outro disco ou roda, D, tem uma série de pinos equidistantes saindo da face. A cada rotação, o ressalto, agindo sobre um dos pinos da roda D, faz esta última andar a distância de um pino. Para que isso não seja excedido, uma trava em forma de alavanca é disposta sobre um centro fixo. Essa trava opera num entalhe cortado na roda C e, no instante em que o ressalto A bate num pino, o dito entalhe fica de frente para a alavanca. Quando a roda D gira, a ponta que está entre os pinos é empurrada para fora, e a outra extremidade entra no entalhe; mas, logo que o ressalto deixa o pino, a alavanca é de novo forçada para cima, na frente do pino seguinte, e ali é mantida pela periferia de C, que pressiona a outra ponta dela."
});
