M507.tr(42, {
  title: "Engrenagens inclinadas em eixos cruzados",
  lede: "Duas engrenagens passam o giro entre eixos que se cruzam em ângulo, um acima do outro. A engrenagem de cima tem dentes inclinados. A inclinação alinha os dentes dela com os da engrenagem de baixo, mesmo com os dois eixos apontando para lados diferentes.",
  alt: "Uma engrenagem de dentes inclinados, num eixo deitado e vista de lado, apoia-se sobre uma engrenagem de dentes retos. O eixo da engrenagem de baixo também é deitado, mas aponta de viés, então se vê mais do lado dela. Cada eixo é preso entre dois suportes. Um dente da engrenagem de cima é vermelho.",
  parts: {
    drive: { name: "Engrenagem motora", note: "A engrenagem de cima. Os dentes dela são cortados em ângulo, como um pedaço de filete de parafuso." },
    driven: { name: "Engrenagem movida", note: "A engrenagem de baixo, num eixo que aponta para outro lado. Os dentes dela ficam alinhados com os dentes inclinados onde as duas se encontram." },
    tooth: { name: "Dente marcado", note: "Um dente inclinado pintado de vermelho. Observe-o descer e deslizar sobre os dentes de baixo." }
  },
  controls: { angle: { label: "Eixos se cruzam em", options: { half: "Meio ângulo reto", right: "Um ângulo reto" } } },
  readouts: { in: "Motora", out: "Movida" },
  how: [
    "A engrenagem de cima gira num eixo deitado. Os dentes dela são cortados em ângulo. A engrenagem de baixo fica num eixo que aponta para outro lado. Onde as duas se encontram, os dentes inclinados ficam alinhados com os de baixo, então se encaixam.",
    "Enquanto a engrenagem de cima gira, cada dente inclinado empurra um dente de baixo e ao mesmo tempo desliza sobre ele. Os dois só se tocam num pontinho, então esta transmissão serve para cargas leves. A regra é simples. A inclinação dos dentes de cima mais a inclinação dos dentes de baixo é igual ao ângulo entre os eixos.",
    "Com os eixos em meio ângulo reto, os dentes de baixo são retos, então a inclinação de cima faz tudo. Experimente Um ângulo reto. Agora a engrenagem de baixo também tem dentes inclinados, e as duas inclinações somam um ângulo reto."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown, que mostra uma engrenagem de dentes inclinados sobre uma de dentes retos num eixo em ângulo. Os suportes, a base, os tamanhos, os ângulos e o número de dentes foram inventados. O par em ângulo reto foi acrescentado para mostrar como as inclinações se somam.",
  values: {},
  text: "Diferentes tipos de engrenagens para transmitir movimento rotativo de um eixo para outro disposto obliquamente em relação a ele."
});
