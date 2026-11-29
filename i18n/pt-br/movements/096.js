M507.tr(96, {
  title: "Came em forma de coração",
  lede: "Uma placa em forma de coração gira em velocidade constante. Um rolete apoiado na sua borda empurra uma barra para fora e depois a deixa voltar. A barra anda na mesma velocidade em cada sentido.",
  alt: "Uma placa chata em forma de coração num eixo, com a ponta à esquerda e uma reentrância à direita. Círculos e linhas pontilhadas claras cobrem a placa. Uma rodinha na ponta de uma barra reta está apoiada na reentrância. A barra segue para a direita por duas guias, e uma mola a puxa de volta.",
  parts: {
    cam: { name: "Came em forma de coração", note: "Uma placa chata em forma de coração, que gira em torno do seu centro. A borda é a única coisa que o rolete toca." },
    roller: { name: "Rolete", note: "Uma rodinha na ponta da barra. Ela rola pela borda da came. Observe-a: ela vai e volta uma vez a cada volta." },
    bar: { name: "Barra", note: "Desliza em linha reta por suas guias. Ela vai e volta conforme o rolete segue a came." },
    spring: { name: "Mola", note: "Puxa a barra de volta, para o rolete ficar sempre na borda da came." }
  },
  controls: { size: { label: "Tamanho do coração", options: { "40": "Pequeno", "68": "Médio", "90": "Grande" } } },
  readouts: { pos: "Posição da barra", vel: "Velocidade da barra" },
  how: [
    "Observe o rolete. Ele começa na reentrância à direita, onde a borda está mais perto do centro. Conforme a came gira, a borda se afasta de forma reta e constante, então o rolete é empurrado para fora. Meia volta depois, a ponta do coração chega ao rolete, e a barra está o mais longe que consegue ir.",
    "Depois a borda volta para dentro, com a mesma constância, e a mola puxa a barra de volta. A ida e a volta levam meia volta cada, então a barra anda na mesma velocidade o tempo todo. Ela só inverte o sentido em cada ponta. A leitura da velocidade fica a mesma, e só o sinal muda.",
    "As linhas claras mostram como Brown desenha a curva. O avanço é dividido em partes iguais, com um círculo para cada uma. Meia volta é dividida no mesmo número de partes iguais, com uma linha para cada uma. A curva passa pelos cruzamentos. Experimente Pequeno, Médio e Grande. Um coração maior dá um avanço maior, então a barra anda mais rápido na mesma velocidade de giro."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. O rolete, a barra, as guias, a placa de trás e o eixo foram inventados. Brown não diz o que mantém o rolete na came, então foi acrescentada uma mola. A borda da came tem a forma que faz o centro do rolete andar exatamente em linha reta e em velocidade constante. As linhas claras giram com a came. A escolha do tamanho do coração foi acrescentada para mostrar como o avanço muda.",
  text: "Uma came em forma de coração. A rotação da came em forma de coração comunica um movimento de translação uniforme à barra horizontal. As linhas pontilhadas mostram o modo de traçar a curva da came. O comprimento do curso é dividido em um número qualquer de partes; e, a partir do centro, descreve-se uma série de círculos concêntricos passando por esses pontos. O círculo exterior é então dividido em o dobro do número dessas divisões, e traçam-se linhas até o centro. A curva é então traçada pelas interseções dos círculos concêntricos com as linhas radiais."
});
