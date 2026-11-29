M507.tr(378, {
  title: "Serra de pêndulo",
  lede: "Um peso pesado numa haste comprida balança para lá e para cá, como um balanço. Um cordão amarra a haste a uma serra, então cada balanço puxa a serra. A serra corta uma tora deitada um pouco mais fundo a cada passada.",
  alt: "Um suporte de três pernas segura uma haste comprida que balança, com um peso pesado embaixo. Um cordão vai da haste até uma serra de arco pendurada numa armação aberta. Duas cordas vão da serra, por cima de duas rodinhas da armação, até dois pesos. Sob a serra há uma tora redonda.",
  parts: {
    pend: { name: "Pêndulo", note: "Uma haste que balança do alto de um suporte, com um bloco pesado perto de baixo. Ele balança num ritmo regular, só dele." },
    saw: { name: "Serra", note: "Uma serra de arco com um cabo em cada ponta. Ela desliza para lá e para cá, e afunda conforme o corte fica mais fundo. Observe o cabo vermelho." },
    rope: { name: "Cordão e cordas", note: "Um cordão liga a haste à serra. Duas cordas seguram a serra por cima e passam por rodinhas até os pesos." },
    weight: { name: "Pesos", note: "Ficam pendurados nas cordas e mantêm a serra levemente presa. Sobem e descem quando a serra desliza." },
    log: { name: "Tora", note: "A tora que está sendo cortada. A fenda escura mostra até onde a serra entrou." }
  },
  controls: { len: { label: "Onde o bloco fica na haste", presets: { "120": "Alto", "150": "No meio", "170": "Baixo" } } },
  readouts: { a: "Balanço", n: "Passadas", d: "Profundidade do corte" },
  how: [
    "A haste balança do alto do suporte. Quando balança para a direita, solta o cordão. Quando balança para a esquerda, puxa o cordão, e a serra é puxada para a esquerda junto. Os pesos nas cordas puxam a serra de volta.",
    "Um pêndulo balança num ritmo que depende só do comprimento dele. Um pêndulo mais comprido balança mais devagar. Um pequeno empurrão a cada balanço o mantém andando. Aqui o empurrão já está embutido, então não precisa de uma pessoa. A cada passada, a serra morde um pouco mais fundo.",
    "Deslize o bloco para cima na haste, depois para baixo, e conte as passadas por minuto. Um bloco mais alto faz um pêndulo mais curto. Ele balança mais rápido, então a serra faz mais passadas e o corte fica fundo mais cedo."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. O balanço é calculado a partir do movimento real de um pêndulo, com um pequeno empurrão a cada balanço embutido no lugar de uma pessoa. O suporte, a armação, os pesos, os tamanhos e a velocidade do corte foram inventados. A armação é mais simples que a do desenho, e a serra fica pendurada em cordas, sem armação de guia em volta.",
  values: { " a min": " por min" },
  text: "Serra para cortar árvores pelo movimento de um pêndulo; está representada cortando uma árvore deitada."
});
