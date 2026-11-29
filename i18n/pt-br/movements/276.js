M507.tr(276, {
  title: "Came de largura constante",
  lede: "Um came de três lóbulos gira num eixo. Dois pinos numa barra encostam nele, um de cada lado. O came tem o mesmo tamanho em toda direção que passa pelo centro, então os dois pinos continuam encostados e a barra desliza de um lado para o outro.",
  alt: "Um came de três lóbulos num eixo. Uma barra horizontal atrás dele tem um pino pequeno de cada lado do came, na altura do eixo. Quando o came gira, a barra desliza para a esquerda e para a direita.",
  parts: {
    cam: { name: "Came", note: "Uma forma arredondada com três braços. Medido em linha reta pelo centro, ele tem o mesmo tamanho em toda direção." },
    bar: { name: "Barra", note: "Desliza na horizontal em duas guias. O eixo passa por uma fenda nela." },
    face: { name: "Pinos", note: "Dois pinos pequenos presos à barra, um de cada lado do came. Observe que o came nunca solta nenhum dos dois." }
  },
  controls: { r: { label: "Lóbulos", options: { "20": "Rasos", "33": "Como no desenho", "42": "Fundos" } } },
  readouts: { x: "Barra", s: "Curso" },
  how: [
    "O came gira num eixo fixo. Os dois pinos da barra ficam sempre à mesma distância um do outro. Medido em linha reta pelo centro do came, em qualquer direção, o came tem esse mesmo tamanho. Por isso os dois pinos continuam encostados nele.",
    "Quando um lóbulo aponta para um pino, o outro pino encosta na parte estreita do lado oposto. A barra é empurrada na direção do lóbulo. A barra desliza de um lado para o outro três vezes a cada volta do came.",
    "Experimente as três profundidades de lóbulo. Lóbulos mais fundos fazem a barra deslizar mais longe. Os pinos continuam encostados no came o tempo todo."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. A forma é um contorno de três lóbulos cujo tamanho pelo centro é o mesmo em toda direção, para os pinos poderem encostar nele com exatidão. Os pinos são pequenos para caber nas partes estreitas. A fenda do eixo, a placa de trás, as guias e o comprimento da barra foram inventados. As opções de lóbulo mudam a profundidade dos lóbulos.",
  values: {},
  text: "O movimento rotativo contínuo do came dá um movimento retilíneo alternado à barra. O came tem diâmetro igual em todas as direções, medido através do seu centro."
});
