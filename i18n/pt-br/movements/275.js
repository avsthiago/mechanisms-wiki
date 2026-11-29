M507.tr(275, {
  title: "Rosca sem-fim e cremalheira",
  lede: "Um parafuso fica num eixo na vertical, ao lado de uma barra reta com dentes, chamada cremalheira. Quando o parafuso gira, o filete empurra os dentes e a cremalheira desliza para cima ou para baixo, no sentido do próprio comprimento. Gire o parafuso para o outro lado e ela volta.",
  alt: "Uma barra alta e chata, com dentes na borda direita, fica em pé. Ao lado dela, o filete de um parafuso se enrola num eixo na vertical, encaixado entre os dentes da barra.",
  parts: {
    worm: { name: "Rosca sem-fim", note: "Um parafuso num eixo na vertical, chamado rosca sem-fim. Ela gira. Observe a listra vermelha no eixo dela." },
    rack: { name: "Cremalheira", note: "Uma barra alta com dentes numa borda. O filete fica entre os dentes. Ela desliza para cima e para baixo, mas não gira. Observe a marca vermelha nela." }
  },
  controls: { starts: { label: "Rosca sem-fim", options: { "1": "Um filete", "2": "Dois filetes" } } },
  readouts: { t: "Rosca sem-fim", x: "Cremalheira" },
  speed: { label: "Velocidade de giro", unit: " por min" },
  how: [
    "O parafuso gira no eixo. O filete se enrola nele como a rosca de um parafuso comum. Ele fica no vão entre dois dentes da cremalheira. Quando o parafuso gira, o filete desliza ao longo do eixo, então empurra um dente e a cremalheira se move.",
    "Em uma volta do parafuso, o filete anda a distância de um filete até o seguinte. Essa distância é igual à de um dente até o seguinte. Então uma volta move a cremalheira um dente. A cremalheira é um bom jeito de transformar um giro num empurrão reto, lento e forte.",
    "O parafuso gira algumas voltas para um lado e depois algumas para o outro. Experimente Um filete e depois Dois filetes. Com dois filetes, cada volta move a cremalheira dois dentes. O parafuso gira o mesmo tanto, mas a cremalheira anda o dobro."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. A rosca sem-fim e a cremalheira são como no desenho. A placa de trás, os dois mancais, o trilho onde a cremalheira desliza, os tamanhos e o número de dentes foram inventados. O parafuso gira para um lado e para o outro porque a cremalheira não é infinitamente comprida. A rosca com dois filetes foi acrescentada para comparação.",
  values: { " turns": " voltas", " mm down": " mm para baixo" },
  text: "O movimento rotativo da rosca sem-fim dá um movimento retilíneo à cremalheira."
});
