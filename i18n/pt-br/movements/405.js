M507.tr(405, {
  title: "Desenhando hipérboles",
  lede: "Uma régua que gira num pino e um pedaço de cordão desenham uma hipérbole, uma curva com dois braços abertos. O lápis mantém o cordão esticado contra a régua. Depois a régua passa para o outro pino, para desenhar a curva do outro lado.",
  alt: "Duas linhas pontilhadas se cruzam numa folha de papel. Dois pinos ficam sobre a linha vertical, um acima do cruzamento e outro abaixo. Uma régua comprida gira no pino de cima. Um cordão vai da ponta de baixo da régua, ao longo da borda, até um lápis, e do lápis até o pino de baixo. O lápis desenha uma curva que contorna o pino de baixo.",
  parts: {
    rule: { name: "Régua", note: "Gira num pino. A borda dela sempre aponta direto para esse pino. Ela é virada para desenhar a outra metade de cada curva." },
    string: { name: "Cordão", note: "Amarrado na ponta distante da régua e passado em volta do outro pino. O comprimento dele nunca muda." },
    pins: { name: "Pinos", note: "Dois pinos sobre a linha vertical. São os dois pontos focais das curvas." },
    pencil: { name: "Lápis", note: "Mantém o cordão esticado contra a régua. Observe-o traçar as duas curvas." }
  },
  controls: { a: { label: "Comprimento do cordão", options: { "95": "Curto", "84": "Médio", "70": "Longo" } } },
  speed: { label: "Velocidade", unit: " voltas por min" },
  readouts: { r1: "Até o pino da régua", r2: "Até o pino do cordão", d: "Diferença" },
  how: [
    "A régua gira no pino de cima. O cordão vai da ponta da régua, ao longo da borda dela, até o lápis, e depois até o pino de baixo. Quando a régua abre, o lápis desliza por ela e desenha a curva de baixo. Depois a régua é virada para desenhar a outra metade.",
    "Quando o lápis se afasta do pino da régua, o cordão ao longo da régua fica mais curto. Todo esse cordão vai para o trecho entre o lápis e o outro pino. Então as duas distâncias crescem na mesma medida, e a diferença entre elas nunca muda. É isso que faz a curva ser uma hipérbole.",
    "Depois a régua e o cordão trocam de pino, e a curva de cima é desenhada do mesmo jeito. Experimente um cordão curto, depois um longo, e veja a diferença nos valores e o formato das curvas."
  ],
  note: "Este modelo foi refeito a partir da descrição de Brown. O papel, o comprimento da régua e os comprimentos do cordão foram inventados. Brown desenha um fio amarrado na ponta da régua; aqui ele corre ao longo da borda da régua. A régua é levantada do pino para ser virada e para ser passada ao outro pino. Brown chama a curva de parábola em um trecho, mas a ferramenta desenha uma hipérbole.",
  text: "Meio mecânico de descrever hipérboles, dados os focos e os vértices. Suponha que as curvas sejam duas hipérboles opostas, sendo os pontos na linha central vertical pontilhada os seus focos. Uma ponta da régua gira num foco como centro, sobre o qual uma borda passa. Uma ponta do fio é presa em laço a um pino inserido no outro foco, e a outra ponta é presa à outra ponta da régua, com folga apenas suficiente entre elas para permitir que a altura alcance o vértice quando a régua coincide com a linha central. Um lápis mantido na dobra do fio, e encostado à régua enquanto esta é movida da linha central, descreve metade da parábola; a régua é então invertida para a outra metade."
});
