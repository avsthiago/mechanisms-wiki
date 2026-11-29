M507.tr(499, {
  title: "Manômetro de Bourdon",
  lede: "Um tubo de metal dobrado tenta se endireitar quando a pressão dentro dele sobe. As duas pontas livres se afastam um pouco. Elos, uma alavanca com dentes e uma engrenagem pequena transformam esse movimento pequeno num grande giro do ponteiro.",
  alt: "Um manômetro redondo visto de frente. Um tubo de metal achatado, dobrado quase num anel, é preso no alto. As duas pontas livres, embaixo, puxam dois elos ligados a uma alavanca com dentes, que gira uma engrenagem pequena com um ponteiro comprido sobre uma escala curva.",
  parts: {
    tube: { name: "Tubo dobrado", note: "Um tubo achatado, fechado nas duas pontas e preso no alto. A pressão dentro dele o faz se endireitar, então as pontas se afastam." },
    sector: { name: "Elos e alavanca com dentes", note: "Cada ponta do tubo puxa um elo. Os elos giram uma alavanca com dentes de engrenagem no alto, chamada setor." },
    pinion: { name: "Engrenagem pequena e ponteiro", note: "O setor gira esta engrenagem pequena, chamada pinhão, e o ponteiro é preso ao eixo dela. Observe o ponteiro vermelho." },
    dial: { name: "Escala", note: "Marcada de 0 a 10 bar. Um bar é quase a força que o ar em volta de nós faz." },
    case: { name: "Caixa", note: "Guarda tudo. A pressão entra pela haste embaixo, e um cano fino atrás a leva até o tubo." }
  },
  controls: { p: { label: "Pressão", unit: " bar", presets: { "0": "Nenhuma", "5": "Metade", "10": "Total" } } },
  readouts: { p: "Pressão", a: "Ponteiro" },
  how: [
    "O tubo é achatado, não redondo, e é dobrado quase num anel. Ele é preso com firmeza no alto, e as duas pontas ficam livres. Quando vapor ou água entra, a pressão tenta fazer o tubo achatado ficar redondo. Um tubo achatado que fica mais redondo também fica mais reto, então o anel se abre e as pontas se afastam.",
    "As pontas se movem só um pouco. Cada uma puxa um elo. Um elo puxa o alto da alavanca com dentes e o outro puxa a parte de baixo, então os dois a giram para o mesmo lado. Os dentes ficam longe do pino da alavanca e giram uma engrenagem bem menor. Por isso o ponteiro gira muito mais do que as pontas do tubo se movem.",
    "Quando a pressão cai, o metal elástico se enrola de volta e o ponteiro volta. Mova a pressão de Nenhuma até Total e observe a distância entre as pontas do tubo."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. As pontas de um tubo de verdade se movem cerca de um milímetro; aqui elas se movem muitas vezes mais, para você poder ver. O cano atrás do tubo, os tamanhos, o número de dentes e a escala de 0 a 10 bar foram inventados.",
  values: {},
  keep: ["bar"],
  text: "Manômetro aneroide, conhecido como \"manômetro de Bourdon\", pelo nome de seu inventor, um francês. B é um tubo dobrado, fechado nas pontas, preso em C, no meio de seu comprimento, e com as pontas livres. A pressão do vapor ou de outro fluido admitido no tubo tende a endireitá-lo mais ou menos, conforme a sua intensidade. As pontas do tubo são ligadas a uma peça em forma de setor dentado que engrena com um pinhão no eixo de um ponteiro, o qual indica a pressão num mostrador."
});
