M507.tr(89, {
  title: "Excéntrica",
  lede: "Un disco redondo está fijo en un eje, pero descentrado. Esto se llama excéntrica. Al girar el eje, el disco se bambolea y empuja una varilla de un lado a otro. Las máquinas de vapor lo usaban para abrir y cerrar sus válvulas.",
  alt: "Un disco redondo en un eje, descentrado, gira dentro de un anillo sujeto a su alrededor en dos mitades atornilladas entre sí. Una varilla atornillada al anillo va hacia la derecha, hasta un bloque pequeño que se desliza entre dos carriles.",
  parts: {
    disc: { name: "Disco excéntrico", note: "Un disco redondo fijo en el eje, lejos de su centro. La clavija roja marca el centro del disco. Fíjate en cómo da vueltas alrededor del eje." },
    strap: { name: "Collar", note: "Un anillo en dos mitades, atornilladas alrededor del disco. El disco gira dentro de él, así que el collar solo se desplaza y se inclina." },
    rod: { name: "Varilla de la excéntrica", note: "Está atornillada al collar, así que los dos se mueven como una sola pieza. Se inclina un poco mientras el disco da vueltas." },
    valve: { name: "Corredera y varilla de la válvula", note: "Un bloque que se desliza entre dos carriles fijos, con una varilla recta al otro lado. En una máquina, esta varilla accionaría la válvula." }
  },
  controls: { e: { label: "Descentrado del disco", options: { "18": "Pequeño", "28": "Medio", "37.5": "Como en el dibujo" } } },
  readouts: { x: "Recorrido de la varilla", a: "Inclinación de la varilla" },
  how: [
    "El eje gira, y el disco gira con él. El disco no está centrado en el eje, así que su centro describe un círculo pequeño. Fíjate en la clavija roja.",
    "El collar rodea el disco como un cuello holgado. No puede girar, porque la varilla lo sujeta, así que solo sigue el centro del disco. Cuando la clavija está a la derecha, la varilla es empujada hacia fuera. Cuando está a la izquierda, la varilla es tirada hacia atrás. Funciona como una manivela, pero el eje puede pasar de largo.",
    "La varilla recorre el doble de la distancia a la que el centro del disco está del eje. Prueba Pequeño, luego Como en el dibujo, y mira cómo crecen el recorrido y la inclinación."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Los carriles y el bloque deslizante del extremo de la varilla, el cojinete detrás del eje, la base y los tamaños son inventados. La varilla de Brown se sale del borde del dibujo. Los descentrados más pequeños se añadieron para comparar.",
  text: "Una excéntrica usada generalmente en el cigüeñal para comunicar el movimiento rectilíneo alternativo a las válvulas de las máquinas de vapor, y a veces usada para bombear."
});
