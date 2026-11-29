M507.tr(280, {
  title: "Sarilho acionado por alavanca",
  lede: "Um jeito de girar um sarilho pesado balançando uma alavanca de mão comprida. Uma alavanca curta agarra a borda da roda, empurra a roda um pouco, depois solta e desliza de volta para o próximo empurrão. Só a catraca, que impede a roda de voltar, tem dentes.",
  alt: "Uma roda grande, de borda larga, fica na frente de uma armação de madeira. Um bloco abraça o lado direito da borda, e uma alavanca curta vermelha, num pino do bloco, encosta na parte de fora da borda. Uma haste comprida sobe da alavanca curta até uma alavanca de mão alta, articulada no alto do poste da direita. Duas linguetas de apoio pendem do poste do meio e se apoiam numa roda dentada atrás da roda grande.",
  parts: {
    hand: { name: "Alavanca de mão", note: "A alavanca comprida que uma pessoa balança de um lado para o outro. O braço curto dela, em cima, levanta e baixa a haste." },
    link: { name: "Haste", note: "Liga a alavanca de mão à ponta de fora da alavanca curta." },
    lever: { name: "Alavanca curta", note: "Gira um pouco num pino do bloco. A ponta redonda dela aperta a parte de fora da borda. Observe o pequeno vão abrir e fechar." },
    block: { name: "Bloco de aperto", note: "Um bloco de ferro fundido com duas garras, uma de cada lado da borda. Uma aba em cada garra passa por baixo da borda e encosta na parte de dentro dela." },
    wheel: { name: "Roda", note: "A roda do sarilho, com uma borda larga para ser agarrada. Ela só gira para um lado." },
    ratchet: { name: "Roda de catraca e linguetas de apoio", note: "Uma roda com dentes de serra no mesmo eixo, atrás da roda grande. Duas travas, chamadas linguetas de apoio, se apoiam nela e impedem que ela volte." }
  },
  controls: { sw: { label: "Balanço da alavanca de mão", presets: { "5": "Curto", "12": "Como no desenho", "16": "Longo" } } },
  speed: { label: "Movimentos", unit: " por min" },
  readouts: { st: "Alavanca curta", per: "Último movimento", tot: "Roda" },
  how: [
    "Balance a alavanca de mão e a haste sobe e desce. Na subida, a alavanca curta primeiro gira no pino até a ponta redonda encostar na borda. Então a borda fica presa com força entre essa ponta e as abas de dentro. O bloco, a alavanca curta e a roda giram juntos.",
    "Na descida, a alavanca curta gira de volta e a ponta dela se solta da borda. Agora nada agarra, então o bloco desliza de volta para baixo pela borda. A roda fica parada, porque as linguetas de apoio atrás dela caem entre os dentes da catraca. Quanto mais forte você levanta, mais a borda é apertada, e ela não escorrega.",
    "A primeira parte de cada subida é gasta fechando o pequeno vão na ponta redonda. Só o resto da subida gira a roda. Experimente um balanço curto e veja como a roda anda pouco. Depois experimente um longo."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown fala da catraca e das linguetas de apoio, mas não mostra a catraca. Aqui ela fica atrás da roda, e as duas hastes desenhadas no poste do meio são lidas como as linguetas de apoio. O tambor e a corda do sarilho foram deixados de fora, como no desenho. O mancal do eixo da roda, os pinos, os tamanhos e a folga da alavanca curta foram inventados.",
  values: { "Gripping": "Agarrando", "Sliding back": "Deslizando de volta", "Turning on pin": "Girando no pino" },
  text: "Um modo de acionar um sarilho. Pelo movimento alternado da alavanca de mão comprida, à direita, o movimento é comunicado à alavanca curta, cuja ponta está em contato direto com a borda da roda. A alavanca curta tem um movimento muito limitado sobre um pino, que está fixado num bloco de ferro fundido, feito com duas garras, cada uma com uma aba projetada para dentro, em contato com a superfície interna da borda da roda. Com o movimento para cima da ponta externa da alavanca curta, a borda da roda fica espremida entre a ponta da alavanca e as abas do bloco, de modo a causar atrito suficiente para girar a roda pelo movimento seguinte da alavanca para cima. O movimento da roda para trás é impedido por uma roda de catraca e linguetas comuns; quando a alavanca curta é empurrada para baixo, ela libera a roda e desliza livremente sobre ela."
});
