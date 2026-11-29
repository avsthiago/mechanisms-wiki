M507.tr(418, {
  title: "Movimento de válvula de Buchanan e Righter",
  lede: "Uma válvula de vapor desliza para a frente e para trás sobre uma sede plana. O vapor a empurra com força para baixo, então ela raspa e se desgasta. Aqui uma haste e um rolete que corre em arcos pendurados seguram a válvula no alto, e ela só encosta de leve na sede.",
  alt: "Dentro de uma caixa de vapor em corte, uma válvula de gaveta fica sobre a sede. Uma haste sobe da válvula até um pino numa fenda vertical, perto do alto. Na metade da altura, um rolete na haste corre em fendas curvas de duas placas penduradas num parafuso da tampa da caixa.",
  parts: {
    valve: { name: "Válvula", note: "Desliza para a esquerda e para a direita sobre a sede plana para abrir e fechar as entradas de vapor. O vapor acima dela a empurra para baixo." },
    stem: { name: "Haste da válvula", note: "Move a válvula para a frente e para trás. Numa máquina, ela é acionada por um came no eixo da máquina, que não aparece." },
    rod: { name: "Haste e rolete", note: "Presa à válvula embaixo. O pino de cima desliza numa fenda vertical. Observe os roletes vermelhos correrem pelas fendas curvas." },
    arcs: { name: "Arcos pendurados", note: "Duas placas com fendas curvas, penduradas num parafuso da tampa. Girar o parafuso as sobe ou desce." }
  },
  controls: { h: { label: "Altura dos arcos", presets: { "-5": "Baixos demais", "0": "Só encostando", "8": "Altos demais" } } },
  closed: "Caixa de vapor",
  readouts: { x: "Válvula", gap: "Folga sob a válvula", seat: "Aperta a sede" },
  how: [
    "Observe a válvula deslizar para a esquerda e para a direita. A haste se inclina para um lado, depois para o outro. O pino de cima sobe e desce na fenda vertical, e os roletes vermelhos correm pelas fendas curvas das placas penduradas.",
    "O vapor enche a caixa e empurra a válvula contra a sede. Sem ajuda, esse empurrão faz a válvula raspar com força. Aqui a válvula pende da haste, e a haste pende dos roletes apoiados nas fendas curvas. A curva é exatamente o caminho dos roletes, então a válvula fica na mesma altura o tempo todo.",
    "O parafuso define a altura em que os arcos ficam pendurados. Baixos demais, os roletes ficam soltos, e o vapor aperta a válvula com força. Altos demais, a válvula sai da sede e o vapor vaza por baixo dela. Experimente os três e observe os roletes e a folga. Escolha Fechado para ver a caixa de vapor como ela é vista por fora."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown não diz o que move a válvula; aqui uma haste que atravessa a lateral da caixa faz isso. A caixa é cortada para mostrar o interior. O jeito como os arcos são pendurados no parafuso, a guia do pino de cima e todos os tamanhos foram inventados.",
  values: { "Hard": "Com força", "Not at all": "Nada", "Lightly": "De leve" },
  text: "Movimento de válvula de gaveta, patente de Buchanan e Righter. A válvula, A, é presa à ponta de baixo da haste, B, e pode deslizar na horizontal sobre a sede. A ponta de cima da haste, B, é presa a um pino que desliza em fendas verticais, e um rolete, C, preso à dita haste, desliza em dois arcos pendurados e ajustáveis na vertical, D. Este arranjo se destina a impedir que a válvula seja apertada com força excessiva contra a sede pela pressão do vapor, e a livrá-la do atrito."
});
