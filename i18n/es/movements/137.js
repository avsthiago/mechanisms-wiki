M507.tr(137, {
  title: "Excéntrica de expansión",
  lede: "Una leva irregular gira sobre un eje entre dos rodillos pequeños. Los rodillos están en un brazo en horquilla, así que el brazo sube y baja mientras la leva da vueltas. Una varilla del brazo mueve la válvula de corredera de una máquina de vapor.",
  alt: "Un disco irregular sobre un eje está entre dos ruedas pequeñas en las puntas de un brazo con forma de C. Un brazo largo va desde la C hacia la derecha y termina en un anillo, con una varilla colgando. Una segunda varilla cuelga de la rueda de abajo.",
  parts: {
    cam: { name: "Leva en el eje", note: "Un disco irregular fijo en el eje. Es más ancho en unas direcciones que en otras. La clavija roja marca un lado. Fíjate en cómo da vueltas." },
    arm: { name: "Brazo en horquilla", note: "Un brazo con forma de C con un brazo largo hacia la derecha. Solo puede moverse hacia arriba y hacia abajo, porque las varillas de debajo se deslizan en guías." },
    rollers: { name: "Rodillos", note: "Dos ruedas pequeñas en las puntas de la C. Una rueda por encima de la leva y otra por debajo. Nunca la sueltan." },
    rod: { name: "Varilla de la válvula", note: "Cuelga del anillo del extremo del brazo largo. En una máquina movería la válvula de corredera hacia arriba y hacia abajo." }
  },
  controls: { a: { label: "Forma de la leva", options: { "1.5": "Suave", "2.67": "Parte alta plana", "5.5": "Con bultos" } } },
  readouts: { y: "Altura del brazo", v: "Velocidad del brazo" },
  how: [
    "El eje hace girar la leva. La leva no es redonda, así que empuja los dos rodillos cuando pasa. Fíjate en la clavija roja.",
    "Un rodillo está por encima de la leva y otro por debajo. El hueco entre ellos es justo tan ancho como la leva, así que los dos rodillos la tocan todo el rato. Cuando la parte ancha sube, levanta el brazo. Cuando baja, el brazo cae. Las varillas de debajo se deslizan en guías, así que el brazo va recto hacia arriba y hacia abajo y nunca de lado.",
    "Los bultos hacen que el brazo acelere y frene mientras va. Prueba Suave, Parte alta plana y Con bultos, y fíjate en la velocidad del brazo."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Las guías, el soporte detrás del eje, la segunda varilla bajo el rodillo de abajo, la base y los tamaños son inventados. La varilla de la válvula de Brown sale por el borde del dibujo. La leva tiene una forma tal que su ancho nunca cambia, lo que mantiene los dos rodillos tocándola. Las tres formas de leva se añadieron para comparar.",
  text: "Excéntrica de expansión usada en Francia para mover la válvula de corredera de una máquina de vapor. La excéntrica está fija en el cigüeñal, y comunica movimiento al brazo oscilante en horquilla, a cuya parte de abajo está unida la varilla de la válvula."
});
