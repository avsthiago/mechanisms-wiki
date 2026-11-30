M507.tr(213, {
  title: "Tope de reloj, segunda clase",
  lede: "Un tope que deja dar cuerda al resorte de un reloj solo cierto número de vueltas y luego bloquea la llave. Un pasador de la rueda de cuerda mueve una rueda de tope un diente por vuelta. La rueda de tope tiene pocos dientes, y su borde liso es lo que detiene el pasador.",
  alt: "Un anillo arriba con un corte estrecho desde su borde superior hasta el centro y una corta hilera de dientes cuadrados en su borde inferior. Debajo, una rueda con dientes de sierra todo alrededor y un extremo cuadrado en su eje. Un pequeño pasador rojo de la rueda de abajo está en un hueco entre dos dientes del anillo.",
  parts: {
    drive: { name: "Rueda de trinquete", note: "La rueda del eje del resorte, girada por la llave. Sus dientes de sierra sirven para la uña que sujeta el resorte, que no se muestra. Fíjate en el pasador rojo de su cara." },
    driven: { name: "Rueda de tope", note: "Un anillo con una corta hilera de dientes en una parte del borde. El resto del borde es liso. El corte hacia el centro le permite apretarse con fuerza sobre su perno redondo." },
    crank: { name: "Llave de cuerda", note: "La llave que da cuerda al reloj. Encaja en el extremo cuadrado del eje." }
  },
  readouts: { wound: "Cuerda dada", state: "Llave" },
  how: [
    "Gira la llave y la rueda de abajo gira con ella. Una vez por vuelta, su pasador se hunde en un hueco entre dos dientes del anillo. Empuja el anillo un diente y luego sale. El resto del tiempo el anillo se queda donde lo dejó.",
    "El anillo tiene solo unos pocos huecos. Cuando ha pasado el último, el pasador encuentra el borde liso del anillo en lugar de un hueco. Empuja recto hacia el centro del anillo, y así no puede hacerlo girar. Entonces la llave se detiene.",
    "Déjalo funcionar y mira cómo sube la cuenta de vueltas hasta que la llave se detiene. Luego gira hacia el otro lado, como cuando el resorte se afloja, y el borde liso del otro lado la detiene otra vez. Cuenta las vueltas entre los dos topes."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. Brown solo lo llama otra clase de tope. Aquí el pequeño círculo que dibuja entre los dientes se interpreta como un pasador de la rueda de abajo. El corte del anillo se interpreta como una forma de que agarre su perno, de modo que el roce lo mantenga quieto entre empujones. La llave, el perno, la placa que sujeta los ejes y los tamaños están inventados. La uña para los dientes de sierra no está, como en el dibujo. El resorte tampoco está, así que el modelo solo gira hacia atrás para mostrar cómo se afloja.",
  values: { " turns": " vueltas", "Stopped": "Detenida", "Winding": "Dando cuerda", "Unwinding": "Aflojando" },
  text: "Otra clase de tope para el mismo fin."
});
