M507.tr(20, {
  title: "Tres poleas, cuerdas atadas al peso",
  lede: "Tres cuerdas están atadas al peso, y todas ayudan a levantarlo. Las poleas cuelgan en cadena, así que cada cuerda tira el doble de fuerte que la de debajo. Juntas levantan 7 veces el tirón del cabrestante.",
  alt: "Tres poleas cuelgan una debajo de otra de una viga. Tres cuerdas suben desde un peso plano, cada una pasando por una polea. La cuerda de abajo baja hasta un pequeño cabrestante en el suelo.",
  parts: {
    top: { name: "Polea de arriba", note: "Cuelga de la viga y se queda quieta. Solo cambia la dirección de la cuerda de arriba." },
    hanging: { name: "Poleas colgantes", note: "Cada una cuelga de la cuerda que tiene encima. Bajan mientras el peso sube, y la más baja va tres veces más rápido." },
    rope: { name: "Cuerdas", note: "Tres cuerdas, cada una atada al peso. Usa el control para poner marcas rojas en una de ellas y fíjate en lo rápido que va." },
    weight: { name: "Peso", note: "Las tres cuerdas lo levantan a la vez." },
    winch: { name: "Cabrestante de mano", note: "Recoge la cuerda de abajo. Hace el trabajo de una mano que tira." }
  },
  controls: { k: { label: "Marcas rojas en", options: { "0": "Cuerda de arriba", "1": "Cuerda del medio", "2": "Cuerda de abajo" } } },
  readouts: { t: "Cuerda marcada", r: "Recogida", l: "Peso arriba" },
  how: [
    "Cada cuerda está atada al peso por un extremo. Sube sobre una polea y baja otra vez. La cuerda de abajo va al cabrestante. Las otras dos sostienen cada una la polea siguiente hacia abajo.",
    "La cuerda de abajo tira de su polea dos veces, una en cada lado. Así, la cuerda que sostiene esa polea tira el doble de fuerte. Pasa lo mismo una polea más arriba. Las tres cuerdas tiran 1, 2 y 4 veces más fuerte que el cabrestante. Las tres levantan el peso, así que recibe 7 veces el tirón del cabrestante.",
    "Ahora fíjate en las poleas. Cuando el peso sube, las poleas colgantes bajan, la de abajo tres veces más rápido. El cabrestante recoge 7 veces lo que sube el peso. Marca la cuerda de arriba y luego la de abajo: cada cuerda hacia abajo en la cadena tira con la mitad de fuerza pero va el doble de rápido."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown deja suelto el extremo de la cuerda; se añadió el cabrestante para tirar de él. Su regla para estas figuras duplica la potencia por cada polea móvil, lo que daría 4 aquí. Pero sus cuerdas están atadas al peso, así que cada una también lo levanta directamente. Si se cuentan los tirones del dibujo, salen 7, y eso es lo que muestra el modelo. El peso y los tamaños son inventados. Las poleas de verdad rozan un poco, así que una real necesita algo más de tirón.",
  text: "Son distintas disposiciones de poleas. Se aplica la regla siguiente a estas poleas: En un sistema de poleas en el que cada polea está abrazada por una cuerda atada por un extremo a un punto fijo y por el otro al centro de la polea móvil, el efecto del conjunto será = el número 2, multiplicado por sí mismo tantas veces como poleas móviles haya en el sistema."
});
