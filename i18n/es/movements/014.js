M507.tr(14, {
  title: "Motones y polipasto",
  lede: "Una cuerda va y viene entre dos grupos de poleas. Te deja levantar un peso grande con un tirón pequeño. A cambio, tienes que recoger mucha más cuerda.",
  alt: "Dos motones, uno colgado de una viga y otro que lleva un peso, unidos por una cuerda que va y viene entre ellos y baja hasta un pequeño cabrestante en el suelo.",
  parts: {
    upper: { name: "Motón de arriba", note: "Cuelga de la viga y no se mueve." },
    lower: { name: "Motón de abajo", note: "Sostiene el peso y sube con él." },
    sheaves: { name: "Poleas", note: "Ruedas por las que pasa la cuerda. Las más cercanas al cabrestante giran más rápido." },
    rope: { name: "Cuerda", note: "Una cuerda larga. Un extremo está atado al motón de arriba y el cabrestante tira del otro. Fíjate en la marca roja para ver cuánto se mueve." },
    weight: { name: "Peso", note: "100 kg, repartidos entre todas las cuerdas que sostienen el motón de abajo." },
    winch: { name: "Cabrestante de mano", note: "Recoge la cuerda. Hace el trabajo de una persona que tira." }
  },
  controls: { n: { label: "Poleas en cada motón" } },
  readouts: { f: "Tirón necesario", r: "Cuerda recogida", l: "Peso elevado" },
  how: [
    "Cuenta las cuerdas entre los dos motones. Cada polea del motón de abajo tiene una cuerda que sube por cada lado. Así, 4 poleas dan 8 cuerdas, y las 8 sostienen juntas el peso.",
    "En realidad es una sola cuerda larga, así que todas sus partes tiran con la misma fuerza. Con 8 partes que se reparten 100 kg, cada parte soporta 12,5 kg. El cabrestante solo tiene que sostener una parte. Esa es la regla de Brown: divide el peso entre el doble de poleas de abajo.",
    "Hay una pega. Para subir el peso 1 cm, las 8 partes deben acortarse 1 cm, así que hay que recoger 8 cm de cuerda. Menos fuerza, más cuerda. Prueba 1 polea, luego 4, y compara."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown muestra el extremo de la cuerda colgando suelto; se añadió el cabrestante para que tenga adónde ir. Las poleas de verdad rozan y la cuerda de verdad pesa, así que un polipasto real necesita algo más de tirón que el mostrado aquí.",
  values: { " kg of 100": " kg de 100" },
  text: "Motones y polipasto. La potencia que se obtiene con este artificio se calcula así: se divide el peso entre el doble del número de poleas del motón inferior; el cociente es la potencia necesaria para equilibrar el peso."
});
