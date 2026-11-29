M507.tr(106, {
  title: "Came ranhurada, primeira forma",
  lede: "Uma ranhura dá a volta por fora de um tambor que gira, inclinando-se de um lado para o outro e voltando. Um pino numa haste deslizante fica na ranhura. A haste desliza para lá e para cá ao longo do tambor na mesma velocidade em cada sentido, uma vez a cada volta.",
  alt: "Um tambor largo num eixo horizontal, visto de frente. Uma ranhura lisa curva-se pela sua face como um S suave. Acima dele, uma haste reta desliza por duas guias suspensas, e um braço curto da haste termina num pino que fica na ranhura, no alto do tambor.",
  parts: {
    drum: { name: "Tambor ranhurado", note: "Um tambor largo que gira no seu eixo. A ranhura cortada em volta dele é a única coisa que move a haste." },
    pin: { name: "Pino", note: "Um pino curto que encaixa na ranhura. Observe-o: ele desliza ao longo do tambor e volta uma vez a cada volta." },
    rod: { name: "Haste deslizante", note: "Passa por duas guias acima do tambor. O pino a leva para lá e para cá, de lado a lado." }
  },
  controls: { stroke: { label: "Quanto a haste desliza", options: { "12": "Pouco", "20": "Médio", "30": "Muito" } } },
  readouts: { pos: "Posição da haste", vel: "Velocidade da haste" },
  how: [
    "Observe o pino. O tambor gira, e a ranhura desliza por baixo dele. A ranhura se inclina para um lado, então a parede dela empurra o pino de lado. O pino empurra a haste. Depois de meia volta, a ranhura se inclinou o máximo que podia, e a haste está na ponta mais distante.",
    "Depois a ranhura se inclina de volta para o outro lado, e a outra parede empurra o pino para casa. A ranhura é cortada para a haste andar a mesma distância a cada segundo de giro. A leitura da velocidade fica a mesma o caminho todo, e só o sinal muda. Ela só diminui por um instante em cada ponta, onde a haste inverte o sentido.",
    "Não é preciso mola, porque o pino não consegue sair da ranhura. Experimente Pouco, Médio e Muito. Um deslize maior faz a haste ir mais rápido para cobri-lo na mesma volta."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. O pino, o braço, a haste, as duas guias, o teto, os apoios do eixo e a base foram inventados. A profundidade e a largura da ranhura também. A ranhura tem a forma que faz o pino andar em velocidade constante, exceto por uma curva curta e suave em cada ponta. A escolha do curso foi acrescentada para mostrar como a velocidade muda.",
  text: "Movimento retilíneo alternado uniforme, produzido pela rotação de cames ranhuradas."
});
