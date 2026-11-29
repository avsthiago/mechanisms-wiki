M507.tr(175, {
  title: "Uma volta para cada curso",
  lede: "O pistão de uma máquina empurra uma haste para lá e para cá. Cada empurrão, para dentro ou para fora, é um curso. Este conjunto de peças gira um eixo exatamente uma vez a cada curso. Uma manivela simples o giraria só uma vez a cada dois cursos.",
  alt: "Uma armação alta com uma torre com ranhura à direita. Um braço de manivela gira no alto, à esquerda, e um círculo pontilhado fraco mostra o caminho do pino dele. Uma haste vai do pino até um bloco que desliza para cima e para baixo numa guia à direita. Atrás da armação, uma engrenagem grande e uma pequena, com um braço vermelho, unem as duas.",
  parts: {
    wheel: { name: "Manivela grande", note: "Uma engrenagem grande atrás da armação, com um braço na frente. O pino do braço percorre o círculo pontilhado. A haste o empurra. Ela gira uma vez a cada dois cursos." },
    crank: { name: "Manivela pequena", note: "Uma engrenagem pequena atrás da armação, com um braço vermelho nas costas. Ela tem metade dos dentes, então gira duas vezes mais rápido. Observe o braço vermelho. Ele gira uma vez a cada curso." },
    rod: { name: "Biela", note: "Uma barra chata do pino da manivela grande até o bloco deslizante. Ela balança um pouco quando a manivela gira." },
    block: { name: "Bloco do pistão", note: "O bloco representa a ponta da haste do pistão. Ele só pode deslizar para cima e para baixo na ranhura da torre alta." }
  },
  controls: {},
  readouts: { st: "Cursos", cr: "Manivela" },
  how: [
    "O bloco sobe e desce. A haste gira a manivela grande. Duas engrenagens atrás da armação, uma grande e uma pequena, ligam a manivela grande à pequena, vermelha. Olhe para elas na vista 3d.",
    "A engrenagem grande tem o dobro de dentes da pequena, então a manivela pequena dá duas voltas a cada volta da grande. A manivela grande gira uma vez a cada dois cursos. Então a manivela vermelha pequena gira uma vez a cada curso.",
    "Observe as leituras. Cada vez que o bloco chega ao alto ou ao fundo, a contagem de cursos sobe um. A contagem da manivela sobe um ao mesmo tempo."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown mostra uma manivela, um círculo pontilhado, uma haste e uma ranhura. Ele não mostra como se consegue uma volta por curso. As duas engrenagens atrás da armação, que dobram as voltas, foram inventadas. A manivela pequena vermelha, a base, o painel da janela e todas as medidas também. A ranhura é cortada na torre como desenhado. A haste é mais longa e a ranhura mais próxima do que no desenho, para a haste alcançar o pino em toda a volta.",
  values: { " stroke": " curso", " strokes": " cursos", " turns": " voltas" },
  text: "Um meio de dar uma revolução completa à manivela de uma máquina a cada curso do pistão."
});
