M507.tr(463, {
  title: "Represa automática",
  lede: "Uma barragem atravessada num riacho, feita de duas tábuas articuladas que abrem sozinhas numa enchente. Quando a água sobe demais, elas tombam e deixam a água sair com força pelo fundo, levando embora a lama. Quando a água baixa de novo, elas fecham.",
  alt: "Vista lateral em corte de um riacho que corre da esquerda para a direita. Uma tábua alta fica atravessada sobre um pino, com um pequeno entalhe no topo, e uma tábua mais baixa, antes dela e a montante, fica sobre outro pino, com as bordas se sobrepondo. A água funda fica à esquerda e a rasa à direita.",
  parts: {
    upper: { name: "Tábua de cima", note: "A tábua grande. O pino dela fica abaixo do meio, então a água no alto a faz virar com o topo para jusante. Observe o pino vermelho." },
    lower: { name: "Tábua de baixo", note: "A tábua curta no fundo. A borda de cima dela se apoia na tábua de cima e ajuda a mantê-la fechada. Quando a tábua de cima tomba, ela empurra esta para o outro lado." },
    mud: { name: "Lama", note: "Lama que o riacho deixa no fundo enquanto a represa está fechada. A água que corre pelo fundo a leva embora." }
  },
  controls: { q: { label: "Água no rio", presets: { "100": "Normal", "450": "Enchente" } } },
  speed: { label: "Velocidade do tempo" },
  readouts: { h: "Água", g: "Inclinação", m: "Lama" },
  how: [
    "Num riacho normal, as duas tábuas ficam de pé e seguram a água. A água sai pelo entalhe no topo da tábua de cima. A lama assenta devagar no fundo, na frente da represa.",
    "Cada tábua gira sobre um pino um pouco abaixo do meio. A água empurra mais forte quanto mais funda é, então a maior parte do empurrão fica embaixo, e a tábua de cima continua fechada. Quando a água sobe acima do topo, há mais empurrão acima do pino do que abaixo. A tábua de cima tomba e empurra a de baixo para o outro lado. Abre-se uma fresta no fundo, e a água sai com força e varre a lama. Quando a água baixa, o empurrão de baixo vence e as duas fecham.",
    "Passe a água para Enchente e veja o nível subir até as tábuas tombarem. Depois volte para Normal e veja-as fecharem."
  ],
  note: "Este modelo foi refeito a partir da descrição de Brown e dos seus dois desenhos, que mostram a represa fechada e aberta. Os pinos, a parede que os segura, os pinos de parada, a profundidade da água abaixo da represa e a lama foram inventados. As tábuas são tomadas como flutuando o suficiente para o próprio peso não contar. Cada giro é calculado a partir da pressão da água nas duas faces das duas tábuas. A velocidade com que o açude enche foi escolhida para a mudança poder ser observada.",
  values: { " m": " m", " cm": " cm" },
  text: "Represa automática e comporta de limpeza. Duas folhas giram sobre pinos abaixo dos centros; a folha de cima é muito maior que a de baixo e gira no sentido da corrente, enquanto a de baixo gira contra ela. A borda de cima da folha de baixo se sobrepõe à borda de baixo da de cima e é forçada contra ela pela pressão da água. Nos estados ordinários do riacho, as pressões contrárias mantêm a represa vertical e fechada, como na figura da esquerda, e a água passa pelo entalhe da folha de cima; mas quando a água sobe acima do nível ordinário, a pressão de cima, pela maior superfície e pela alavanca, vence a resistência de baixo, a folha de cima tomba, empurrando a de baixo para trás, reduzindo as obstruções e abrindo no leito uma passagem para depositar."
});
