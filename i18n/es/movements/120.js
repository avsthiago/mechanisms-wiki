M507.tr(120, {
  title: "Mordazas dentadas",
  lede: "Dos mordazas curvas oscilan sobre un mismo pasador, como unas tenazas. Cada mordaza la mueve un brazo dentado, y un eje pequeño hace girar los dos brazos. Girar un poco el eje cierra las mordazas sobre lo que haya entre ellas, y agarran con muchísima fuerza.",
  alt: "Dos mordazas curvas, abiertas hacia arriba como una C, unidas por un pasador redondo. Bajo el pasador, un brazo dentado pequeño y un aro curvo dentado se miran. Entre ellos hay un eje con dos engranajes pequeños, uno tocando cada uno. Unas marcas rojas señalan las puntas de las mordazas.",
  parts: {
    drive: { name: "Eje y piñones", note: "Un eje lleva dos engranajes pequeños, llamados piñones. Un piñón toca cada brazo dentado, así que una vuelta del eje mueve los dos." },
    driven: { name: "Mordaza con dientes por fuera", note: "La mordaza izquierda. Su brazo tiene dientes en el borde exterior, y el piñón de arriba los empuja. Fíjate en la punta roja." },
    out: { name: "Mordaza con dientes por dentro", note: "La mordaza derecha. Su brazo es un aro curvo con dientes en el borde interior, y el piñón de abajo los empuja." }
  },
  controls: { work: { label: "Entre las mordazas", options: { none: "Nada", rod: "Barra delgada", bar: "Barra gruesa" } } },
  readouts: { turns: "Eje", gap: "Abertura de las mordazas" },
  how: [
    "El eje hace girar los dos piñones. El piñón de arriba empuja el brazo de dientes exteriores en un sentido. El piñón de abajo empuja el aro de dientes interiores en el otro sentido. Así las dos mordazas oscilan una hacia la otra.",
    "Los piñones son pequeños y los brazos grandes, así que el eje da unas cuatro vueltas por cada vuelta de una mordaza. Cada mordaza se mueve despacio pero empuja con unas cuatro veces la fuerza que hace girar el eje. Por eso las mordazas agarran con tanta fuerza.",
    "Prueba Nada, luego Barra delgada, luego Barra gruesa. Las mordazas se detienen cuando la tocan, y el eje se detiene con ellas. Fíjate en la abertura y en las vueltas del eje."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown muestra las dos mordazas, los dos brazos dentados y el eje. El pasador, la placa, las medidas y el número de dientes son inventados. Los dos brazos están uno detrás del otro para que no se toquen. El eje oscila de un lado a otro, porque los brazos solo tienen un tramo corto de dientes. La barra delgada y la gruesa se añadieron para mostrar las mordazas agarrando.",
  values: { " turns": " vueltas" },
  text: "Cada mordaza está unida a uno de los dos segmentos, uno de los cuales tiene dientes por fuera y el otro dientes por dentro. Al girar el eje que lleva los dos piñones, uno de los cuales engrana con un segmento y el otro con el otro, las mordazas se juntan con gran fuerza."
});
