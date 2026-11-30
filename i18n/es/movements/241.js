M507.tr(241, {
  title: "Rueda movida por un solo diente",
  lede: "Una rueda pequeña con un solo diente curvo gira todo el tiempo. Una vez por vuelta, el diente agarra la rueda grande y la empuja un diente. Después, un brazo curvo de resorte impide que la rueda grande retroceda.",
  alt: "Una rueda grande con dientes inclinados, como dientes de sierra, gira sobre un eje en el centro. Abajo y a la izquierda, una rueda pequeña y redonda gira detrás, con un único diente rojo curvo que entra en un hueco entre los dientes. Arriba y a la izquierda, un brazo verde curvo sobre un pasador apoya su punta en otro hueco.",
  parts: {
    drive: { name: "Rueda de un diente", note: "Una rueda pequeña y redonda que gira todo el tiempo. Lleva un solo diente curvo. Fíjate en cómo el diente rojo entra en un hueco de la rueda grande una vez por vuelta." },
    driven: { name: "Rueda grande", note: "Una rueda con dientes inclinados, como dientes de sierra. Avanza un diente con cada empujón y luego se queda quieta. La franja oscura muestra cuánto ha girado." },
    spring: { name: "Brazo de resorte", note: "Un brazo curvo sobre un pasador, apretado contra los dientes. Su punta sube por cada diente inclinado y cae en el hueco siguiente. Impide que la rueda grande gire hacia atrás." }
  },
  controls: { n: { label: "Dientes de la rueda pequeña", options: { "1": "1", "2": "2", "3": "3" } } },
  readouts: { in: "Rueda pequeña", out: "Rueda grande" },
  how: [
    "La rueda pequeña gira todo el tiempo. Una vez por vuelta, su diente curvo entra en un hueco entre dos dientes de la rueda grande. Presiona el lado empinado de un diente y empuja la rueda grande. Luego sale otra vez del hueco.",
    "Durante el resto de la vuelta nada empuja la rueda grande, así que se queda quieta. El brazo de resorte la sujeta ahí. Mientras la rueda avanza, la punta del brazo sube por un diente inclinado y cae en el hueco siguiente. Ahora el lado empinado de un diente queda delante de la punta, y la rueda no puede retroceder.",
    "Cada diente de la rueda pequeña hace avanzar la rueda grande un diente. Prueba 1 diente y cuenta los pasos en una vuelta de la rueda pequeña. Luego prueba 3 y cuenta otra vez."
  ],
  note: "Este modelo está reconstruido a partir del dibujo de Brown. La placa y la base detrás de las ruedas, los pasadores y el grosor de las piezas son inventados. Los tamaños, el número de dientes y las formas del diente curvo y del brazo de resorte se copiaron del dibujo. Brown no dice qué hace girar la rueda pequeña, así que aquí simplemente gira. El brazo de resorte se hizo como un brazo rígido que gira sobre su pasador y se apoya en los dientes. Un resorte de verdad se doblaría. La opción de 2 o 3 dientes en la rueda pequeña se añadió para comparar.",
  values: { " turns": " vueltas", " tooth": " diente", " teeth": " dientes" },
  text: "Se transmite un movimiento circular intermitente a la rueda A mediante el movimiento circular continuo de la rueda menor, de un solo diente."
});
