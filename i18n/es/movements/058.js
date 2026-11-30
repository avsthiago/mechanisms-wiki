M507.tr(58, {
  title: "Tres velocidades con engranajes",
  lede: "Una correa de un tambor puede hacer girar un eje a tres velocidades distintas, o dejarlo parado. Solo tienes que deslizar la correa hacia un lado, a otra polea. El tambor de arriba sigue girando a la misma velocidad todo el tiempo.",
  alt: "Un tambor ancho, arriba, mueve una correa que baja hasta cuatro poleas estrechas, una junto a otra. Tres de ellas están en ejes metidos uno dentro de otro. Cada uno de esos ejes lleva un engranaje de distinto tamaño. Los tres engranajes engranan con tres engranajes de un eje inferior. Una horquilla sujeta la correa.",
  parts: {
    drive: { name: "Tambor", note: "Un tambor ancho en el eje de arriba, movido por un motor. Es lo bastante ancho para la correa en cualquier posición." },
    slow: { name: "Eje principal", note: "El eje delgado del medio de los otros. Su polea está junto a la polea loca, y el engranaje más pequeño está en su extremo lejano." },
    mid: { name: "Tubo interior", note: "Un tubo que gira sobre el eje principal. Lleva la segunda polea y un engranaje de tamaño medio." },
    fast: { name: "Tubo exterior", note: "Un tubo más corto que gira sobre el tubo interior. Lleva la polea del extremo y el engranaje más grande, junto a las poleas." },
    out: { name: "Eje inferior", note: "Lleva tres engranajes que engranan con los tres engranajes de arriba. Su velocidad depende de en qué polea esté la correa." },
    belt: { name: "Correa, horquilla y polea loca", note: "La horquilla desliza la correa de una polea a otra. La polea loca no está fija a su eje. Con la correa en ella, gira sola." }
  },
  controls: { band: { label: "Correa en", options: { loose: "Loca", slow: "Lenta", mid: "Media", fast: "Rápida" } } },
  readouts: { d: "Tambor", l: "Eje inferior" },
  how: [
    "La correa va del tambor a una de las cuatro poleas. Solo la polea que está bajo la correa es arrastrada. La horquilla desliza la correa de una polea a la siguiente mientras el tambor sigue girando.",
    "Tres de las poleas están en ejes metidos uno dentro de otro, así que cada una puede girar por su cuenta. Cada uno de estos ejes tiene en el otro extremo un engranaje de distinto tamaño. Un engranaje pequeño hace girar despacio un engranaje grande de abajo. Un engranaje grande hace girar deprisa un engranaje pequeño de abajo.",
    "Los tres pares de engranajes están siempre engranados. Así, cuando un par mueve el eje inferior, el eje inferior también hace girar los otros dos ejes de arriba, cada uno a su velocidad. Prueba Lenta, luego Media, luego Rápida, y fíjate en el eje inferior. Un signo menos significa que gira en sentido contrario al tambor."
  ],
  note: "Este modelo está reconstruido a partir del dibujo y de la descripción de Brown. Los tamaños, el número de dientes, los cojinetes y el armazón son inventados. Brown no muestra cómo se mueve la correa, así que se añadió la horquilla deslizante. Tampoco dice en qué gira la polea loca; aquí gira libre en el extremo del eje principal.",
  values: {},
  text: "Para transmitir tres velocidades distintas mediante engranajes. La parte inferior de la correa se muestra en una polea loca. La polea siguiente está fija en el eje principal, en cuyo otro extremo hay fijo un pequeño engranaje recto. La polea siguiente está fija en un eje hueco que gira sobre el eje principal, y a ella va sujeto un segundo engranaje recto, mayor que el primero. La cuarta y última polea, a la izquierda, está fija en otro eje hueco que gira suelto sobre el citado en último lugar, en cuyo otro extremo está fijo el engranaje recto todavía mayor, más cercano a la polea. Al hacer que la correa pase de una polea a otra, transmite tres velocidades distintas al eje de abajo."
});
