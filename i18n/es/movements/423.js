M507.tr(423, {
  title: "Máquina de doble cuadrante de Root",
  lede: "Una máquina de vapor con dos pistones oscilantes en una sola caja. Cada pistón es una pala plana sobre un pivote, y el vapor la empuja solo por un lado. Las dos palas están unidas a la misma manivela y sus empujes se solapan, así que la manivela nunca se atasca.",
  alt: "Una caja de máquina de vapor cortada por delante. Dos palas oscilantes, una arriba a la izquierda y otra abajo a la derecha, están unidas mediante dos bielas a una manivela en el centro. Una válvula redonda está arriba a la derecha.",
  parts: {
    case: { name: "Caja", note: "Cortada por delante. Contiene dos cámaras con forma de cuarto de círculo, con canales que llevan el vapor desde la válvula hasta cada una." },
    vanes: { name: "Pistones", note: "Dos palas planas, cada una oscilando sobre su propio pivote. El vapor empuja el lado exterior de cada una, el que está lejos de su pared del extremo." },
    valve: { name: "Válvula", note: "Un tapón redondo que gira en su asiento y deja entrar vapor en los dos canales por turnos." },
    rods: { name: "Bielas", note: "Una biela por cada pistón. Las dos están unidas a la misma muñequilla." },
    crank: { name: "Manivela", note: "Un brazo en el eje del centro de la caja. Los dos pistones la hacen girar." },
    pin: { name: "Muñequilla", note: "Donde las dos bielas se juntan con la manivela. Fíjate cómo da vueltas en círculo." }
  },
  readouts: { st: "Empuja el de" },
  closed: "Caja",
  how: [
    "Fíjate en las dos palas. La de arriba baja y sube, y la de abajo sube y baja. Cada una tira de su biela, y las dos bielas hacen girar la única manivela del centro.",
    "El vapor llena el espacio detrás de una pala y la empuja lejos de su pared del extremo. El vapor solo puede empujar, nunca tirar, así que cada pala mueve la manivela solo mientras se aleja de su pared. Eso dura algo más de media vuelta de la manivela. Al volver, el vapor usado es expulsado hacia el centro de la caja.",
    "Fíjate en los puntos azules del vapor y en la lectura. Casi siempre empuja una sola pala. Durante un rato corto de cada vuelta empujan las dos a la vez, y nunca hay un momento en que no empuje ninguna. Así la manivela no tiene puntos muertos. Elige Cerrado para ver la máquina como se ve por fuera."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. La parte delantera de la caja está cortada para que se vean las palas, y las bielas y la manivela están dibujadas delante. Las patas y la base, la forma exacta de la caja y de los canales, y todas las medidas son inventadas. La válvula se muestra girando con la manivela, pero cómo se acciona y cómo se sincroniza es inventado. Los puntos azules muestran el vapor. Los puntos oscuros son vapor nuevo que empuja, y los claros son vapor usado que sale.",
  values: { "Both": "Los dos", "Upper": "El de arriba", "Lower": "El de abajo" },
  text: "Máquina patentada de doble cuadrante de Root. Funciona con el mismo principio que la 422; pero se usan dos pistones de simple efecto, B, B, y ambos están conectados a una sola manivela, D. El vapor se admite para actuar sobre los lados exteriores de los dos pistones alternativamente, por medio de una válvula de admisión, a, y se descarga por el espacio que hay entre los pistones. Las conexiones de pistones y manivela son tales que el vapor actúa sobre cada pistón durante unas dos terceras partes de la revolución de la manivela, y por lo tanto no hay puntos muertos."
});
