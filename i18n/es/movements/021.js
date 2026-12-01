M507.tr(21, {
  title: "Dos poleas, cuerdas atadas al peso",
  lede: "Dos cuerdas están atadas al peso, y las dos ayudan a levantarlo. La polea de abajo cuelga de la cuerda de arriba, así que esa cuerda tira el doble de fuerte que el cabrestante. Juntas levantan 3 veces el tirón del cabrestante.",
  alt: "Dos poleas cuelgan una debajo de otra de una viga. Dos cuerdas suben desde un peso plano, cada una pasando por una polea. La cuerda de abajo baja hasta un pequeño cabrestante en el suelo.",
  parts: {
    top: { name: "Polea de arriba", note: "Cuelga de la viga y se queda quieta. Solo cambia la dirección de la cuerda de arriba." },
    hanging: { name: "Polea colgante", note: "Cuelga de la cuerda de arriba. Baja mientras el peso sube, igual de rápido." },
    rope: { name: "Cuerdas", note: "Dos cuerdas, cada una atada al peso. Usa el control para poner marcas rojas en una de ellas y fíjate en lo rápido que va." },
    weight: { name: "Peso", note: "Las dos cuerdas lo levantan a la vez." },
    winch: { name: "Cabrestante de mano", note: "Recoge la cuerda de abajo. Hace el trabajo de una mano que tira." }
  },
  controls: { k: { label: "Marcas rojas en", options: { "0": "Cuerda de arriba", "1": "Cuerda de abajo" } } },
  readouts: { t: "Cuerda marcada", r: "Recogida", l: "Peso arriba" },
  how: [
    "Cada cuerda está atada al peso por un extremo. Sube sobre una polea y baja otra vez. La cuerda de abajo va al cabrestante. La cuerda de arriba sostiene la polea colgante.",
    "La cuerda de abajo tira de su polea dos veces, una en cada lado. Así, la cuerda de arriba, que sostiene esa polea, tira el doble de fuerte que el cabrestante. Las dos cuerdas levantan el peso: una parte la cuerda de abajo y dos la de arriba. Eso hace 3 veces el tirón del cabrestante.",
    "Ahora fíjate en la polea colgante. Cuando el peso sube, la polea baja a su encuentro igual de rápido. El cabrestante recoge 3 veces lo que sube el peso. Marca la cuerda de arriba y luego la de abajo: la cuerda de abajo tira con la mitad de fuerza pero va el doble de rápido."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown deja suelto el extremo de la cuerda; se añadió el cabrestante para tirar de él. Su regla para estas figuras duplica la potencia por cada polea móvil, lo que daría 2 aquí. Pero sus cuerdas están atadas al peso, así que cada una también lo levanta directamente. Si se cuentan los tirones del dibujo, salen 3, y eso es lo que muestra el modelo. El peso y los tamaños son inventados. Las poleas de verdad rozan un poco, así que una real necesita algo más de tirón.",
  text: "Son distintas disposiciones de poleas. Se aplica la regla siguiente a estas poleas: En un sistema de poleas en el que cada polea está abrazada por una cuerda atada por un extremo a un punto fijo y por el otro al centro de la polea móvil, el efecto del conjunto será = el número 2, multiplicado por sí mismo tantas veces como poleas móviles haya en el sistema."
});
