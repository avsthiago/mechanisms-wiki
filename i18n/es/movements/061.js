M507.tr(61, {
  title: "Dos velocidades con engranaje diferencial",
  lede: "Una correa que sale de un tambor puede hacer girar un eje a dos velocidades. En una polea, el eje gira tan rápido como el tambor. En la siguiente, unos engranajes escondidos dentro de la polea lo hacen girar al doble de velocidad.",
  alt: "Un tambor ancho, arriba, mueve una correa que baja hasta tres poleas de un eje inferior. Parte del borde de la polea de la derecha está cortada para mostrar tres engranajes cónicos en su interior. Una cinta con un peso colgado aprieta un tambor pequeño que está a su lado. Una horquilla sujeta la correa.",
  parts: {
    drive: { name: "Tambor", note: "Un tambor ancho en el eje de arriba, movido por una máquina. Es lo bastante ancho para que la correa esté en cualquier posición." },
    shaft: { name: "Eje y polea del medio", note: "La polea del medio está fija al eje. También lo está un engranaje de dientes inclinados, llamado engranaje cónico, en el extremo de su cubo." },
    carrier: { name: "Polea de la derecha", note: "Gira libre sobre el eje. Dentro de ella, un engranaje cónico pequeño gira sobre un pasador que sale hacia un lado. Fíjate en cómo rueda el engranaje pequeño entre los dos grandes." },
    held: { name: "Engranaje retenido", note: "Un segundo engranaje cónico grande que gira libre sobre el eje, enfrente del primero. El tambor pequeño que tiene al lado forma parte de él. El freno lo mantiene quieto." },
    brake: { name: "Cinta del freno y peso", note: "Una cinta pasa sobre el tambor pequeño y está atada por detrás. El peso la mantiene tensa. Sujeta el engranaje solo por rozamiento, así que el engranaje puede resbalar." },
    belt: { name: "Correa, horquilla y polea loca", note: "La horquilla desliza la correa de una polea a otra. La polea loca no está fija al eje. Con la correa puesta en ella, gira sola." }
  },
  controls: { band: { label: "Correa en", options: { loose: "Loca", mid: "Medio", right: "Derecha" } } },
  closed: "Polea",
  readouts: { d: "Tambor", s: "Eje" },
  how: [
    "La correa va desde el tambor hasta una de las tres poleas. La horquilla la desliza de una a otra mientras el tambor sigue girando. En la polea del medio, el eje gira a la misma velocidad que el tambor, porque esa polea está fija a él.",
    "La polea de la derecha lleva un engranaje cónico pequeño en un pasador. Está entre dos engranajes cónicos grandes. Uno está fijo al eje. El otro lo mantiene quieto un freno. Al girar la polea, el engranaje pequeño es arrastrado y rueda sobre el engranaje retenido, así que gira sobre sí mismo. Ser arrastrado hace dar una vuelta al engranaje del eje. El giro propio añade una segunda vuelta. Así, el eje da dos vueltas por cada vuelta de la polea.",
    "El freno solo sujeta por rozamiento. Cuando el eje tiene que acelerar de golpe, el engranaje retenido recibe un empujón fuerte y resbala un poco hacia delante, y luego se detiene otra vez. Esto libra a los engranajes de un tirón. Prueba Medio, luego Derecha, y mira cómo se duplica la velocidad del eje mientras el engranaje retenido da un pequeño salto. Elige Cerrada para ver la polea como se ve por fuera."
  ],
  note: "Este modelo está reconstruido a partir del dibujo y de la descripción de Brown. Sus líneas de puntos muestran los engranajes escondidos dentro de las poleas. Aquí, parte del borde de la polea de la derecha está cortada, debajo de la correa, para que puedas verlos. Los tamaños, el número de dientes, el armazón y la horquilla son inventados. Brown dibuja la correa en la polea loca. La fuerza con que aprieta el freno y el peso del eje también son inventados.",
  text: "Para transmitir dos velocidades, una de ellas un movimiento diferencial. La correa aparece sobre una polea loca del eje inferior. La polea del medio está fija a dicho eje y tiene un pequeño engranaje cónico sujeto a su cubo. La polea de la derecha, que, como la de la izquierda, es loca en el eje, lleva, transversalmente, otro engranaje cónico. Un tercer engranaje cónico, suelto sobre el eje, está sujeto por una cinta de fricción que lleva un peso en su extremo. Al mover la correa a la polea del medio se obtiene un movimiento simple, pero cuando se la mueve a la polea de la derecha se da al eje una velocidad doble. La cinta de fricción, o freno, del tercer engranaje cónico sirve para permitirle resbalar un poco en un cambio brusco de velocidad."
});
