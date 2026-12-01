M507.tr(15, {
  title: "Poleas de White",
  lede: "Dos motones, cada uno con una rueda tallada con tres ranuras de distinto tamaño. Una cuerda va y viene entre ellos, así que seis cuerdas se reparten el peso. Las ranuras tienen un tamaño tal que cada rueda gira de una pieza y la cuerda nunca roza.",
  alt: "Dos motones, uno colgado de una viga y otro que lleva un peso. Cada uno tiene una rueda con tres ranuras que bajan de tamaño en escalones. Una cuerda va y viene entre las ranuras y baja hasta un pequeño cabrestante.",
  parts: {
    upper: { name: "Motón de arriba", note: "Cuelga de la viga y no se mueve. El extremo de la cuerda está atado a su parte de abajo." },
    lower: { name: "Motón de abajo", note: "Sostiene el peso y sube con él." },
    sheaves: { name: "Ruedas con ranuras", note: "Cada rueda tiene tres ranuras. La de abajo tiene los tamaños 1, 3 y 5, la de arriba 2, 4 y 6. La franja oscura muestra cómo giran." },
    rope: { name: "Cuerda", note: "Una cuerda larga desde el extremo atado hasta el cabrestante. Cada tramo tiene una marca roja: cuanto más cerca del cabrestante, más rápido va." },
    weight: { name: "Peso", note: "100 kg, repartidos entre las seis cuerdas que sostienen el motón de abajo." },
    winch: { name: "Cabrestante de mano", note: "Recoge la cuerda. Hace el trabajo de una mano que tira." }
  },
  controls: { k: { label: "Cada motón tiene", options: { solid: "Una rueda con ranuras", loose: "Poleas locas" } } },
  readouts: { r: "Cuerda recogida", l: "Peso elevado" },
  how: [
    "Cuenta las cuerdas entre los dos motones. Hay seis, y las seis sostienen el motón de abajo. Así que el cabrestante solo tiene que tirar de una sexta parte del peso.",
    "Ahora sube el peso un poco, por ejemplo 1 cm. Cada cuerda entre los motones debe acortarse 1 cm. Empieza por el extremo atado. La primera cuerda necesita 1 cm, así que 1 cm de cuerda pasa por la primera ranura de abajo. La siguiente cuerda necesita también su propio 1 cm, así que 2 cm pasan por la primera ranura de arriba. Luego 3, 4, 5 y 6 cm. Por eso el cabrestante recoge 6 cm.",
    "Una ranura el doble de grande lleva el doble de cuerda en una vuelta. Por eso las ranuras de tamaños 1, 3 y 5 abajo, y 2, 4 y 6 arriba, dejan que cada rueda gire como una sola pieza sin rozar. Prueba las poleas locas: son todas del mismo tamaño, así que cada una tiene que girar a su propia velocidad."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown da la potencia como de 1 a 7. Si se cuentan las cuerdas de su dibujo, seis sostienen el motón de abajo, lo que da de 1 a 6, y eso es lo que muestra el modelo. Brown deja colgando el extremo de la cuerda; se añadió un pequeño cabrestante para tirar de él. El peso, los tamaños y el lugar donde se ata el extremo de la cuerda son inventados. Las ruedas de verdad todavía rozan un poco en sus pasadores.",
  text: "Representa las que se conocen como poleas de White, que pueden hacerse con poleas locas separadas, o bien se pueden tallar una serie de ranuras en un bloque macizo, con los diámetros proporcionales a la velocidad de la cuerda; es decir, 1, 3 y 5 para un bloque, y 2, 4 y 6 para el otro. Potencia como 1 a 7."
});
