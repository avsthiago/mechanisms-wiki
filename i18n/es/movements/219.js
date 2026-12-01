M507.tr(219, {
  title: "Rueda de corona excéntrica y piñón",
  lede: "Un engranaje largo, llamado piñón, hace girar una rueda de corona, una rueda con los dientes de pie alrededor del borde. La rueda está fijada a su eje descentrada. Así el piñón encuentra su borde a veces cerca del eje y a veces lejos, y la rueda acelera y frena en cada vuelta.",
  alt: "Un anillo plano con dientes de pie alrededor del borde, sujeto por tres brazos a un eje vertical que está muy lejos del centro del anillo. Un piñón largo y acanalado en un eje horizontal cruza el borde. Su eje exterior gira en dos cojinetes sobre columnas. Un diente del anillo es rojo.",
  parts: {
    drive: { name: "Piñón largo", note: "Un engranaje pequeño con dientes muy largos. Gira a velocidad constante. El borde de la rueda puede encontrarlo en cualquier punto de su longitud. La franja roja de su extremo muestra que gira." },
    driven: { name: "Rueda de corona", note: "Un anillo con los dientes de pie por arriba. Fíjate en el diente rojo: va rápido cerca del eje y despacio lejos de él." },
    arms: { name: "Brazos y eje", note: "Tres brazos sujetan el anillo al eje vertical. El eje no está en el centro del anillo, así que el anillo gira en torno a él de forma descentrada." }
  },
  controls: { off: { label: "Centro de la rueda", options: { far: "Muy lejos del eje", near: "Un poco desplazado", on: "En el eje" } } },
  speed: { label: "Velocidad del piñón" },
  readouts: { out: "Rueda de corona", reach: "Del eje" },
  how: [
    "El piñón gira a velocidad constante. Cada uno de sus dientes empuja un diente del anillo al pasar. El anillo está sujeto a su eje muy descentrado, así que todo el anillo oscila alrededor del eje.",
    "Mira dónde cruza el borde al piñón. A veces está cerca del eje y a veces lejos. Cerca, el empuje del piñón actúa sobre un brazo corto, y la rueda gira rápido. Lejos, el mismo empuje tiene que llevar el borde por un círculo mucho mayor, y la rueda gira despacio. El piñón es largo para que sus dientes lleguen al borde esté donde esté.",
    "Mira a la vez las lecturas de Del eje y de Rueda de corona. Luego elige En el eje. Ahora el borde siempre cruza el piñón en el mismo punto, y la velocidad se mantiene igual en toda la vuelta."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. El piñón de Brown es largo y acanalado, así que aquí es un piñón con dientes a lo largo de toda su longitud, y el borde se desliza por él al oscilar la rueda. Sus dientes encuentran los del anillo con una ligera inclinación cuando el borde está lejos del centro del piñón; una rueda real necesitaría dientes con una forma especial para eso. Los cojinetes, las columnas, la base, el cojinete del pie bajo el eje, la forma de los brazos, los tamaños y el número de dientes están inventados. Las otras dos posiciones de la rueda se añadieron para comparar.",
  values: {},
  text: "Movimiento circular variable mediante rueda de corona y piñón. La rueda de corona está colocada excéntricamente respecto al eje, y por eso el radio relativo cambia."
});
