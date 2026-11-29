M507.tr(219, {
  title: "Coroa excêntrica e pinhão",
  lede: "Uma engrenagem comprida, chamada de pinhão, gira uma coroa, uma roda com os dentes em pé ao longo da borda. A roda está presa ao eixo fora do centro. Assim o pinhão encontra a borda às vezes perto do eixo e às vezes longe, e a roda acelera e desacelera a cada volta.",
  alt: "Um anel plano com dentes em pé ao longo da borda, preso por três braços a um eixo em pé que fica bem fora do meio do anel. Um pinhão comprido e estriado, num eixo deitado, atravessa a borda. O eixo dele corre em dois mancais sobre colunas. Um dente do anel é vermelho.",
  parts: {
    drive: { name: "Pinhão comprido", note: "Uma engrenagem pequena com dentes muito compridos. Gira em velocidade constante. A borda da roda pode encontrá-la em qualquer ponto do comprimento. A listra vermelha na ponta mostra que ela está girando." },
    driven: { name: "Coroa", note: "Um anel com os dentes em pé na parte de cima. Observe o dente vermelho: ele anda depressa perto do eixo e devagar longe dele." },
    arms: { name: "Braços e eixo", note: "Três braços seguram o anel no eixo em pé. O eixo não fica no meio do anel, então o anel balança em volta dele." }
  },
  controls: { off: { label: "Centro da roda", options: { far: "Bem longe do eixo", near: "Um pouco fora", on: "No eixo" } } },
  speed: { label: "Velocidade do pinhão" },
  readouts: { out: "Coroa", reach: "Do eixo" },
  how: [
    "O pinhão gira em velocidade constante. Cada dente dele empurra um dente do anel para passar. O anel está preso ao eixo bem fora do centro, então o anel todo balança em volta do eixo.",
    "Observe onde a borda cruza o pinhão. Às vezes ela está perto do eixo e às vezes longe. Perto, o empurrão do pinhão age num braço curto, e a roda gira depressa. Longe, o mesmo empurrão precisa levar a borda por um círculo bem maior, e a roda gira devagar. O pinhão é comprido para os dentes dele alcançarem a borda onde quer que ela esteja.",
    "Observe as leituras Do eixo e Coroa juntas. Depois escolha No eixo. Agora a borda sempre cruza o pinhão no mesmo lugar, e a velocidade fica igual durante a volta toda."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. O pinhão de Brown é comprido e estriado, então aqui ele é um pinhão com dentes ao longo de todo o comprimento, e a borda desliza ao longo dele enquanto a roda balança. Os dentes dele encontram os dentes do anel um pouco inclinados quando a borda está longe do meio do pinhão; uma roda de verdade precisaria de dentes com formato próprio para isso. Os mancais, as colunas, a base, o mancal embaixo do eixo, o formato dos braços, os tamanhos e o número de dentes foram inventados. As outras duas posições da roda foram acrescentadas para comparar.",
  values: {},
  text: "Movimento circular variável por coroa e pinhão. A coroa é colocada excentricamente em relação ao eixo, e por isso o raio relativo muda."
});
