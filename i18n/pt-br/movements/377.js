M507.tr(377, {
  title: "Roda de pisar de pessoas",
  lede: "Uma pessoa sobe degraus do lado de fora de um tambor grande. O peso dela gira o tambor, como uma pessoa numa escada que nunca acaba. Uma engrenagem no eixo passa o giro para uma máquina, como uma bomba ou um moinho.",
  alt: "Um tambor grande deitado de lado, coberto de tábuas. Uma pessoa segura num corrimão e sobe as tábuas na frente do tambor. Na ponta da esquerda do tambor, uma engrenagem grande no eixo gira uma engrenagem pequena.",
  parts: {
    person: { name: "Pessoa", note: "Sobe as tábuas e segura no corrimão. O peso dela é o que gira o tambor." },
    drum: { name: "Tambor com tábuas", note: "Uma roda larga com degraus de madeira em toda a borda. A listra vermelha numa tábua mostra a rapidez com que ele gira." },
    gears: { name: "Engrenagens e eixo", note: "A engrenagem motora grande gira com o tambor e move a engrenagem pequena movida, a saída. Observe a listra vermelha dela." }
  },
  controls: { pos: { label: "Onde a pessoa pisa", presets: { "30": "Perto do alto", "38": "No meio da descida", "45": "Bem abaixo, na lateral" } } },
  speed: { label: "Velocidade do tambor" },
  readouts: { d: "Tambor", g: "Engrenagem pequena", t: "Força de giro" },
  how: [
    "A pessoa fica em pé numa tábua e segura no corrimão. O peso dela empurra a tábua para baixo, então o tambor gira e a próxima tábua sobe sob o outro pé. Ela sobe o tempo todo, mas fica no mesmo lugar.",
    "A força de giro depende de onde ela fica. Bem no alto, o peso dela empurra reto para o eixo e não gira nada. Quanto mais para a frente ela fica, mais o peso dela puxa o tambor para girar. A engrenagem grande tem o dobro de dentes da pequena, então a pequena gira duas vezes mais rápido.",
    "Experimente ficar perto do alto, depois bem abaixo na lateral, e observe a força de giro. Depois mude a velocidade do tambor e veja com que rapidez os pés precisam andar."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. O eixo, os dois mancais, a base e a engrenagem pequena de saída foram inventados. Os postes inclinados que seguram o corrimão também, e os tamanhos do tambor, das tábuas e das engrenagens. A pessoa é uma figura simples de blocos. Ela anda com passo regular, um passo para cada tábua, e fica onde você a põe.",
  values: {},
  text: "A roda de pisar usada em prisões em alguns países para exercitar criminosos condenados ao trabalho, e empregada para moer grãos e outros fins; gira pelo peso de pessoas que pisam em tábuas na periferia. Supõe-se que seja invenção chinesa, e ela ainda é usada na China para elevar água para irrigação."
});
