M507.tr(109, {
  title: "Roscado con un tornillo guía",
  lede: "Un tornillo guía largo tira de un pequeño carro con constancia a lo largo del armazón. El carro lleva una cuchilla que raya una rosca en una barra que gira a su lado. Los engranajes de abajo deciden cuán juntas quedan las roscas nuevas.",
  alt: "Dos tornillos verticales entre una barra de arriba y una base ancha. El de la izquierda es un tornillo guía grueso con un bloque pequeño. Un brazo del bloque lleva una cuchilla roja hasta la barra de la derecha, que tiene una rosca espiral oscura sobre la cuchilla. Unos engranajes abajo unen los dos.",
  parts: {
    guide: { name: "Tornillo guía", note: "Un tornillo largo y grueso. Hace girar el engranaje de su pie y tira del carro al girar." },
    blank: { name: "Barra por roscar", note: "Una barra lisa, que hace girar el segundo engranaje. La espiral oscura es la rosca que la cuchilla ha hecho hasta ahora." },
    carriage: { name: "Carro", note: "Un bloque con un diente que encaja en el tornillo guía. No puede girar, así que se desliza mientras el tornillo gira. Su brazo lleva la cuchilla hasta la barra." },
    cutter: { name: "Cuchilla", note: "Una herramienta afilada apoyada contra la barra. Míralo: avanza a una velocidad constante y dibuja la rosca tras de sí." }
  },
  controls: { wheels: { label: "Engranajes de cambio", options: { fine: "Engranaje pequeño en la barra", same: "Del mismo tamaño", coarse: "Engranaje grande en la barra" } } },
  speed: { label: "Tornillo guía", unit: "rpm" },
  readouts: { turns: "Barra", pitch: "Rosca" },
  how: [
    "El tornillo guía gira, y un diente del carro está en su rosca. El carro no puede girar, así que tira de él a lo largo del tornillo. Su brazo lleva la cuchilla junto a la barra a una velocidad constante.",
    "Dos engranajes del pie hacen que la barra gire con el tornillo. Mientras la barra gira, la cuchilla avanza por ella, así que la cuchilla dibuja una espiral. La distancia que avanza la cuchilla en una vuelta de la barra es el hueco entre roscas. Cuando la cuchilla llega al final, se echa hacia atrás y empieza una barra nueva.",
    "Un engranaje grande en la barra la hace girar despacio, así que la cuchilla avanza mucho en cada vuelta y las roscas quedan muy separadas. Uno pequeño hace lo contrario. Prueba las tres opciones y compara las espirales oscuras."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. La barra de arriba, la base, la barra guía que impide que el carro gire, el diente, las medidas y el número de dientes de los engranajes son inventados. Brown dibuja los dos engranajes como uno solo ancho. Aquí se engranan directamente, así que la rosca nueva se enrolla al revés que la rosca guía; las máquinas de verdad añaden un tercer engranaje para corregirlo. La cuchilla se echa hacia atrás y el carro se hace volver para empezar una barra nueva, cosa que Brown no muestra. La elección de engranajes se añadió para mostrar lo que cambia.",
  values: { " turns": " vueltas" },
  text: "La rotación del tornillo del lado izquierdo produce un movimiento rectilíneo uniforme de una cuchilla que corta otra rosca de tornillo. El paso del tornillo que se va a cortar puede variarse cambiando los tamaños de las ruedas del extremo del armazón."
});
