M507.tr(239, {
  title: "Topes para un engranaje recto",
  lede: "Dos barras oscilantes descansan en los dientes de un engranaje. Cada una deja girar el engranaje en un sentido y le impide ir hacia atrás. Son dos formas de construir la misma clase de gancho.",
  alt: "Un engranaje con dientes cuadrados gira en un eje en una placa vertical. Un brazo curvo articulado a la izquierda y una barra recta articulada a la derecha pasan por encima del engranaje, y cada uno tiene una nariz puntiaguda que cae en un hueco entre los dientes.",
  parts: {
    wheel: { name: "Engranaje", note: "Un engranaje normal con dientes cuadrados. La franja oscura muestra cuánto ha girado." },
    pull: { name: "Brazo curvo", note: "Articulado a la izquierda. Su nariz se engancha en un hueco y es tirada cuando el engranaje intenta ir hacia atrás. Se pone rojo mientras sujeta." },
    push: { name: "Barra recta", note: "Articulada a la derecha. Su nariz es empujada hacia la articulación cuando el engranaje intenta ir hacia atrás. Se pone roja mientras sujeta." }
  },
  controls: { use: { label: "Topes apoyados en el engranaje", options: { both: "Ambos", pull: "Brazo curvo", push: "Barra recta" } } },
  readouts: { hand: "La mano intenta", gear: "El engranaje gira" },
  how: [
    "El engranaje gira en sentido contrario a las agujas del reloj, como si lo moviera una mano. Cada diente levanta las narices de los dos topes al pasar, y estas caen en el siguiente hueco con un clic. Después la mano intenta girar el engranaje hacia atrás, en el sentido de las agujas del reloj. Se detiene casi de inmediato. Las lecturas muestran un signo menos para ese sentido.",
    "Los dos topes sujetan de formas distintas. El brazo curvo está articulado abajo y a la izquierda de su nariz. Cuando el engranaje intenta ir hacia atrás, un diente aleja la nariz de la articulación, y eso solo la hunde más en el hueco. La barra recta está articulada a la derecha. Un diente empuja su nariz recto hacia la articulación, y una barra no puede acortarse, así que se atasca.",
    "Al girar en sentido contrario a las agujas del reloj es distinto. Entonces un diente empuja cada nariz hacia el otro lado, y la nariz puede subir y pasar por encima. Prueba el brazo curvo solo, luego la barra recta sola. Cada uno sujeta el engranaje por sí solo."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown muestra solo el engranaje y los dos topes. La placa vertical, los pasadores de las articulaciones y el número de dientes están inventados, y las formas de las narices se ajustaron para que cada una quede plana en un hueco. Un tope que se desactiva simplemente se retira.",
  values: {},
  text: "Una disposición de topes para un engranaje recto."
});
