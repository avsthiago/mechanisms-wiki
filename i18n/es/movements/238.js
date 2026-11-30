M507.tr(238, {
  title: "Escape de paletas",
  lede: "Una rueda en forma de estrella está sujeta por una pieza oscilante con dos ganchos. Cada oscilación deja que la estrella gire media punta. Un péndulo marca el ritmo, así que la rueda avanza en pasos regulares.",
  alt: "Una pequeña rueda de estrella de seis puntas gira sobre un pasador. Abajo y a la derecha cuelga una pieza plana y grande con forma de gancho, articulada en un pasador. Su parte superior plana, a la izquierda, atrapa una punta de la estrella, y la punta enroscada de su brazo sube por el lado derecho de la estrella para atrapar otra. Un péndulo cuelga del pivote.",
  parts: {
    star: { name: "Rueda de escape", note: "Una rueda en forma de estrella, llamada rueda de escape. Un peso, que no se muestra, intenta hacerla girar siempre. Fíjate en la punta roja para seguirla en su giro." },
    anchor: { name: "Paletas", note: "Oscila sobre su pasador. Su parte superior plana, a la izquierda, y la punta en gancho de su brazo son los dos ganchos, llamados paletas." },
    pend: { name: "Péndulo", note: "Está fijo a la pieza de las paletas y oscila con ella. Su longitud decide lo deprisa que oscila." }
  },
  controls: { len: { label: "Longitud del péndulo", presets: { 120: "Corto", 180: "Medio", 240: "Largo" } } },
  readouts: { beat: "Pulsos", star: "Estrella" },
  how: [
    "El peso intenta hacer girar la rueda de estrella en sentido contrario a las agujas del reloj. Una punta de la estrella descansa en la parte superior plana de la pieza de las paletas y no puede moverse. El péndulo hace oscilar la pieza hacia el otro lado, la parte plana baja y la estrella gira.",
    "Al oscilar la pieza, su brazo en gancho se acerca por el lado lejano de la estrella. Una segunda punta choca con el gancho y se detiene. Cuando el péndulo vuelve, el gancho se aparta y la parte plana sube de nuevo para atrapar la siguiente punta. Cada oscilación deja que la estrella avance media punta. Si miras con atención, verás que la estrella es empujada un poco hacia atrás cada vez, antes de avanzar.",
    "El péndulo decide el ritmo. Un péndulo largo oscila más despacio, así que los pulsos están más separados y la estrella gira más lentamente. Prueba Corto, luego Largo, y cuenta los pulsos."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. El péndulo, los pasadores, la placa de base y el peso que mueve la estrella (que no está) están inventados. Las puntas de la estrella se hicieron más largas y el gancho se acercó un poco para que las dos paletas lleguen a las puntas. En un reloj real, cada empuje de una punta también da al péndulo un pequeño golpe que lo mantiene en marcha. Aquí se supone que el péndulo es pesado, así que oscila con regularidad y los golpes no están.",
  values: { " a min": " por min" },
  text: "Un escape. D es la rueda de escape, y C y B las paletas. A es el eje de las paletas."
});
