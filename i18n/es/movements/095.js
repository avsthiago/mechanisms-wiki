M507.tr(95, {
  title: "Disco inclinado y barra",
  lede: "Un disco está fijado a un eje vertical, pero puesto en diagonal. Cuando el eje gira, el disco se bambolea, y una barra vertical apoyada en él sube empujada y vuelve a bajar. Un movimiento de giro se convierte en uno recto de arriba abajo.",
  alt: "Un eje vertical pasa por un bloque de cojinete en una pared. Encima del eje hay un disco plano y redondo, inclinado hacia un lado. Una barra vertical, sujeta por dos guías en un poste, se apoya en el borde alto del disco.",
  parts: {
    disc: { name: "Eje y disco inclinado", note: "El eje gira en su cojinete. El disco está fijado a él en diagonal, así que su borde sube y baja al girar." },
    rod: { name: "Barra", note: "Se apoya en el disco por su propio peso y se desliza arriba y abajo por dos guías. Su extremo redondeado roza el disco." },
    mark: { name: "Anillo marcador", note: "Un anillo en la barra. Fíjate cómo sube y baja, una vez por cada vuelta del eje." }
  },
  controls: { tilt: { label: "Inclinación del disco", options: { "6": "Poca", "13": "Como en el dibujo", "22": "Mucha" } } },
  readouts: { w: "Eje", t: "Recorrido de la barra" },
  how: [
    "La barra está sobre el borde del disco, y su extremo redondeado se apoya en la cara de arriba. Cuando el lado alto del disco está bajo la barra, la barra está en lo más alto. Media vuelta después, el lado bajo está debajo y la barra ha bajado.",
    "La barra siempre se apoya justo en el disco, así que su altura es la altura de la superficie del disco que tiene debajo. El disco es plano e inclinado, así que la altura sube y baja con suavidad, una vez por vuelta. La barra se mueve recta hacia arriba y hacia abajo, nunca de lado.",
    "Cuanto más inclinado, más se mueve la barra. Prueba Poca, luego Mucha, y fíjate en el anillo rojo y en la lectura del recorrido."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Las medidas, el extremo redondo de la barra, las dos guías y el poste que las sostiene, el cubo, el collar y el extremo del eje son inventados. Brown muestra la barra apoyada en el disco sin guía, así que se añadió una guía para mantenerla vertical. La barra solo se sujeta hacia abajo por su peso. Las inclinaciones Poca y Mucha se añadieron para comparar.",
  text: "Al girar el eje vertical, el disco oblicuo imprime un movimiento rectilíneo alternativo a la barra vertical que se apoya en su superficie."
});
