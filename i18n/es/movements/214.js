M507.tr(214, {
  title: "Tope de reloj, tercera clase",
  lede: "Un tope que deja dar cuerda al resorte de un reloj solo cierto número de vueltas y luego bloquea la llave. Dos engranajes de distinto tamaño llevan cada uno un dedo. Como giran a distinta velocidad, los dedos no se encuentran durante unas vueltas, y luego chocan y se detienen.",
  alt: "Dos engranajes lado a lado con los dientes encajados, el de la izquierda algo más grande. Cada uno tiene un dedo puntiagudo fijo en la parte delantera de su eje. El dedo izquierdo es rojo y apunta hacia arriba. El derecho apunta hacia arriba y a la derecha.",
  parts: {
    drive: { name: "Engranaje de la llave", note: "El engranaje más grande, en el eje del resorte, girado por la llave. Fíjate en su dedo rojo." },
    driven: { name: "Engranaje de tope", note: "El engranaje más pequeño, girado por el más grande. Tiene menos dientes, así que gira un poco más rápido. Su dedo oscuro se va adelantando poco a poco al rojo." },
    crank: { name: "Llave de cuerda", note: "La llave que da cuerda al reloj. Encaja en el extremo cuadrado del eje." }
  },
  readouts: { wound: "Cuerda dada", state: "Llave" },
  how: [
    "Gira la llave y los dos engranajes giran en sentidos opuestos. El pequeño tiene menos dientes, así que da la vuelta un poco más rápido. Cada dedo cruza el espacio entre los dos ejes una vez por vuelta.",
    "Al principio los dedos cruzan ese espacio en momentos distintos, así que no se encuentran. Pero en cada vuelta el engranaje pequeño se adelanta un poco más. Tras unas vueltas, los dos dedos llegan al espacio a la vez y chocan. Entonces ninguno de los engranajes puede girar, y la llave se detiene.",
    "Déjalo funcionar y mira cómo sube la cuenta de vueltas hasta que los dedos se encuentran. Luego gira hacia atrás, como cuando el resorte se afloja, hasta que los dedos se encuentran otra vez desde el otro lado. Fíjate en lo cerca que pasan los dedos en cada vuelta antes de chocar."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. La llave, la placa que sujeta los ejes, los tamaños y la forma de los dedos están inventados. El número de dientes se eligió para que los dedos se encuentren una vez cada pocas vueltas, así que los dos engranajes difieren en tamaño un poco más que en el dibujo de Brown. El modelo se detiene en el punto exacto donde los dos dedos se tocan por primera vez. El resorte no está, así que el modelo solo gira hacia atrás para mostrar cómo se afloja.",
  values: { " turns": " vueltas", "Stopped": "Detenida", "Winding": "Dando cuerda", "Unwinding": "Aflojando" },
  text: "Otras modificaciones del tope, cuyo funcionamiento se entenderá fácilmente por comparación con el 212."
});
