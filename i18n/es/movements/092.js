M507.tr(92, {
  title: "Manivela y biela",
  lede: "Un volante pesado gira, y un pasador de su cara da vueltas en círculo. Una barra une el pasador con un bloque que solo puede deslizarse en línea recta. Así, el giro del volante se convierte en un empuje de ida y vuelta. Las máquinas de vapor funcionan de esta manera.",
  alt: "Un gran volante con radios, sobre un eje a la izquierda, con un pasador en la cara cerca del borde. Una barra plana va del pasador a un bloque a la derecha. El bloque se desliza entre dos barras fijas.",
  parts: {
    wheel: { name: "Volante y manivela", note: "Un volante pesado sobre un eje. Un brazo corto, la manivela, está fijado a su cara. El peso del volante lo mantiene girando con suavidad." },
    pin: { name: "Muñequilla", note: "El pasador en el extremo de la manivela. Da vueltas en círculo. Míralo." },
    rod: { name: "Biela", note: "Una barra plana que va de la muñequilla al bloque deslizante. Un extremo da vueltas en círculo y el otro va y viene, así que la barra se balancea de lado a lado." },
    block: { name: "Cruceta", note: "El bloque que se desliza entre dos barras fijas. Solo puede moverse en línea recta." }
  },
  controls: { l: { label: "Longitud de la biela", options: { "160": "Corta", "200": "Como en el dibujo", "320": "Larga" } } },
  readouts: { x: "Cruceta", v: "Velocidad", a: "Inclinación de la biela" },
  how: [
    "La muñequilla da vueltas en círculo. La biela empuja y tira del bloque, y las barras dejan que el bloque se mueva solo en línea recta. Una vuelta del volante hace un viaje de ida y uno de vuelta.",
    "El bloque no se mueve a un ritmo parejo. Se detiene un instante en cada extremo de su recorrido. Como la biela va inclinada, el bloque se mueve más rápido en la mitad del recorrido lejos del volante que en la mitad cercana.",
    "Prueba Corta, luego Larga. Una biela más larga se inclina menos, así que las dos mitades del recorrido se parecen más. Fíjate cómo la inclinación y la velocidad se reducen o aumentan."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. El eje, el cojinete, la base, los soportes bajo las barras guía, las tapas del pasador y todas las medidas son inventados. Las barras guía de Brown se salen por el borde del dibujo. Las bielas más corta y más larga se añadieron para comparar.",
  text: "Movimiento de manivela común."
});
