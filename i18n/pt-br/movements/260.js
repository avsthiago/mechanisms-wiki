M507.tr(260, {
  title: "Acionamento diferencial por parafuso",
  lede: "Um parafuso e sua porca são girados, cada um por sua engrenagem, no mesmo sentido. Se girarem com a mesma rapidez, o parafuso fica parado. Quando um gira um pouco mais rápido, o parafuso avança bem devagar e com muita força.",
  alt: "Um pinhão longo e fino num eixo de cima move uma engrenagem grande num eixo mais baixo. Um pinhão menor no mesmo eixo de cima move uma segunda engrenagem grande. Um parafuso vai da primeira engrenagem, passa pelo cubo da segunda e por um suporte baixo.",
  parts: {
    drive: { name: "Eixo motor", note: "O eixo de cima, com duas engrenagens pequenas, chamadas pinhões. O pinhão longo gira a engrenagem do parafuso e o curto gira a engrenagem da porca." },
    dw: { name: "Engrenagem do parafuso", note: "Presa ao parafuso, então os dois giram juntos. Ela desliza ao longo do pinhão longo conforme o parafuso anda." },
    screw: { name: "Parafuso", note: "Gira junto com a engrenagem do parafuso e passa pela porca. Observe-o avançar para dentro ou para fora do suporte baixo." },
    ew: { name: "Engrenagem da porca", note: "O cubo dela é a porca. Ela gira no suporte baixo, mas não consegue andar para o lado." }
  },
  controls: { set: { label: "Velocidades das engrenagens", options: { same: "Iguais", near: "Quase iguais", far: "Bem diferentes" } } },
  speed: { label: "Eixo motor" },
  readouts: { d: "Engrenagem do parafuso", e: "Engrenagem da porca", x: "Parafuso" },
  how: [
    "O eixo de cima gira as duas engrenagens grandes no mesmo sentido. Uma engrenagem segura o parafuso. A outra segura a porca, então a porca gira em volta do parafuso.",
    "Um parafuso só anda pela porca quando um gira mais rápido que o outro. Se os dois giram com a mesma rapidez, giram juntos como uma peça só e o parafuso fica onde está. Se a porca ganha um pouquinho a cada volta, o parafuso anda esse pouquinho. Então o parafuso anda pela diferença de velocidade, não pela velocidade em si.",
    "Experimente Iguais e o parafuso fica parado enquanto tudo gira. Depois experimente Quase iguais e Bem diferentes, e compare a rapidez com que o parafuso avança."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Os tamanhos, o número de dentes e o passo da rosca foram inventados. A base e o suporte de trás, que segura a ponta direita do eixo de cima, foram acrescentados; Brown deixa essa ponta solta. Um parafuso só pode ir até certo ponto, então o modelo gira o eixo motor ao contrário em cada ponta do percurso.",
  values: {},
  text: "Um movimento diferencial. O parafuso C trabalha numa porca presa ao cubo da roda E, e a porca fica livre para girar num mancal do suporte mais curto, mas o mancal a impede de qualquer movimento lateral. O eixo do parafuso está preso à roda D. O eixo motor A leva dois pinhões, F e B. Se esses pinhões tivessem tamanho tal que girassem as duas rodas, D e E, com velocidade igual, o parafuso ficaria parado; mas, sendo as ditas rodas movidas com velocidades desiguais, o parafuso anda de acordo com a diferença de velocidade."
});
