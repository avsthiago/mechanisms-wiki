M507.tr(115, {
  title: "Dois pinhões e cremalheira dupla",
  lede: "Duas engrenagens pequenas iguais, chamadas pinhões, ficam uma sobre a outra, com os dentes encaixados. Uma armação com dentes nas bordas de cima e de baixo as envolve. Quando os pinhões giram, as duas bordas da armação são empurradas para o mesmo lado, então a armação desliza de modo uniforme.",
  alt: "Duas engrenagens empilhadas, uma sobre a outra e encaixadas entre si, dentro de uma armação oval. A armação tem dentes ao longo das bordas de dentro, em cima e embaixo, e cada engrenagem se encaixa com uma delas. Um cabo na engrenagem de cima balança para lá e para cá, e uma faixa vermelha marca cada engrenagem.",
  parts: {
    pin: { name: "Dois pinhões", note: "Duas engrenagens do mesmo tamanho, encaixadas entre si, então giram em sentidos opostos. Observe as faixas vermelhas." },
    rack: { name: "Cremalheira dupla", note: "Uma armação com uma fileira de dentes na borda de cima e outra na borda de baixo. Cada fileira se encaixa num pinhão, e a armação inteira desliza para o lado." },
    handle: { name: "Cabo", note: "Balança o pinhão de cima para lá e para cá. Numa máquina de verdade, um motor ou uma alavanca faria isso." }
  },
  controls: { swing: { label: "Quanto os pinhões giram", unit: " voltas", presets: { "0.1": "Pouco", "0.15": "Médio", "0.25": "Muito" } } },
  readouts: { turns: "Pinhão", trav: "Cremalheira" },
  values: { " turns": " voltas" },
  how: [
    "Balance o cabo e o pinhão de cima gira. Seus dentes empurram os dentes do pinhão de baixo, que gira no sentido oposto. Cada pinhão empurra a sua própria fileira de dentes da armação.",
    "O alto de um pinhão e o fundo do outro andam no mesmo sentido. Então as duas fileiras de dentes são empurradas para o mesmo lado, com a mesma força e a mesma velocidade. A armação fica reta e não se torce. As faixas vermelhas mostram que os pinhões giram em sentidos opostos, e o sinal de menos na leitura quer dizer esquerda.",
    "Experimente Pouco, depois Médio, depois Muito. Um giro maior dos pinhões leva a armação mais longe, em linha reta. Observe a armação e as leituras."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown mostra as engrenagens, a armação oval e pontas de haste curtas. O cabo, o poste de trás, as guias das pontas das hastes, a base, as medidas e o número de dentes foram inventados. A armação tem pontas de haste para poder ser guiada. Os pinhões e a armação balançam para lá e para cá em vez de dar voltas, e a escolha de quanto os pinhões giram foi acrescentada.",
  text: "O movimento rotativo das rodas dentadas produz movimento retilíneo da cremalheira dupla e dá força e velocidade iguais a cada lado, sendo ambas as rodas do mesmo tamanho."
});
