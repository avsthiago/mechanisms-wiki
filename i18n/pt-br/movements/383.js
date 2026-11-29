M507.tr(383, {
  title: "Rolos para acabar tecido",
  lede: "O tecido é enrolado de um rolo para outro. No caminho, passa por um cilindro que gira, coberto de escovas. As escovas dão acabamento ao tecido, ou seja, alisam e finalizam o tecido.",
  alt: "Uma armação em arco segura um rolo em cima, um rolo embaixo e um cilindro de escovas no meio. Uma tira de tecido vai do rolo de cima, dá a volta no lado esquerdo do cilindro, até o rolo de baixo.",
  parts: {
    frame: { name: "Armação", note: "Duas placas laterais em arco que seguram os três eixos. Elas não se mexem." },
    roller: { name: "Rolos", note: "O rolo de cima solta o tecido e o de baixo o recolhe. As camadas de tecido deles ficam mais grossas ou mais finas conforme o tecido anda." },
    cyl: { name: "Cilindro de escovas", note: "Um tambor com escovas em volta da borda. Observe a única escova vermelha dar a volta." },
    cloth: { name: "Tecido", note: "A tira de tecido. Ela envolve o lado esquerdo do cilindro, então as escovas a tocam." }
  },
  controls: { ratio: { label: "Giro do cilindro de escovas", options: { "1": "Com o tecido", "2.5": "Mais rápido", "-1.5": "Contra o tecido" } } },
  speed: { label: "Velocidade do tecido" },
  readouts: { top: "Rolo de cima", cyl: "Cilindro", bot: "Rolo de baixo" },
  how: [
    "O tecido vai do rolo de cima, dá a volta no lado esquerdo do cilindro e desce até o rolo de baixo. As escovas o escovam quando ele passa. Os dois rolos giram no mesmo sentido em que o tecido anda.",
    "O tecido anda numa velocidade regular. O rolo de que ele sai fica mais fino, então precisa girar cada vez mais rápido para manter essa velocidade. O rolo em que ele se enrola fica mais grosso, então gira cada vez mais devagar. Quando um rolo está quase vazio, o tecido anda para o outro lado.",
    "O cilindro de escovas pode girar com o tecido, mais rápido que o tecido ou contra ele. Experimente cada um. As escolhas mais rápida ou contrária fazem as escovas esfregar o tecido, e é isso que dá o acabamento."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. Brown desenha um corte da armação. O arco, a espessura do tecido e os tamanhos foram inventados. O tecido é desenhado bem mais grosso que um tecido de verdade, para os rolos mudarem de tamanho de modo visível. Quando um rolo está quase vazio, o modelo simplesmente faz o tecido andar para o outro lado. O cilindro é desenhado com blocos de escova em volta da borda.",
  values: {},
  text: "Representa os principais elementos de máquinas para acabar tecidos e urdiduras, formados por dois rolos, de um dos quais ao outro o fio ou tecido é enrolado, e um cilindro interposto cuja periferia é lisa ou armada com escovas, cardos ou outros meios, conforme a natureza do trabalho a ser feito. Esses elementos são usados em máquinas para engomar urdiduras, em máquinas de lanificar para acabar tecidos de lã e na maioria das máquinas para finalizar tecidos."
});
