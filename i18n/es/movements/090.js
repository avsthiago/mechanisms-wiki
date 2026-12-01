M507.tr(90, {
  title: "Excéntrica con yugo",
  lede: "Un disco redondo está fijo en un eje, pero descentrado. Esto se llama excéntrica. Gira dentro de un armazón largo y plano llamado yugo, y lo empuja de lado a lado. Las varillas del yugo se deslizan por guías rectas y nunca se inclinan.",
  alt: "Un disco redondo en un eje, descentrado, dentro de un armazón ovalado alto. De cada lado del armazón sale una varilla recta que se desliza por una guía fija.",
  parts: {
    disc: { name: "Disco excéntrico", note: "Un disco redondo fijo en el eje, lejos de su centro. La clavija roja marca el centro del disco. Fíjate en cómo da vueltas alrededor del eje." },
    yoke: { name: "Yugo", note: "Un armazón alto cuyos lados interiores rectos apenas tocan el disco. El disco puede deslizarse hacia arriba y hacia abajo dentro de él, pero empuja el yugo a izquierda y derecha." },
    rods: { name: "Varillas", note: "Fijas al yugo a cada lado. Se deslizan por guías fijas, así que se mueven en línea recta." }
  },
  controls: { e: { label: "Descentrado del disco", options: { "14": "Pequeño", "28": "Como en el dibujo", "38": "Grande" } } },
  readouts: { x: "Recorrido de la varilla" },
  how: [
    "El eje gira, y el disco gira con él. El disco no está centrado en el eje, así que su centro describe un círculo pequeño. Fíjate en la clavija roja.",
    "Los lados interiores del yugo son rectos y verticales. Cuando el centro del disco sube o baja, el disco simplemente se desliza a lo largo de ellos. Cuando se mueve a izquierda o derecha, empuja el yugo con él. Así, el yugo y sus varillas solo van a izquierda y derecha, y las varillas nunca se inclinan.",
    "Las varillas recorren el doble de la distancia a la que el centro del disco está del eje. Prueba Pequeño, luego Grande, y mira cómo cambia el recorrido."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Las guías de las varillas, el cojinete detrás del eje, la base y los tamaños son inventados. El yugo se hizo lo bastante alto para el descentrado más grande. Los otros descentrados se añadieron para comparar.",
  text: "Una modificación de la anterior; se sustituye el collar circular por un yugo alargado, para evitar la necesidad de cualquier movimiento vibratorio de la varilla, que trabaja en guías fijas."
});
