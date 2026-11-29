M507.tr(481, {
  title: "Medidor de gás úmido",
  lede: "Este medidor conta quanto gás entra numa casa. Dentro de uma caixa cheia de água até a metade, um tambor com quatro câmaras curvas gira enquanto o gás enche as câmaras uma depois da outra. Cada volta deixa passar a mesma quantidade de gás, então contar as voltas mede o gás.",
  alt: "Uma caixa redonda vista de frente, com a parte da frente cortada. Ela tem água até um pouco acima do meio. Dentro, um tambor é dividido em quatro câmaras por paredes curvas que saem do meio em espiral. Um cano entra pelo centro e vira para cima, com a boca logo acima da água.",
  parts: {
    drum: { name: "Tambor", note: "Quatro câmaras com paredes curvas. Cada câmara tem uma porta perto do meio e uma fenda na borda de fora. Observe a marca vermelha para contar as voltas." },
    case: { name: "Caixa", note: "Uma caixa fechada, cheia de água até um pouco acima do meio. O gás medido sai pelo alto." },
    pipe: { name: "Cano de entrada", note: "Leva o gás para dentro pelo eixo oco do tambor e depois vira para cima, com a boca acima da água." }
  },
  readouts: { n: "Voltas do tambor", v: "Gás" },
  speed: { label: "Fluxo de gás", unit: " voltas/min" },
  closed: "Caixa",
  how: [
    "O gás sai do cano no meio, logo acima da água. A porta de uma câmara está aberta para ele ali, e o gás enche essa câmara. O cinza mais escuro mostra o gás novo. A fenda de fora da câmara ainda está debaixo da água, então o gás não consegue escapar.",
    "O gás é leve e a água é pesada. O gás preso de um lado do tambor faz esse lado flutuar para cima, e o tambor gira. Quando o tambor gira, a porta dessa câmara afunda na água e se fecha. A fenda sobe para fora da água e o gás sai, mostrado mais claro. Depois a câmara afunda e enche de água de novo.",
    "Cada câmara guarda uma quantidade conhecida de gás, então cada volta do tambor é uma quantidade conhecida. Um contador no eixo soma as voltas. Mude o fluxo de gás: o tambor gira mais rápido, mas cada volta ainda mede a mesma quantidade. Escolha Fechada para ver o medidor como ele é por fora."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. A frente da caixa e do tambor foi cortada. O formato das paredes, as fendas, a saída no alto, os pés e a quantidade de gás por volta foram inventados. O contador foi deixado de fora; os números na tela fazem o trabalho dele. Num medidor de verdade, a água dentro de uma câmara que está enchendo fica um pouco mais baixa do que fora.",
  values: {},
  text: "Medidor de gás úmido. A caixa fixa, A, é cheia de água até acima do centro. O tambor giratório interno é dividido em quatro compartimentos, B, B, com entradas em volta do cano central, a, que introduz o gás por um dos munhões ocos do tambor. Este cano é voltado para cima para admitir o gás acima da água, como indica a seta perto do centro da figura. Quando o gás entra nos compartimentos, B, B, um após o outro, ele faz girar o tambor no sentido da seta mostrada perto de sua periferia, expulsando a água deles. Ao passarem por cima, as câmaras se enchem de água de novo. Sendo conhecido o volume dos compartimentos e sendo registrado por um mecanismo de mostrador o número de revoluções do tambor, fica registrada a quantidade de gás que passa pelo medidor."
});
