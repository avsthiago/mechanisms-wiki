M507.tr(286, {
  title: "Garra y levantador",
  lede: "Un eje se balancea de un lado a otro. Un brazo curvo sobre él, llamado garra, empuja hacia arriba un levantador plano fijado a una varilla vertical. La varilla levanta una válvula de una máquina de vapor y la deja caer cuando la garra vuelve.",
  alt: "Un brazo curvo sobre un eje redondo se extiende a la izquierda bajo un levantador largo y plano. El levantador está fijado a una varilla vertical a la derecha, con una pequeña válvula en su extremo inferior.",
  parts: {
    toe: { name: "Garra y eje oscilante", note: "Un brazo curvo sobre un eje que se balancea de un lado a otro. Es el que impulsa. Su punta empuja el levantador hacia arriba." },
    lifter: { name: "Levantador", note: "Un brazo largo con la cara inferior plana, fijado a la varilla. La garra lo empuja." },
    rod: { name: "Varilla elevadora", note: "Una varilla vertical sujeta por una guía, así que solo puede subir y bajar." },
    valve: { name: "Válvula", note: "Un disco en el extremo inferior de la varilla. Cierra la abertura que tiene debajo. Fíjate en cómo se levanta." }
  },
  controls: { a: { label: "Oscilación del eje", unit: " grados", presets: { "8": "Pequeña", "13": "Media", "18": "Grande" } } },
  speed: { label: "Velocidad de oscilación", unit: " balanceos/min" },
  readouts: { a: "Eje oscilante", l: "Válvula levantada", s: "La garra se desliza" },
  how: [
    "El eje gira un pequeño trecho, y la garra curva gira con él. La punta de la garra sube y empuja la cara inferior plana del levantador. El levantador, la varilla y la válvula suben juntos.",
    "La punta de la garra se mueve por una curva, pero el levantador solo puede subir en línea recta. Así que la punta también se desliza hacia un lado por el levantador mientras lo sube, un trecho corto. La guía mantiene la varilla vertical. Cuando el eje vuelve, el peso de la válvula baja el levantador sobre la garra otra vez.",
    "Prueba una oscilación pequeña del eje y luego una grande. Fíjate en cómo la válvula se separa de su asiento. Compara a qué altura llega y cuánto se desliza la garra."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown muestra solo la garra, el levantador y la varilla. La válvula y su asiento, la guía, el cojinete, la base y todos los tamaños son inventados. Se supone que el peso de la válvula mantiene el levantador apoyado en la garra.",
  values: {},
  text: "Garra y levantador para accionar las válvulas de vástago en las máquinas de vapor. La garra curva del eje oscilante actúa sobre el levantador unido a la varilla elevadora para subir la válvula."
});
