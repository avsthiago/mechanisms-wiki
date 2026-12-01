M507.tr(19, {
  title: "Poleas arriba y en el peso",
  lede: "Tres cuerdas pasan cada una por debajo de una polea pequeña del peso, así que cada cuerda lo levanta dos veces. Las poleas de arriba cuelgan en cadena, y cada cuerda tira tres veces más fuerte que la de debajo. Juntas levantan 26 veces el tirón del cabrestante.",
  alt: "Tres poleas de tamaño decreciente cuelgan una debajo de otra de una viga. Debajo de ellas, un peso plano lleva tres poleas pequeñas. Cada cuerda va desde el armazón de una polea hacia abajo, pasa por debajo de una polea pequeña, sube sobre la polea de arriba y baja otra vez. La cuerda de abajo va a un pequeño cabrestante.",
  parts: {
    top: { name: "Polea de arriba", note: "Cuelga de la viga y se queda quieta. La cuerda de arriba está atada a su armazón." },
    hanging: { name: "Poleas colgantes", note: "Cada una cuelga de la cuerda que tiene encima. Bajan mientras el peso sube, y la más baja va cuatro veces más rápido." },
    small: { name: "Poleas del peso", note: "Tres poleas pequeñas fijas al peso. Cada cuerda pasa por debajo de una, así que cada cuerda levanta el peso dos veces." },
    rope: { name: "Cuerdas", note: "Tres cuerdas, cada una atada al armazón de una polea de arriba. Usa el control para poner marcas rojas en una de ellas y fíjate en lo rápido que va." },
    weight: { name: "Peso", note: "Las tres cuerdas lo levantan, cada una dos veces." },
    winch: { name: "Cabrestante de mano", note: "Recoge la cuerda de abajo. Hace el trabajo de una mano que tira." }
  },
  controls: { k: { label: "Marcas rojas en", options: { "0": "Cuerda de arriba", "1": "Cuerda del medio", "2": "Cuerda de abajo" } } },
  readouts: { t: "Cuerda marcada", r: "Recogida", l: "Peso arriba" },
  how: [
    "Cada cuerda está atada al armazón de una polea de arriba. Baja por debajo de una polea pequeña del peso, vuelve a subir sobre la polea de arriba y baja otra vez. La cuerda de abajo va al cabrestante. Las otras dos sostienen cada una la polea siguiente hacia abajo.",
    "La cuerda de abajo tira de su polea tres veces: una en cada lado de la rueda y otra donde está atada. Así, la cuerda que sostiene esa polea tira 3 veces más fuerte que el cabrestante. Una polea más arriba, lo mismo lo deja en 9 veces. Cada cuerda levanta el peso dos veces, así que el peso recibe 2 + 6 + 18 = 26 veces el tirón del cabrestante.",
    "El precio es mucha cuerda. El cabrestante recoge 26 veces lo que sube el peso, así que el peso casi no se mueve. La polea de abajo baja a toda prisa, cuatro veces más rápido que la del medio. Marca la cuerda de arriba y luego la de abajo: cada cuerda hacia abajo en la cadena tira con un tercio de la fuerza pero va tres veces más rápido."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown deja suelto el extremo de la cuerda; se añadió el cabrestante para tirar de él. Su regla para estas figuras duplica la potencia por cada polea móvil. Eso no encaja con este dibujo, porque las poleas pequeñas del peso hacen que cada cuerda lo levante dos veces. Si se cuentan los tirones del dibujo, salen 26, y eso es lo que muestra el modelo. El peso y los tamaños son inventados. Las poleas de verdad rozan un poco, así que una real necesita algo más de tirón.",
  text: "Son distintas disposiciones de poleas. Se aplica la regla siguiente a estas poleas: En un sistema de poleas en el que cada polea está abrazada por una cuerda atada por un extremo a un punto fijo y por el otro al centro de la polea móvil, el efecto del conjunto será = el número 2, multiplicado por sí mismo tantas veces como poleas móviles haya en el sistema."
});
