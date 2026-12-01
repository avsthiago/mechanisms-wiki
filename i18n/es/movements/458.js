M507.tr(458, {
  title: "Polea y dos cubos",
  lede: "Una cuerda pasa por una rueda con un cubo en cada extremo. Cuando un cubo baja, el otro sube. Es una forma común de sacar agua de un pozo.",
  alt: "Una caseta pequeña sobre un pozo. Una polea cuelga del techo. Una cuerda pasa por ella con un cubo en cada extremo. Un cubo está arriba y el otro cuelga hondo en el pozo.",
  parts: {
    pulley: { name: "Polea", note: "La rueda por la que pasa la cuerda. Gira hacia donde se mueva la cuerda. Fíjate en la marca roja que tiene." },
    rope: { name: "Cuerda", note: "Una sola cuerda con un cubo atado a cada extremo. Las marcas rojas muestran cómo se mueve." },
    bucket: { name: "Cubos", note: "Se llenan de agua en el fondo del pozo y se vacían arriba." }
  },
  controls: { load: { label: "Agua en el cubo", options: { half: "Medio lleno", full: "Lleno" } } },
  readouts: { pull: "Tirón necesario", lift: "Agua subida" },
  how: [
    "La cuerda es de una sola pieza. Cuando un cubo baja, el otro tiene que subir la misma distancia. La polea solo cambia la dirección de la cuerda.",
    "El cubo lleno pesa más que el vacío, así que quiere caer. Para subirlo, tiras hacia abajo del cubo vacío. Solo tiras de la diferencia entre los dos pesos.",
    "Prueba Medio lleno, luego Lleno. Mira cómo cambia la lectura de Tirón necesario."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. La caseta, el eje, el agua del fondo del pozo y los pesos son inventados. Un ritmo constante hace el papel de la persona que tira. El escalón del poste en el dibujo de Brown se muestra como un pequeño estante.",
  values: {},
  text: "La polea común y cubos para sacar agua ; el cubo vacío es tirado hacia abajo para subir el lleno."
});
