M507.tr(85, {
  title: "Pilão de minério",
  lede: "Uma haste pesada, em pé, é levantada por braços curvos num eixo que gira e depois é solta. Ela cai com o próprio peso e bate na pedra embaixo. Engenhos assim já esmagaram minério para tirar o metal.",
  alt: "Uma armação alta com as costas curvas. À esquerda dela, uma haste em pé com um pé pesado em forma de sino desliza em duas guias. Um pequeno bloco sai da haste, e dois braços curvos num eixo ao lado dela pegam por baixo do bloco, um de cada vez.",
  parts: {
    shaft: { name: "Eixo motor e ressaltos", note: "O eixo gira o tempo todo. Os braços curvos dele, chamados ressaltos, pegam por baixo do bloco da haste e a levantam." },
    stamp: { name: "Pilão", note: "Uma haste pesada com um pé grosso. Ela desliza para cima e para baixo em duas guias da armação." },
    tappet: { name: "Bloco de levantar", note: "Um bloco fixo na haste, chamado ressalto. Observe o braço deslizar por baixo dele, levantá-lo e depois escapar." },
    die: { name: "Bigorna", note: "O bloco duro onde o pilão cai. O minério a ser esmagado fica em cima dela." }
  },
  controls: { n: { label: "Braços no eixo", options: { "1": "Um", "2": "Dois", "3": "Três" } } },
  readouts: { t: "Eixo", b: "Batidas" },
  how: [
    "O eixo gira no sentido horário. Um braço chega por baixo do bloco da haste e levanta o pilão inteiro. Depois a ponta do braço escapa de baixo do bloco.",
    "Nada mais segura o pilão, então ele cai com o próprio peso e bate na bigorna com um estrondo. Ele fica ali até o próximo braço chegar. A borda do braço é curva para empurrar a haste reto para cima, num ritmo constante, sem empurrá-la para o lado.",
    "Cada braço dá uma batida a cada volta do eixo. Experimente um braço, depois três, e conte as batidas em uma volta."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. A bigorna, o mancal que segura o eixo, o formato dos braços, os tamanhos e o peso do pilão foram inventados. O bloco fica na frente da haste para os braços poderem passar ao lado dele. Um e três braços foram acrescentados para comparar.",
  values: { " turns": " voltas" },
  text: "Um movimento retilíneo alternado e intermitente é dado à haste A pela rotação contínua do eixo que leva as duas cames ou ressaltos, que agem sobre a projeção B da haste e assim a levantam. A haste cai pelo próprio peso. Usado em pilões de minério ou pulverizadores, e em martelos."
});
