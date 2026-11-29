M507.tr(284, {
  title: "Avanço da mesa de serra",
  lede: "Isto move a mesa de uma serraria um pouquinho de cada vez, para levar a tora que está sobre ela até a serra. Uma manivela que gira balança uma alavanca. Uma lingueta na alavanca puxa uma roda dentada um ou dois dentes a cada balanço.",
  alt: "Uma mesa comprida, com uma barra dentada sob a borda da frente, apoiada numa armação. Uma roda grande com dentes de serra e quatro raios gira na frente, com uma engrenagem pequena atrás dela, engrenada na barra dentada. Uma manivela embaixo, à direita, move uma haste comprida até uma alavanca em L articulada no alto, à esquerda. Uma lingueta curva pende do braço em pé da alavanca e se prende ao lado direito da roda. Uma lingueta de apoio curta, à esquerda, descansa nos dentes.",
  parts: {
    crank: { name: "Manivela e biela", note: "A manivela gira com velocidade constante. A biela dela puxa para baixo o braço deitado da alavanca e o empurra para cima de novo." },
    lever: { name: "Alavanca angular", note: "Uma alavanca em L articulada no canto, chamada alavanca angular. O braço deitado sobe e desce, então o braço em pé balança para a esquerda e para a direita. Um parafuso dentro do braço em pé define onde a lingueta pende." },
    catch: { name: "Lingueta", note: "Um gancho curvo, chamado lingueta, que pende da alavanca angular. A ponta cai entre os dentes e arrasta a roda, depois desliza de volta por cima deles. Observe-a trabalhar." },
    wheel: { name: "Roda de catraca e engrenagem", note: "Uma roda com dentes de serra, chamada catraca. Uma engrenagem pequena no mesmo eixo, atrás dela, gira junto." },
    click: { name: "Lingueta de apoio", note: "Uma trava curta, chamada lingueta de apoio, que descansa nos dentes. Ela deixa a roda ir para a frente e impede que ela escorregue para trás enquanto a lingueta volta." },
    bed: { name: "Mesa e cremalheira", note: "A mesa desliza pela armação. A barra dentada sob a borda dela, chamada cremalheira, é movida pela engrenagem pequena, então a mesa anda devagar para a esquerda." }
  },
  controls: { h: { label: "Pino da lingueta abaixo da articulação", presets: { "52": "Curto", "75": "Como no desenho", "103": "Longo" } } },
  speed: { label: "Velocidade da manivela", unit: " rpm" },
  readouts: { feed: "Último puxão", bed: "Mesa avançou" },
  how: [
    "A manivela gira e a biela puxa para baixo o braço deitado da alavanca angular, e depois o empurra para cima. Assim o braço em pé balança para a esquerda e para a direita. A lingueta pende desse braço. Quando o braço balança para a esquerda, a lingueta é puxada para cima e a ponta dela arrasta um dente da roda.",
    "Quando o braço volta, a ponta desliza para baixo pelas costas inclinadas dos dentes e cai atrás de um novo. A lingueta de apoio, à esquerda, impede que a roda volte junto. A engrenagem pequena no eixo da roda faz a cremalheira rolar, então a mesa avança um pouco a cada volta da manivela.",
    "O parafuso define a que distância abaixo da articulação a lingueta pende. Mais embaixo, o braço balança mais, então a lingueta arrasta mais dentes a cada vez. Experimente o ajuste curto e veja a lingueta ir e voltar sem mover a roda. Depois experimente o longo."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. A armação, as guias onde a mesa desliza, os pinos e o número de dentes foram inventados. O parafuso de Brown é lido como um que sobe e desce o pino da lingueta numa fenda do braço em pé. O que gira a manivela foi deixado de fora. Quando a mesa chega ao fim do percurso, o modelo a põe de volta no começo.",
  values: { " tooth": " dente", " teeth": " dentes" },
  text: "Representa um aparelho de avanço para a mesa de uma serra mecânica. Pela rotação da manivela, na parte de baixo da figura, um movimento alternado é comunicado ao braço horizontal da alavanca angular, cujo ponto de apoio é a, perto do canto superior esquerdo da figura. Por esse meio, o movimento é comunicado à lingueta presa ao braço vertical da alavanca, e a dita lingueta o comunica à roda de catraca, em cujo eixo há um pinhão dentado, que trabalha na cremalheira presa ao lado do carro. O avanço é variado por um parafuso na alavanca angular."
});
