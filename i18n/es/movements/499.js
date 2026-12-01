M507.tr(499, {
  title: "Manómetro de Bourdon",
  lede: "Un tubo de metal curvado intenta enderezarse cuando sube la presión dentro de él. Sus dos extremos libres se separan un poco. Unos eslabones, una palanca con dientes y un engranaje pequeño convierten ese movimiento pequeño en un gran giro de la aguja.",
  alt: "Un manómetro redondo visto de frente. Un tubo de metal plano, curvado casi hasta formar un anillo, está sujeto en lo alto. Sus dos extremos libres, abajo, tiran de dos eslabones unidos a una palanca con dientes, que gira un engranaje pequeño con una aguja larga sobre una escala curva.",
  parts: {
    tube: { name: "Tubo curvado", note: "Un tubo plano, cerrado por los dos extremos y sujeto en lo alto. La presión dentro de él lo hace enderezarse, así que sus extremos se separan." },
    sector: { name: "Eslabones y palanca con dientes", note: "Cada extremo del tubo tira de un eslabón. Los eslabones giran una palanca con dientes de engranaje en su parte alta, llamada sector." },
    pinion: { name: "Engranaje pequeño y aguja", note: "El sector gira este engranaje pequeño, llamado piñón, y la aguja está fijada a su eje. Fíjate en la aguja roja." },
    dial: { name: "Escala", note: "Marcada de 0 a 10 bar. Un bar es casi el empuje del aire que nos rodea." },
    case: { name: "Caja", note: "Guarda todo. La presión entra por el vástago de abajo y un tubo fino por detrás la lleva hasta el tubo." }
  },
  controls: { p: { label: "Presión", unit: " bar", presets: { "0": "Ninguna", "5": "Mitad", "10": "Total" } } },
  readouts: { p: "Presión", a: "Aguja" },
  how: [
    "El tubo es plano, no redondo, y está curvado casi hasta formar un anillo. Está sujeto con firmeza en lo alto, y sus dos extremos están libres. Cuando entra vapor o agua, la presión intenta hacer redondo el tubo plano. Un tubo plano que se vuelve más redondo también se vuelve más recto, así que el anillo se abre y sus extremos se separan.",
    "Los extremos se mueven solo un poco. Cada uno tira de un eslabón. Un eslabón tira de la parte alta de la palanca con dientes y el otro tira de la parte baja, así que los dos la giran hacia el mismo lado. Los dientes están lejos del pasador de la palanca y giran un engranaje mucho más pequeño. Por eso la aguja gira mucho más de lo que se mueven los extremos del tubo.",
    "Cuando la presión baja, el metal elástico se enrolla de vuelta y la aguja regresa. Mueve la presión de Ninguna a Total y fíjate en la distancia entre los extremos del tubo."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Los extremos de un tubo real se mueven cerca de un milímetro; aquí se mueven muchas veces más, para que puedas verlo. El tubo de detrás del tubo, los tamaños, el número de dientes y la escala de 0 a 10 bar son inventados.",
  values: {},
  keep: ["bar"],
  text: "Manómetro aneroide, conocido como \"manómetro de Bourdon\", por el nombre de su inventor, un francés. B es un tubo curvado, cerrado en sus extremos, sujeto en C, en el medio de su longitud, y con los extremos libres. La presión del vapor o de otro fluido admitido en el tubo tiende a enderezarlo más o menos, según su intensidad. Los extremos del tubo están unidos a una pieza en forma de sector dentado que engrana con un piñón en el eje de una aguja, la cual indica la presión en una esfera."
});
