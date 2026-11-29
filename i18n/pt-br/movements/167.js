M507.tr(167, {
  title: "Tambor com ranhura espiral sem fim",
  lede: "Um tambor em pé tem uma ranhura que dá a volta inteira nele. Metade da ranhura sobe inclinada e metade desce. Um pino num bloco deslizante anda na ranhura, então o bloco sobe e desce uma vez a cada volta do tambor. Brown diz que isso foi usado no lugar de uma manivela numa máquina a vapor.",
  alt: "Um tambor em pé entre uma placa de cima e uma placa de baixo. Uma ranhura escura corre na diagonal pela face da frente dele. À direita, um bloco desliza numa haste em pé, e um pino vermelho curto sai do bloco e entra na ranhura.",
  parts: {
    drum: { name: "Tambor com ranhura", note: "Um tambor em pé que gira num eixo. Uma ranhura dá a volta inteira nele, subindo de um lado e descendo do outro, e se fecha sobre si mesma." },
    pin: { name: "Pino", note: "Um pino curto que se encaixa na ranhura. Observe: ele é empurrado para cima durante meia volta e para baixo durante a outra meia." },
    carriage: { name: "Bloco deslizante", note: "Um bloco que desliza para cima e para baixo numa haste em pé. Ele leva o pino e só pode se mover em linha reta, para cima e para baixo." }
  },
  controls: { stroke: { label: "Quanto o bloco desliza", options: { 25: "Pouco", 40: "Médio", 55: "Muito" } } },
  readouts: { pos: "Altura do bloco", vel: "Velocidade do bloco" },
  how: [
    "Observe o pino vermelho. O tambor gira, e a ranhura desliza por ele. Na frente do tambor, a ranhura desce para a direita. Atrás, ela sobe de novo. A parede da ranhura empurra o pino, e o pino empurra o bloco.",
    "A ranhura não tem fim. Onde a descida termina, ela dá a volta e começa a subida. Então o tambor pode continuar girando para o mesmo lado enquanto o bloco sobe, desce e sobe de novo. Cada trajeto leva meia volta.",
    "Também funciona ao contrário. Se o bloco é empurrado para cima e para baixo, o pino empurra as paredes da ranhura e gira o tambor. É assim que ele poderia substituir uma manivela. Experimente Pouco, Médio e Muito. Um trajeto mais longo exige que o bloco ande mais depressa para terminar na mesma volta."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. As placas de cima e de baixo, o eixo, a haste em pé, o bloco deslizante e o pino foram inventados. O tamanho do tambor e a profundidade e a largura da ranhura também. Brown mostra só uma linha fina para a ranhura. Aqui ela é cavada no tambor para o pino caber nela. A ranhura tem um formato que faz o bloco andar com velocidade constante, com uma curva curta e suave em cada ponta. A escolha de quanto o bloco desliza foi acrescentada.",
  values: {},
  text: "Um tambor ou cilindro que tem uma ranhura espiral sem fim em toda a volta; metade da ranhura tem o passo num sentido, e a outra metade tem o passo no sentido oposto. Um pino numa haste de movimento retilíneo alternado trabalha na ranhura e, assim, converte movimento alternado em movimento rotativo. Isso foi usado como substituto da manivela numa máquina a vapor."
});
