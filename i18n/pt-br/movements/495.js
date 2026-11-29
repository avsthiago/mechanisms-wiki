M507.tr(495, {
  title: "Engrenagem de Entwistle",
  lede: "Três engrenagens cônicas iguais fazem um tambor girar duas vezes mais rápido que o eixo que o aciona. Uma engrenagem é fixa e nunca gira. Uma segunda é levada em volta dela pelo eixo e rola sobre ela no caminho.",
  alt: "Um eixo na horizontal em dois mancais sobre uma base, com uma roda de mão na ponta da direita. Uma engrenagem cônica à direita é presa ao suporte. Uma segunda engrenagem cônica fica num pino, num bloco no meio do eixo. Uma terceira engrenagem cônica à esquerda, com um tambor atrás, gira solta no eixo.",
  parts: {
    shaft: { name: "Eixo", note: "Girado pela roda de mão. Um bloco no meio dele segura um pino, e o pino leva uma engrenagem em volta junto com o eixo." },
    fixed: { name: "Engrenagem fixa", note: "Parafusada no suporte. Nunca gira. O eixo passa solto por ela." },
    carried: { name: "Engrenagem levada", note: "Gira no pino. O eixo a leva em volta, e a engrenagem fixa a faz girar no pino ao mesmo tempo." },
    drum: { name: "Engrenagem do tambor", note: "Gira solta no eixo, com um tambor atrás. Observe a listra vermelha no tambor para contar as voltas dele." }
  },
  controls: { drive: { label: "Girar com a mão", options: { shaft: "O eixo", drum: "O tambor" } } },
  readouts: { s: "Eixo", d: "Tambor" },
  how: [
    "Gire a roda de mão. O eixo leva a engrenagem do meio em círculo. Essa engrenagem toca a engrenagem fixa, que não pode girar, então a engrenagem do meio precisa rolar sobre ela e girar no próprio pino.",
    "A engrenagem do tambor toca o outro lado da engrenagem do meio. Ela ganha uma volta por ser levada em volta com o eixo. Ganha mais uma volta pelo giro da engrenagem do meio. As duas se somam, então o tambor dá duas voltas para cada volta do eixo.",
    "Também funciona ao contrário. Gire o tambor e o eixo gira na metade da velocidade do tambor, mas com o dobro de força. Experimente O eixo, depois O tambor, e compare os números na tela."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown o mostra cortado no meio; aqui as engrenagens estão inteiras. A base, o formato dos dois mancais, a listra da roda de mão e o número de dentes foram inventados.",
  values: {},
  text: "Engrenagem patenteada de Entwistle. A engrenagem cônica, A, é fixa. B, engrenando com A, é ajustada para girar no pino, E, preso ao eixo, D, e também engrena com a engrenagem cônica, C, solta no eixo, D. Quando se dá movimento rotativo ao eixo, D, a engrenagem, E, gira em volta de A e também gira em seu próprio eixo, e assim age sobre C de duas maneiras, a saber, por sua rotação em torno do próprio eixo e por sua revolução em torno de A. Com três engrenagens de tamanho igual, a engrenagem, C, dá duas revoluções para cada uma do eixo, D. Essa velocidade de revolução pode, porém, ser variada mudando-se os tamanhos relativos das engrenagens. C é representada com um tambor anexo, C'. Esta engrenagem pode ser usada em aparelhos de governo, no acionamento de hélices, etc. Aplicando-se a força em C, a ação pode ser invertida e obtém-se um movimento lento de D."
});
