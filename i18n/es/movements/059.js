M507.tr(59, {
  title: "Dos velocidades con engranajes",
  lede: "Una correa de un tambor puede hacer girar un eje despacio, deprisa o dejarlo parado. Solo tienes que deslizar la correa hacia un lado, a otra polea. El tambor de arriba sigue girando a la misma velocidad todo el tiempo.",
  alt: "Un tambor, arriba, mueve una correa que baja hasta tres poleas estrechas, una junto a otra. La polea del medio está fija a un eje con un engranaje pequeño en su extremo izquierdo. La polea de la derecha está fija a un tubo con un engranaje grande en su extremo derecho. Estos engranajes engranan con un engranaje grande y uno pequeño de un eje inferior. Una horquilla sujeta la correa.",
  parts: {
    drive: { name: "Tambor", note: "Un tambor en el eje de arriba, movido por un motor. Es lo bastante ancho para la correa en cualquier posición." },
    slow: { name: "Eje principal", note: "Lleva la polea del medio y un engranaje pequeño en su extremo izquierdo. El engranaje pequeño hace girar despacio el engranaje grande de abajo." },
    fast: { name: "Tubo", note: "Un tubo que gira sobre el eje principal, llamado eje hueco. Lleva la polea de la derecha y un engranaje grande en su extremo derecho." },
    out: { name: "Eje inferior", note: "Lleva un engranaje grande a la izquierda y uno pequeño a la derecha. Su velocidad depende de en qué polea esté la correa." },
    belt: { name: "Correa, horquilla y polea loca", note: "La horquilla desliza la correa de una polea a otra. La polea loca no está fija a su eje. Con la correa en ella, gira sola." }
  },
  controls: { band: { label: "Correa en", options: { loose: "Loca", slow: "Lenta", fast: "Rápida" } } },
  readouts: { d: "Tambor", l: "Eje inferior" },
  how: [
    "La correa va del tambor a una de las tres poleas. Solo la polea que está bajo la correa es arrastrada. La horquilla desliza la correa de una polea a la siguiente mientras el tambor sigue girando.",
    "La polea del medio está fija al eje principal, que tiene un engranaje pequeño en su extremo izquierdo. La polea de la derecha está fija a un tubo alrededor del eje principal, con un engranaje grande en su extremo derecho. Un engranaje pequeño hace girar despacio un engranaje grande de abajo. Un engranaje grande hace girar deprisa un engranaje pequeño de abajo.",
    "Los dos pares de engranajes están siempre engranados. Así, cuando un par mueve el eje inferior, el eje inferior también hace girar el otro engranaje de arriba. Prueba Lenta, luego Rápida, y fíjate en el eje inferior. Un signo menos significa que gira en sentido contrario al tambor."
  ],
  note: "Este modelo está reconstruido a partir del dibujo y de la descripción de Brown. Los tamaños, el número de dientes, los cojinetes y el armazón son inventados. Brown dibuja la correa en la polea loca; aquí empieza en la polea lenta para que el modelo se abra en movimiento. Brown no muestra cómo se mueve la correa, así que se añadió la horquilla deslizante. Tampoco dice en qué gira la polea loca; aquí gira libre en el eje principal.",
  values: {},
  text: "Para transmitir dos velocidades mediante engranajes. La correa se muestra en la polea loca, la de la izquierda de las tres de abajo. La polea del medio está fija en el mismo eje que el piñón pequeño, y la polea de la derecha en un eje hueco, en cuyo extremo está fijo el engranaje recto grande. Cuando la correa está en la polea del medio se transmite un movimiento lento al eje de abajo; pero cuando está en la polea de la derecha se da una velocidad rápida, proporcional al diámetro de los engranajes"
});
