M507.tr(331, {
  title: "Máquina com cruzeta ranhurada",
  lede: "O pino de uma manivela trabalha numa ranhura cortada de lado a lado da cruzeta. O pino desliza pela ranhura enquanto empurra a cruzeta para cima e para baixo. A cruzeta corre entre duas colunas, então só pode andar em linha reta.",
  alt: "Uma armação de máquina com duas colunas e uma viga cruzada no alto. Um bloco largo com uma ranhura comprida sobe e desce entre as colunas. O pino da manivela fica na ranhura, e um grande volante fica atrás.",
  parts: {
    crank: { name: "Volante e manivela", note: "Uma roda pesada num eixo, com um braço curto. O peso da roda mantém a manivela girando de modo uniforme." },
    wrist: { name: "Pino da manivela", note: "O pino na ponta do braço. Observe como ele gira e desliza de um lado para o outro na ranhura." },
    yoke: { name: "Cruzeta ranhurada", note: "Um bloco largo com uma ranhura comprida. As colunas dos dois lados o seguram, então ele só sobe e desce." },
    piston: { name: "Haste do pistão e pistão", note: "Desce da cruzeta, atravessa a base e entra no cilindro." }
  },
  controls: { r: { label: "Raio da manivela", presets: { 14: "Curto", 24: "Médio", 34: "Longo" } } },
  readouts: { y: "Cruzeta", x: "Pino na ranhura", s: "Curso" },
  closed: "Cilindro",
  how: [
    "O pino da manivela anda em círculo. A ranhura tem a largura certa para o pino. O pino pode deslizar de um lado para o outro na ranhura, mas empurra a cruzeta para cima e para baixo.",
    "Não há biela, então nada se inclina e nada empurra a cruzeta para o lado. A cruzeta anda mais rápido quando o pino está na altura do eixo. Ela para por um instante quando o pino está no ponto mais alto e no mais baixo.",
    "Experimente um raio curto, depois um longo. Veja até onde vai a cruzeta e quanto o pino desliza pela ranhura. Escolha Fechado para ver o cilindro como ele é visto por fora."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. O cilindro, a tampa, a base, a viga que segura o eixo, o braço da manivela e todos os tamanhos foram inventados. As travessas cruzadas entre as colunas foram deixadas de fora para que a manivela apareça. O cilindro é transparente para que o pistão apareça.",
  text: "Uma máquina com movimento de manivela como o representado em 93 e 279 desta tabela, com o munhão do pino da manivela trabalhando numa cruzeta ranhurada, A. Esta cruzeta trabalha entre as colunas-guia, D, D, da armação da máquina."
});
