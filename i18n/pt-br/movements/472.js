M507.tr(472, {
  title: "Martelo de ar de Grimshaw",
  lede: "Um martelo pequeno movido por ar comprimido em vez de vapor. Uma bomba enche a armação oca com ar. Uma válvula de gaveta manda esse ar para cima ou para baixo do pistão do martelo, um de cada vez, então o martelo sobe e é empurrado para baixo.",
  alt: "Uma armação de ferro curva sobre uma base. Um eixo com uma roda corre pelo alto. À esquerda, uma haste do eixo move uma bomba de ar. À direita, um cilindro com uma caixa de válvula em cima leva um martelo acima de uma bigorna.",
  parts: {
    shaft: { name: "Eixo motor", note: "Girado por uma correia na roda grande. Uma manivela na ponta dele move a bomba, e um pequeno disco fora do centro, perto da outra ponta, move a válvula." },
    ham: { name: "Pistão e martelo", note: "O pistão desliza no cilindro. A cabeça do martelo fica na ponta da haste dele." },
    valve: { name: "Válvula de gaveta", note: "Um pequeno bloco na caixa em cima do cilindro. Observe-a deslizar para a esquerda e para a direita. Ela decide que lado do pistão recebe o ar." },
    cyl: { name: "Cilindro e caixa da válvula", note: "Fixos à armação. São cortados na frente para você ver o pistão e o ar." },
    pump: { name: "Bomba de ar", note: "Empurra ar para dentro da armação oca, que o guarda como um tanque." },
    link: { name: "Hastes da válvula", note: "Levam o balanço para cima e para baixo do disco fora do centro até uma esquina, de modo que a válvula deslize de lado." }
  },
  speed: { label: "Velocidade do eixo" },
  controls: { ps: { label: "Ar na armação", presets: { "2": "Baixo", "3": "Médio", "4": "Alto" } } },
  readouts: { hi: "Ar em cima", lo: "Ar embaixo", bl: "Último golpe" },
  closed: "Cilindro e bomba",
  how: [
    "A bomba da esquerda comprime ar dentro da armação oca. A armação o mantém com um empurrão constante, como um tanque. Em cima do cilindro do martelo, uma pequena válvula desliza para a frente e para trás enquanto o eixo gira.",
    "Quando a válvula desliza para um lado, o ar da armação vai para baixo do pistão e levanta o martelo. O ar de cima escapa pelo cano curto. Quando ela volta, o ar vai por cima e empurra o martelo para baixo, enquanto o ar de baixo escapa. O martelo cai mais rápido do que só pelo próprio peso.",
    "Experimente pouco ar, depois muito ar. Com pouco empurrão, o martelo mal consegue se levantar. Com mais, ele sobe rápido e bate muito mais forte. Escolha Fechado para ver o cilindro e a bomba como eles são por fora."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. O cilindro e a bomba são cortados na frente. As hastes da válvula e o suporte que desvia o movimento delas numa esquina, os suportes do eixo, os canos e todos os tamanhos foram inventados. A armação é desenhada como uma placa plana atrás das peças móveis. O ar da armação chega à caixa da válvula direto pelo fundo da caixa, e a bigorna fica um pouco mais baixa do que no desenho para o martelo ter espaço para balançar. O movimento é calculado a partir do ar empurrando cada lado do pistão e do peso do martelo, desacelerado. Os pontos azuis mostram o ar.",
  values: { " atm": " atm", " m/s": " m/s", "None yet": "Nenhum ainda" },
  keep: ["atm"],
  text: "Martelo de ar comprimido de Grimshaw. A cabeça deste martelo está presa a um pistão, A, que trabalha num cilindro, B, no qual o ar é admitido, como o vapor numa máquina a vapor, acima e abaixo do pistão por uma válvula de gaveta em cima. O ar vem de um reservatório, C, na armação, abastecido por uma bomba de ar, D, movida por uma manivela no eixo motor rotativo, E."
});
