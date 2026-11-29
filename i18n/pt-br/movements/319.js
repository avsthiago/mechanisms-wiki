M507.tr(319, {
  title: "Balanço compensado",
  lede: "O balanço de um bom relógio de bolso tem o aro cortado em duas metades. Cada metade é feita de latão e aço presos juntos. Quando esquenta, as metades se curvam para dentro, e o relógio marca o mesmo tempo.",
  alt: "Um balanço visto de frente. Uma barra reta passa de cima a baixo por um cubo redondo, com um pequeno parafuso em cada ponta. Da ponta de cima, uma tira curva dá a volta pelo lado direito, e da ponta de baixo outra dá a volta pelo lado esquerdo. Cada tira leva um bloco mais ou menos na metade do caminho e para antes de chegar à barra.",
  parts: {
    bar: { name: "Barra e cubo", note: "O meio do balanço. Os parafusos nas pontas servem para acertar o relógio. As metades do aro são presas às pontas dela." },
    rim: { name: "Metades do aro", note: "Cada metade é de latão por fora e aço por dentro, presos juntos. A ponta livre pode se curvar para dentro ou para fora." },
    weights: { name: "Pesos", note: "Dois pesinhos no aro. Observe-os se aproximar do meio quando esquenta." },
    spring: { name: "Mola do balanço", note: "Uma mola fina e enrolada atrás do balanço. Ela puxa o balanço de volta para o meio, então ele continua oscilando." }
  },
  controls: { temp: { label: "Temperatura" } },
  readouts: { plain: "Balanço comum", this: "Este balanço" },
  how: [
    "O balanço oscila de um lado para o outro sobre a mola. Mude a temperatura e observe as pontas livres do aro. Quando está quente, elas se curvam para dentro e aproximam os pesos do meio. Quando está frio, elas se abrem para fora.",
    "O calor atrasa um relógio comum. O balanço fica um pouco maior e a mola fica um pouco mais fraca. Um balanço com o peso longe é lento para girar, e um com o peso perto do meio é rápido. Então puxar os pesos para dentro acelera o balanço de novo. O latão de fora se expande mais do que o aço de dentro, e isso curva cada metade para dentro.",
    "O movimento real é pequeno demais para ver, e o modelo o faz muito maior. Experimente 5 °C, depois 35 °C, e compare o balanço comum com este."
  ],
  note: "Este modelo foi refeito a partir do desenho de Brown. A mola, o bloco que a segura, a placa de trás e as medidas foram inventados. O balanço oscila bem mais devagar do que um de verdade. A curvatura é feita bem maior do que a real para que você possa vê-la. Os valores mostrados consideram que um balanço comum com mola de aço atrasa 11 segundos por dia para cada grau a mais, e dimensionam a curvatura real para anular isso na posição quente.",
  values: { " s a day": " s por dia" },
  text: "Balanço compensado. t, a, t', é a barra principal do balanço, com parafusos de ajuste para regulagem nas pontas. t e t' são duas barras compostas, cujo lado de fora é de latão e o de dentro de aço, levando pesos, b, b'. Quando o calor aumenta, essas barras são curvadas para dentro pela maior expansão do latão, e os pesos são assim puxados para dentro, diminuindo a inércia do balanço. Quando o calor diminui, produz-se o efeito contrário. Este balanço compensa tanto a própria expansão e contração quanto a da mola do balanço."
});
